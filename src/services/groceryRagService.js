import { QUICK_COMMERCE_CATALOG, STORE_PARTNERS } from '../data/groceryCatalog';

/**
 * Normalizes text for semantic/token matching
 */
function tokenize(text) {
  return (text || "")
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter(t => t.length > 1);
}

/**
 * Scores similarity between a grocery item name and a catalog entry
 */
function scoreItemMatch(itemName, catalogItem) {
  const itemTokens = tokenize(itemName);
  const catalogTokens = tokenize(`${catalogItem.name} ${catalogItem.genericTerm} ${catalogItem.category}`);

  let matchCount = 0;
  for (const token of itemTokens) {
    if (catalogTokens.includes(token)) {
      matchCount += 2;
    } else if (catalogTokens.some(ct => ct.includes(token) || token.includes(ct))) {
      matchCount += 1;
    }
  }

  // Exact phrase substring boost
  if (catalogItem.genericTerm.split(" ").some(gt => itemName.toLowerCase().includes(gt))) {
    matchCount += 3;
  }

  return matchCount;
}

/**
 * RAG Retrieval: Finds the best matching catalog product for a user grocery item
 */
export function retrieveCatalogProduct(item) {
  let bestScore = 0;
  let bestMatch = null;

  for (const catalogItem of QUICK_COMMERCE_CATALOG) {
    const score = scoreItemMatch(item.name, catalogItem);
    if (score > bestScore) {
      bestScore = score;
      bestMatch = catalogItem;
    }
  }

  // Fallback defaults if item is custom and not in catalog
  if (!bestMatch || bestScore < 1) {
    return {
      id: `custom-${item.id}`,
      name: item.name,
      genericTerm: item.name.toLowerCase(),
      category: item.category || "Pantry",
      unit: item.amount || "1 unit",
      caloriesPer100g: 150,
      proteinPer100g: 8,
      prices: {
        blinkit: 60,
        zepto: 58,
        flipkartMinutes: 59
      }
    };
  }

  return bestMatch;
}

/**
 * Computes full basket pricing across Blinkit, Zepto, and Flipkart Minutes
 */
export function analyzeGroceryBasket(groceryItems, userBudget = 1000) {
  const enrichedItems = groceryItems.map(item => {
    const matchedProduct = retrieveCatalogProduct(item);
    return {
      ...item,
      matchedProduct,
      estimatedPrice: matchedProduct.prices
    };
  });

  // Calculate totals per store
  const storeTotals = {
    blinkit: 0,
    zepto: 0,
    flipkartMinutes: 0
  };

  enrichedItems.forEach(item => {
    storeTotals.blinkit += item.estimatedPrice.blinkit;
    storeTotals.zepto += item.estimatedPrice.zepto;
    storeTotals.flipkartMinutes += item.estimatedPrice.flipkartMinutes;
  });

  // Find lowest price store
  let bestStoreId = "zepto";
  let lowestTotal = Infinity;

  for (const [storeId, total] of Object.entries(storeTotals)) {
    if (total < lowestTotal) {
      lowestTotal = total;
      bestStoreId = storeId;
    }
  }

  const bestStore = STORE_PARTNERS.find(s => s.id === bestStoreId) || STORE_PARTNERS[1];

  // Budget calculations
  const budgetNum = Number(userBudget) || 1000;
  const isOverBudget = lowestTotal > budgetNum;
  const budgetDifference = Math.abs(lowestTotal - budgetNum);
  const budgetUsagePercent = Math.min(Math.round((lowestTotal / budgetNum) * 100), 100);

  // RAG Optimization: Retrieve smart cost-saving substitutions
  const ragSuggestions = [];
  let potentialSavings = 0;

  enrichedItems.forEach(item => {
    if (item.matchedProduct && item.matchedProduct.cheaperAlternative) {
      const alt = item.matchedProduct.cheaperAlternative;
      ragSuggestions.push({
        originalItem: item.name,
        originalProduct: item.matchedProduct.name,
        alternativeName: alt.name,
        savings: alt.savings,
        reason: alt.reason,
        itemId: item.id
      });
      potentialSavings += alt.savings;
    }
  });

  const optimizedTotal = Math.max(0, lowestTotal - potentialSavings);

  return {
    enrichedItems,
    storeTotals,
    bestStore,
    lowestTotal,
    userBudget: budgetNum,
    isOverBudget,
    budgetDifference,
    budgetUsagePercent,
    ragSuggestions,
    potentialSavings,
    optimizedTotal
  };
}

/**
 * Generates an end-to-end simulated ONDC quick-commerce order payload
 */
export function createSimulatedOrder(basketAnalysis, selectedStoreId, deliveryAddress, paymentMethod) {
  const store = STORE_PARTNERS.find(s => s.id === selectedStoreId) || STORE_PARTNERS[0];
  const itemsTotal = basketAnalysis.storeTotals[store.id] || basketAnalysis.lowestTotal;
  const deliveryFee = itemsTotal >= store.freeDeliveryThreshold ? 0 : store.deliveryFee;
  const handlingFee = store.handlingFee;
  const discount = itemsTotal > 500 ? 50 : 0;
  const grandTotal = itemsTotal + deliveryFee + handlingFee - discount;

  const orderId = `NG-${store.name.substring(0, 3).toUpperCase()}-${Math.floor(100000 + Math.random() * 900000)}`;
  const riderNames = ["Ramesh Kumar", "Suresh Verma", "Amit Sharma", "Mohit Yadav"];
  const riderName = riderNames[Math.floor(Math.random() * riderNames.length)];
  const otp = Math.floor(1000 + Math.random() * 9000);

  return {
    orderId,
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    store,
    itemsCount: basketAnalysis.enrichedItems.length,
    itemsTotal,
    deliveryFee,
    handlingFee,
    discount,
    grandTotal,
    paymentMethod,
    deliveryAddress: deliveryAddress || "Hostel Room 304, Campus Block B",
    riderName,
    etaMinutes: store.eta,
    deliveryOtp: otp,
    ondcProtocolRef: `ONDC-IN-RET10-${Date.now()}`
  };
}

