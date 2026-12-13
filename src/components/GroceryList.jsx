import React, { useState, useMemo } from 'react';
import { 
  ShoppingCart, Plus, Trash2, Check, CheckSquare, Square, 
  Printer, Copy, Sparkles, Filter, Apple, Drumstick, Milk, Package, Flame,
  TrendingDown, Zap, ExternalLink, CreditCard, QrCode, CheckCircle2,
  Bike, ShieldCheck, ArrowRight, DollarSign, RefreshCw
} from 'lucide-react';
import { STORE_PARTNERS } from '../data/groceryCatalog';
import { analyzeGroceryBasket, createSimulatedOrder } from '../services/groceryRagService';

export default function GroceryList({ groceryItems, setGroceryItems, onShowToast }) {
  const [newItemName, setNewItemName] = useState("");
  const [newItemAmount, setNewItemAmount] = useState("");
  const [newItemCategory, setNewItemCategory] = useState("Produce");
  const [activeFilter, setActiveFilter] = useState("all");

  // RAG & Budget Optimization State
  const [userBudget, setUserBudget] = useState(1000);
  const [selectedStoreId, setSelectedStoreId] = useState("zepto");
  const [isCheckoutModalOpen, setIsCheckoutModalOpen] = useState(false);
  const [deliveryAddress, setDeliveryAddress] = useState("Hostel Room 304, Campus Block B");
  const [paymentMethod, setPaymentMethod] = useState("upi");
  const [activeOrderSimulation, setActiveOrderSimulation] = useState(null);
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);

  const categories = [
    { id: "Produce", label: "Fresh Produce", icon: Apple, color: "text-emerald-600 bg-emerald-50" },
    { id: "Proteins", label: "Meats & Seafood", icon: Drumstick, color: "text-rose-600 bg-rose-50" },
    { id: "Dairy", label: "Dairy & Eggs", icon: Milk, color: "text-blue-600 bg-blue-50" },
    { id: "Pantry", label: "Pantry & Grains", icon: Package, color: "text-amber-600 bg-amber-50" },
    { id: "Spices", label: "Spices & Oils", icon: Flame, color: "text-purple-600 bg-purple-50" },
    { id: "Other", label: "General & Household", icon: ShoppingCart, color: "text-slate-600 bg-slate-50" },
  ];

  // RAG Basket Analysis across Blinkit, Zepto, Flipkart Minutes
  const basketAnalysis = useMemo(() => {
    return analyzeGroceryBasket(groceryItems, userBudget);
  }, [groceryItems, userBudget]);

  const handleToggleItem = (id) => {
    setGroceryItems(prev => prev.map(item => 
      item.id === id ? { ...item, completed: !item.completed } : item
    ));
  };

  const handleRemoveItem = (id) => {
    setGroceryItems(prev => prev.filter(item => item.id !== id));
  };

  const handleAddItem = (e) => {
    e.preventDefault();
    if (!newItemName.trim()) return;

    const newItem = {
      id: `groc-${Date.now()}`,
      name: newItemName.trim(),
      amount: newItemAmount.trim() || "1 unit",
      category: newItemCategory,
      completed: false
    };

    setGroceryItems(prev => [newItem, ...prev]);
    setNewItemName("");
    setNewItemAmount("");
    onShowToast(`Added "${newItem.name}" to grocery list`, "success");
  };

  const handleApplySmartSwap = (suggestion) => {
    setGroceryItems(prev => prev.map(item => {
      if (item.id === suggestion.itemId) {
        return {
          ...item,
          name: suggestion.alternativeName,
          amount: "1 pack (Value Swap)"
        };
      }
      return item;
    }));
    onShowToast(`Swapped for ${suggestion.alternativeName}! Saved ₹${suggestion.savings}`, "success");
  };

  const handleClearCompleted = () => {
    const active = groceryItems.filter(i => !i.completed);
    setGroceryItems(active);
    onShowToast("Cleared completed items.", "info");
  };

  const handleClearAll = () => {
    if (window.confirm("Are you sure you want to clear your entire grocery list?")) {
      setGroceryItems([]);
      onShowToast("Grocery list emptied.", "info");
    }
  };

  const handleCopyClipboard = () => {
    if (groceryItems.length === 0) {
      onShowToast("List is empty to copy.", "error");
      return;
    }
    const grouped = {};
    groceryItems.forEach(i => {
      const cat = i.category || "General";
      if (!grouped[cat]) grouped[cat] = [];
      grouped[cat].push(`${i.completed ? '[x]' : '[ ]'} ${i.name} (${i.amount})`);
    });

    let text = "🛒 NutriGenie AI Shopping List\n\n";
    text += `💰 Estimated Basket (Zepto/Blinkit): ₹${basketAnalysis.lowestTotal} (Budget: ₹${userBudget})\n\n`;
    for (const [cat, items] of Object.entries(grouped)) {
      text += `--- ${cat.toUpperCase()} ---\n` + items.join('\n') + '\n\n';
    }

    navigator.clipboard.writeText(text);
    onShowToast("Shopping list copied to clipboard!", "success");
  };

  const handleStartSimulatedCheckout = () => {
    if (groceryItems.length === 0) {
      onShowToast("Please add items to your basket first.", "error");
      return;
    }
    setActiveOrderSimulation(null);
    setIsCheckoutModalOpen(true);
  };

  const handleConfirmOrder = () => {
    setIsPlacingOrder(true);
    setTimeout(() => {
      const order = createSimulatedOrder(basketAnalysis, selectedStoreId, deliveryAddress, paymentMethod);
      setActiveOrderSimulation(order);
      setIsPlacingOrder(false);
      onShowToast(`Order placed successfully via ${order.store.name}!`, "success");
    }, 1200);
  };

  // Compute progress
  const totalItems = groceryItems.length;
  const completedItems = groceryItems.filter(i => i.completed).length;
  const progressPercent = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;

  // Grouped filtered items
  const filteredItems = groceryItems.filter(item => {
    if (activeFilter === "all") return true;
    if (activeFilter === "pending") return !item.completed;
    if (activeFilter === "completed") return item.completed;
    return item.category === activeFilter;
  });

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Top Header Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
              <ShoppingCart className="w-4 h-4" />
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Smart Supermarket & Quick-Commerce Hub
            </h1>
          </div>
          <p className="text-slate-500 text-sm max-w-xl">
            RAG-powered budget optimizer comparing real-time grocery prices across <strong className="text-slate-700">Blinkit</strong>, <strong className="text-slate-700">Zepto</strong>, and <strong className="text-slate-700">Flipkart Minutes</strong>.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={handleCopyClipboard}
            className="px-4 py-2.5 rounded-xl border border-slate-200 hover:border-emerald-300 hover:bg-emerald-50 text-slate-700 font-semibold text-xs flex items-center gap-1.5 transition-all"
          >
            <Copy className="w-3.5 h-3.5" /> Copy List
          </button>
          <button
            onClick={() => window.print()}
            className="px-4 py-2.5 rounded-xl border border-slate-200 hover:border-emerald-300 hover:bg-emerald-50 text-slate-700 font-semibold text-xs flex items-center gap-1.5 transition-all"
          >
            <Printer className="w-3.5 h-3.5" /> Print Sheet
          </button>
          {completedItems > 0 && (
            <button
              onClick={handleClearCompleted}
              className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs transition-all"
            >
              Clear Checked ({completedItems})
            </button>
          )}
          {totalItems > 0 && (
            <button
              onClick={handleClearAll}
              className="p-2.5 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
              title="Clear all items"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* RAG Quick-Commerce Price Comparison & Budget Engine */}
      {totalItems > 0 && (
        <div className="bg-gradient-to-br from-slate-900 via-slate-850 to-slate-950 text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-slate-800 space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-lg bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-bold flex items-center gap-1">
                  <Zap className="w-3.5 h-3.5" /> RAG Quick-Commerce Engine
                </span>
                <span className="text-xs text-slate-400">Live 10-Min Delivery Prices</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black mt-2 text-white">
                Live Basket Price Comparison
              </h2>
            </div>

            {/* Budget Controller */}
            <div className="bg-slate-800/80 p-3 rounded-2xl border border-slate-700 flex items-center gap-3">
              <span className="text-xs font-bold text-slate-300">Target Budget:</span>
              <div className="flex items-center gap-1.5">
                {[500, 800, 1000, 1500].map(amt => (
                  <button
                    key={amt}
                    onClick={() => setUserBudget(amt)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${
                      userBudget === amt 
                        ? 'bg-emerald-500 text-slate-950 shadow-sm' 
                        : 'bg-slate-700/60 text-slate-300 hover:bg-slate-700'
                    }`}
                  >
                    ₹{amt}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Store Price Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {STORE_PARTNERS.map(store => {
              const total = basketAnalysis.storeTotals[store.id] || 0;
              const isBest = basketAnalysis.bestStore.id === store.id;

              return (
                <div
                  key={store.id}
                  onClick={() => setSelectedStoreId(store.id)}
                  className={`p-5 rounded-2xl border transition-all cursor-pointer relative overflow-hidden ${
                    isBest 
                      ? 'bg-slate-800/90 border-emerald-500 ring-2 ring-emerald-500/30' 
                      : 'bg-slate-800/40 border-slate-700 hover:border-slate-600'
                  }`}
                >
                  {isBest && (
                    <div className="absolute top-0 right-0 bg-emerald-500 text-slate-950 text-[10px] font-black uppercase px-2.5 py-0.5 rounded-bl-lg tracking-wider">
                      Best Value Basket
                    </div>
                  )}

                  <div className="flex items-center justify-between mb-3">
                    <span className={`px-2.5 py-1 rounded-lg text-xs font-extrabold ${store.logoColor}`}>
                      {store.name}
                    </span>
                    <span className="text-xs font-semibold text-slate-400 flex items-center gap-1">
                      <Bike className="w-3.5 h-3.5" /> {store.eta}
                    </span>
                  </div>

                  <div className="space-y-1">
                    <div className="text-2xl sm:text-3xl font-black text-white">
                      ₹{total}
                    </div>
                    <p className="text-xs text-slate-400">
                      For all {totalItems} items in list
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-700/60 flex items-center justify-between text-xs">
                    <span className="text-slate-400">Delivery: {total >= store.freeDeliveryThreshold ? <strong className="text-emerald-400">FREE</strong> : `₹${store.deliveryFee}`}</span>
                    <a
                      href={store.searchUrl(groceryItems[0]?.name || "groceries")}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="text-emerald-400 hover:underline flex items-center gap-1 font-bold"
                    >
                      Search <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Budget Health Bar & RAG Insights */}
          <div className="bg-slate-800/50 rounded-2xl p-4 border border-slate-750 space-y-3">
            <div className="flex justify-between items-center text-xs font-bold">
              <span className="text-slate-300">
                Budget Status: Lowest Basket ₹{basketAnalysis.lowestTotal} vs Budget ₹{userBudget}
              </span>
              <span className={basketAnalysis.isOverBudget ? 'text-rose-400' : 'text-emerald-400'}>
                {basketAnalysis.isOverBudget 
                  ? `Over Budget by ₹${basketAnalysis.budgetDifference}` 
                  : `Within Budget! ₹${basketAnalysis.budgetDifference} remaining`}
              </span>
            </div>

            <div className="w-full h-2.5 bg-slate-700 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-300 ${
                  basketAnalysis.isOverBudget ? 'bg-rose-500' : 'bg-emerald-400'
                }`}
                style={{ width: `${Math.min(basketAnalysis.budgetUsagePercent, 100)}%` }}
              />
            </div>

            {/* Smart RAG Substitutions */}
            {basketAnalysis.ragSuggestions.length > 0 && (
              <div className="mt-4 pt-3 border-t border-slate-700/50 space-y-2">
                <div className="flex items-center gap-1.5 text-xs font-bold text-amber-300">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>RAG AI Smart Cost Savers (Potential Savings: ₹{basketAnalysis.potentialSavings})</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {basketAnalysis.ragSuggestions.slice(0, 2).map((sug, idx) => (
                    <div key={idx} className="bg-slate-900/80 p-3 rounded-xl border border-slate-700 text-xs flex flex-col justify-between gap-2">
                      <div>
                        <div className="font-bold text-slate-200">
                          Swap <span className="text-rose-400 line-through">{sug.originalItem}</span> → <span className="text-emerald-400">{sug.alternativeName}</span>
                        </div>
                        <p className="text-[11px] text-slate-400 mt-1 leading-snug">{sug.reason}</p>
                      </div>
                      <div className="flex items-center justify-between pt-1">
                        <span className="font-bold text-emerald-400 text-xs">Save ₹{sug.savings}</span>
                        <button
                          onClick={() => handleApplySmartSwap(sug)}
                          className="px-2.5 py-1 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-[11px] transition-all"
                        >
                          Apply Swap
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Action Bar */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="text-xs text-slate-400">
                Supports simulated instant checkout with UPI & live rider dispatch tracking.
              </div>
              <button
                onClick={handleStartSimulatedCheckout}
                className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-sm flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 transition-all"
              >
                <Zap className="w-4 h-4 fill-current" /> Proceed to Quick-Commerce Order (₹{basketAnalysis.lowestTotal})
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Shopping Progress Bar */}
      {totalItems > 0 && (
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-2">
          <div className="flex justify-between items-center text-xs font-bold">
            <span className="text-slate-600 uppercase tracking-wider">Aisle Checklist Progress</span>
            <span className="text-emerald-700 font-extrabold">{completedItems} of {totalItems} items collected ({progressPercent}%)</span>
          </div>
          <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden p-0.5 border border-slate-200">
            <div
              className="h-full bg-emerald-500 rounded-full transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      )}

      {/* Manual Add Item Form */}
      <form onSubmit={handleAddItem} className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
        <div className="sm:col-span-5">
          <input
            type="text"
            placeholder="Add new grocery item (e.g. Yellow Moong Dal, Extra Virgin Olive Oil)..."
            value={newItemName}
            onChange={(e) => setNewItemName(e.target.value)}
            className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>
        <div className="sm:col-span-3">
          <input
            type="text"
            placeholder="Amount (e.g. 1 kg, 500g, 2 cans)"
            value={newItemAmount}
            onChange={(e) => setNewItemAmount(e.target.value)}
            className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>
        <div className="sm:col-span-2">
          <select
            value={newItemCategory}
            onChange={(e) => setNewItemCategory(e.target.value)}
            className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 bg-white font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          >
            {categories.map(c => (
              <option key={c.id} value={c.id}>{c.label}</option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2">
          <button
            type="submit"
            className="w-full py-2 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm flex items-center justify-center gap-1 shadow-sm transition-all"
          >
            <Plus className="w-4 h-4" /> Add Item
          </button>
        </div>
      </form>

      {/* Category Filter Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
        <button
          onClick={() => setActiveFilter("all")}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
            activeFilter === "all" ? 'bg-slate-900 text-white' : 'bg-white text-slate-600 border border-slate-200'
          }`}
        >
          All Items ({totalItems})
        </button>
        {categories.map(c => {
          const count = groceryItems.filter(i => i.category === c.id).length;
          return (
            <button
              key={c.id}
              onClick={() => setActiveFilter(c.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                activeFilter === c.id ? 'bg-emerald-600 text-white' : 'bg-white text-slate-600 border border-slate-200'
              }`}
            >
              {c.label} ({count})
            </button>
          );
        })}
      </div>

      {/* Grocery Items List by Category with RAG Pricing */}
      {groceryItems.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 space-y-4">
          <div className="w-16 h-16 rounded-2xl bg-emerald-50 text-emerald-600 mx-auto flex items-center justify-center">
            <ShoppingCart className="w-8 h-8" />
          </div>
          <div className="max-w-md mx-auto space-y-1">
            <h3 className="text-lg font-bold text-slate-800">Your shopping cart is clean!</h3>
            <p className="text-sm text-slate-500">
              Export ingredients directly from generated recipes or your 7-day meal plan, or add custom groceries above.
            </p>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {categories.map(cat => {
            const itemsInCat = filteredItems.filter(i => (i.category || "Other") === cat.id);
            if (itemsInCat.length === 0) return null;

            const Icon = cat.icon;

            return (
              <div key={cat.id} className="bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden">
                <div className="px-5 py-3 bg-slate-50/70 border-b border-slate-100 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className={`p-1.5 rounded-lg ${cat.color}`}>
                      <Icon className="w-4 h-4" />
                    </span>
                    <h3 className="font-extrabold text-sm text-slate-900">{cat.label}</h3>
                  </div>
                  <span className="text-xs font-bold text-slate-400">{itemsInCat.length} items</span>
                </div>

                <div className="divide-y divide-slate-100">
                  {itemsInCat.map(item => {
                    const enriched = basketAnalysis.enrichedItems.find(ei => ei.id === item.id);
                    const matchedPrice = enriched?.estimatedPrice?.zepto || 50;

                    return (
                      <div
                        key={item.id}
                        onClick={() => handleToggleItem(item.id)}
                        className={`px-5 py-3.5 flex items-center justify-between cursor-pointer transition-all ${
                          item.completed ? 'bg-slate-50/70 opacity-50' : 'hover:bg-slate-50/50'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <button
                            type="button"
                            className="text-emerald-600 flex-shrink-0"
                          >
                            {item.completed ? (
                              <CheckSquare className="w-5 h-5 text-emerald-600" />
                            ) : (
                              <Square className="w-5 h-5 text-slate-300" />
                            )}
                          </button>
                          <div>
                            <span className={`text-sm font-semibold block ${item.completed ? 'line-through text-slate-400' : 'text-slate-800'}`}>
                              {item.name}
                            </span>
                            {enriched?.matchedProduct && (
                              <span className="text-[11px] text-slate-400">
                                Match: {enriched.matchedProduct.name} ({enriched.matchedProduct.unit})
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center gap-3">
                          <span className="text-xs font-extrabold px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-100">
                            ~₹{matchedPrice}
                          </span>
                          <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-slate-100 text-slate-600">
                            {item.amount}
                          </span>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleRemoveItem(item.id);
                            }}
                            className="text-slate-300 hover:text-rose-500 transition-colors p-1"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Simulated Quick-Commerce Order & Payment Modal */}
      {isCheckoutModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200 space-y-6 my-8 animate-in fade-in zoom-in-95">
            {!activeOrderSimulation ? (
              <>
                <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <span className="p-2 rounded-xl bg-emerald-100 text-emerald-800 font-bold">
                      <Zap className="w-5 h-5" />
                    </span>
                    <div>
                      <h3 className="text-lg font-black text-slate-900">Quick-Commerce Checkout</h3>
                      <p className="text-xs text-slate-500">Live 10-Minute Grocery Delivery</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setIsCheckoutModalOpen(false)}
                    className="text-slate-400 hover:text-slate-600 text-sm font-bold p-1"
                  >
                    ✕
                  </button>
                </div>

                {/* Select Quick-Commerce Store */}
                <div className="space-y-2">
                  <label className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                    Select Quick-Commerce Partner
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {STORE_PARTNERS.map(store => (
                      <button
                        key={store.id}
                        type="button"
                        onClick={() => setSelectedStoreId(store.id)}
                        className={`p-3 rounded-xl border text-left flex flex-col justify-between transition-all ${
                          selectedStoreId === store.id 
                            ? 'border-emerald-600 bg-emerald-50/50 ring-2 ring-emerald-500/20' 
                            : 'border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <span className={`px-2 py-0.5 rounded text-[11px] font-black inline-block mb-1 ${store.logoColor}`}>
                          {store.name}
                        </span>
                        <span className="text-xs font-bold text-slate-800">₹{basketAnalysis.storeTotals[store.id]}</span>
                        <span className="text-[10px] text-slate-500">{store.eta}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Delivery Address */}
                <div className="space-y-1.5">
                  <label className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                    Delivery Address
                  </label>
                  <input
                    type="text"
                    value={deliveryAddress}
                    onChange={(e) => setDeliveryAddress(e.target.value)}
                    className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium"
                    placeholder="Enter hostel/flat delivery address"
                  />
                </div>

                {/* Payment Method */}
                <div className="space-y-2">
                  <label className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                    Payment Method
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    <button
                      type="button"
                      onClick={() => setPaymentMethod("upi")}
                      className={`p-2.5 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
                        paymentMethod === "upi" ? 'bg-slate-900 text-white border-slate-900' : 'border-slate-200 text-slate-700'
                      }`}
                    >
                      <QrCode className="w-4 h-4" /> UPI (GPay/PhonePe)
                    </button>
                    <button
                      type="button"
                      onClick={() => setPaymentMethod("cod")}
                      className={`p-2.5 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
                        paymentMethod === "cod" ? 'bg-slate-900 text-white border-slate-900' : 'border-slate-200 text-slate-700'
                      }`}
                    >
                      <DollarSign className="w-4 h-4" /> Cash on Delivery
                    </button>
                    <button
                      type="button"
                      onClick={() => setPaymentMethod("card")}
                      className={`p-2.5 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
                        paymentMethod === "card" ? 'bg-slate-900 text-white border-slate-900' : 'border-slate-200 text-slate-700'
                      }`}
                    >
                      <CreditCard className="w-4 h-4" /> Debit / Credit
                    </button>
                  </div>
                </div>

                {/* Simulated Bill Breakdown */}
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200/80 space-y-2 text-xs">
                  <div className="flex justify-between text-slate-600">
                    <span>Items Total ({totalItems} items)</span>
                    <span className="font-bold">₹{basketAnalysis.storeTotals[selectedStoreId] || basketAnalysis.lowestTotal}</span>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <span>Delivery Partner Fee (10-min speed)</span>
                    <span className="text-emerald-600 font-bold">FREE</span>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <span>Handling Fee</span>
                    <span>₹4</span>
                  </div>
                  {basketAnalysis.lowestTotal > 500 && (
                    <div className="flex justify-between text-emerald-600 font-bold">
                      <span>NutriGenie Student Promo</span>
                      <span>-₹50</span>
                    </div>
                  )}
                  <div className="pt-2 border-t border-slate-200 flex justify-between text-sm font-black text-slate-900">
                    <span>To Pay</span>
                    <span className="text-emerald-700">
                      ₹{Math.max(0, (basketAnalysis.storeTotals[selectedStoreId] || basketAnalysis.lowestTotal) + 4 - (basketAnalysis.lowestTotal > 500 ? 50 : 0))}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-[11px] text-slate-500">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span>Routed via ONDC Open Protocol for grocery commerce.</span>
                </div>

                <button
                  onClick={handleConfirmOrder}
                  disabled={isPlacingOrder}
                  className="w-full py-3.5 px-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/30 transition-all disabled:opacity-50"
                >
                  {isPlacingOrder ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" /> Transacting via UPI...
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="w-4 h-4" /> Confirm & Place 10-Min Order
                    </>
                  )}
                </button>
              </>
            ) : (
              /* Order Dispatched & Live Tracking Screen */
              <div className="text-center space-y-6 py-2">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center shadow-inner">
                  <CheckCircle2 className="w-8 h-8" />
                </div>

                <div className="space-y-1">
                  <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-black">
                    ORDER CONFIRMED & DISPATCHED
                  </span>
                  <h3 className="text-2xl font-black text-slate-900 pt-2">
                    {activeOrderSimulation.store.name} Rider on the Way!
                  </h3>
                  <p className="text-xs text-slate-500">
                    Order ID: <strong className="text-slate-800">{activeOrderSimulation.orderId}</strong>
                  </p>
                </div>

                {/* Rider Info Card */}
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 text-left space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className="w-10 h-10 rounded-full bg-slate-900 text-white font-bold flex items-center justify-center text-sm">
                        <Bike className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="font-extrabold text-sm text-slate-900">{activeOrderSimulation.riderName}</div>
                        <div className="text-xs text-slate-500">Delivery Partner • Electric Bike</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-xs font-bold text-emerald-600 block">ETA: {activeOrderSimulation.etaMinutes}</span>
                      <span className="text-[11px] text-slate-400">On Time</span>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-slate-200/80 flex items-center justify-between text-xs">
                    <span className="text-slate-500">Delivery OTP:</span>
                    <span className="font-mono font-black text-slate-900 text-sm tracking-widest bg-white px-2 py-0.5 rounded border border-slate-300">
                      {activeOrderSimulation.deliveryOtp}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span>Delivering to:</span>
                    <span className="font-bold text-slate-700 truncate max-w-[200px]">{activeOrderSimulation.deliveryAddress}</span>
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1">
                    <span>Protocol Reference:</span>
                    <span className="font-mono">{activeOrderSimulation.ondcProtocolRef}</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <a
                    href={activeOrderSimulation.store.searchUrl(groceryItems[0]?.name || "groceries")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2.5 px-4 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold text-xs flex items-center justify-center gap-1.5 transition-all"
                  >
                    Open Live Store App ({activeOrderSimulation.store.name}) <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <button
                    onClick={() => {
                      setIsCheckoutModalOpen(false);
                      setActiveOrderSimulation(null);
                    }}
                    className="w-full py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs transition-all"
                  >
                    Back to Grocery List
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
