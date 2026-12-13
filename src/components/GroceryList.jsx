import React, { useState } from 'react';
import {
  ShoppingCart, Plus, Trash2, CheckSquare, Square,
  Copy, Apple, Drumstick, Milk, Package, Flame
} from 'lucide-react';

export default function GroceryList({ groceryItems, setGroceryItems, onShowToast }) {
  const [newItemName, setNewItemName] = useState("");
  const [newItemAmount, setNewItemAmount] = useState("");
  const [newItemCategory, setNewItemCategory] = useState("Produce");
  const [activeFilter, setActiveFilter] = useState("all");

  const categories = [
    { id: "Produce", label: "Fresh Produce", icon: Apple, color: "text-emerald-600 bg-emerald-50" },
    { id: "Proteins", label: "Proteins", icon: Drumstick, color: "text-rose-600 bg-rose-50" },
    { id: "Dairy", label: "Dairy & Eggs", icon: Milk, color: "text-blue-600 bg-blue-50" },
    { id: "Pantry", label: "Pantry & Grains", icon: Package, color: "text-amber-600 bg-amber-50" },
    { id: "Spices", label: "Spices & Oils", icon: Flame, color: "text-purple-600 bg-purple-50" },
    { id: "Other", label: "General", icon: ShoppingCart, color: "text-slate-600 bg-slate-50" },
  ];

  const handleToggleItem = (id) => {
    setGroceryItems(prev => prev.map(item => item.id === id ? { ...item, completed: !item.completed } : item));
  };

  const handleRemoveItem = (id) => {
    setGroceryItems(prev => prev.filter(item => item.id !== id));
  };

  const handleAddItem = (e) => {
    e.preventDefault();
    if (!newItemName.trim()) return;
    const item = {
      id: `groc-${Date.now()}`,
      name: newItemName.trim(),
      amount: newItemAmount.trim() || "1 unit",
      category: newItemCategory,
      completed: false,
    };
    setGroceryItems(prev => [item, ...prev]);
    setNewItemName("");
    setNewItemAmount("");
    onShowToast?.(`Added ${item.name} to grocery checklist.`, "success");
  };

  const handleClearCompleted = () => {
    setGroceryItems(prev => prev.filter(item => !item.completed));
    onShowToast?.("Cleared checked items.", "info");
  };

  const handleCopyList = () => {
    const text = groceryItems
      .map(i => `${i.completed ? '[x]' : '[ ]'} ${i.name} (${i.amount})`)
      .join('\n');
    navigator.clipboard?.writeText(text);
    onShowToast?.("Copied grocery checklist to clipboard.", "success");
  };

  const filteredItems = activeFilter === "all"
    ? groceryItems
    : groceryItems.filter(i => i.category === activeFilter);

  const remainingCount = groceryItems.filter(i => !i.completed).length;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Grocery Checklist</h1>
          <p className="text-sm text-slate-500">
            {remainingCount} item{remainingCount === 1 ? '' : 's'} remaining
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleCopyList}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50"
          >
            <Copy className="w-3.5 h-3.5" /> Copy List
          </button>
          <button
            onClick={handleClearCompleted}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-bold text-rose-600 hover:bg-rose-50"
          >
            <Trash2 className="w-3.5 h-3.5" /> Clear Checked
          </button>
        </div>
      </div>

      <form onSubmit={handleAddItem} className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm grid grid-cols-1 sm:grid-cols-12 gap-3">
        <input
          type="text"
          value={newItemName}
          onChange={(e) => setNewItemName(e.target.value)}
          placeholder="Add item (e.g., Moong Dal, Paneer)"
          className="sm:col-span-5 px-3.5 py-2 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
        />
        <input
          type="text"
          value={newItemAmount}
          onChange={(e) => setNewItemAmount(e.target.value)}
          placeholder="Quantity (e.g., 500g)"
          className="sm:col-span-3 px-3.5 py-2 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
        />
        <select
          value={newItemCategory}
          onChange={(e) => setNewItemCategory(e.target.value)}
          className="sm:col-span-2 px-3 py-2 text-sm rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
        >
          {categories.map(c => (
            <option key={c.id} value={c.id}>{c.label}</option>
          ))}
        </select>
        <button
          type="submit"
          className="sm:col-span-2 inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold"
        >
          <Plus className="w-4 h-4" /> Add
        </button>
      </form>

      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setActiveFilter("all")}
          className={`px-3 py-1.5 rounded-full text-xs font-bold border ${activeFilter === "all" ? "bg-slate-900 text-white border-slate-900" : "bg-white text-slate-600 border-slate-200"}`}
        >
          All ({groceryItems.length})
        </button>
        {categories.map(c => (
          <button
            key={c.id}
            onClick={() => setActiveFilter(c.id)}
            className={`px-3 py-1.5 rounded-full text-xs font-bold border ${activeFilter === c.id ? "bg-slate-900 text-white border-slate-900" : "bg-white text-slate-600 border-slate-200"}`}
          >
            {c.label}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm divide-y divide-slate-100">
        {filteredItems.length === 0 ? (
          <div className="p-8 text-center text-sm text-slate-500">
            No items in this category.
          </div>
        ) : (
          filteredItems.map(item => (
            <div key={item.id} className="p-4 flex items-center justify-between gap-3">
              <button
                onClick={() => handleToggleItem(item.id)}
                className="flex items-center gap-3 text-left flex-1"
              >
                {item.completed ? (
                  <CheckSquare className="w-5 h-5 text-emerald-600 shrink-0" />
                ) : (
                  <Square className="w-5 h-5 text-slate-400 shrink-0" />
                )}
                <div>
                  <p className={`text-sm font-semibold ${item.completed ? "line-through text-slate-400" : "text-slate-800"}`}>
                    {item.name}
                  </p>
                  <p className="text-xs text-slate-500">{item.amount} • {item.category}</p>
                </div>
              </button>
              <button
                onClick={() => handleRemoveItem(item.id)}
                className="p-2 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50"
                aria-label={`Remove ${item.name}`}
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
