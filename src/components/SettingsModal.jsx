import React, { useState } from 'react';
import { Settings, X, Key, Cpu, ShieldCheck, RefreshCw, Info, ExternalLink, Check } from 'lucide-react';
import { AI_CONFIG } from '../services/aiService';

export default function SettingsModal({ isOpen, onClose, onResetDefaults, onShowToast }) {
  const [apiKey, setApiKey] = useState(AI_CONFIG.getApiKey());
  const [useRealAPI, setUseRealAPI] = useState(AI_CONFIG.getUseRealAPI());
  const [showKey, setShowKey] = useState(false);

  if (!isOpen) return null;

  const handleSave = () => {
    AI_CONFIG.setApiKey(apiKey.trim());
    AI_CONFIG.setUseRealAPI(useRealAPI);
    onShowToast("AI Engine configuration saved successfully!", "success");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 space-y-6 shadow-2xl border border-slate-100 animate-scaleUp">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-800 flex items-center justify-center font-bold">
              <Settings className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xl font-extrabold text-slate-900">Project AI Configuration</h3>
              <p className="text-xs text-slate-500">Dual-Engine AI Architecture for Demos & Production</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-800 hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* AI Engine Selector */}
        <div className="space-y-4">
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-600">Select AI Engine Mode</label>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div
              onClick={() => setUseRealAPI(false)}
              className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                !useRealAPI 
                  ? 'border-emerald-500 bg-emerald-50/60 shadow-sm' 
                  : 'border-slate-200 hover:border-slate-300'
              }`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs font-bold text-emerald-800 flex items-center gap-1.5">
                  <Cpu className="w-4 h-4 text-emerald-600" /> Built-In AI Engine
                </span>
                {!useRealAPI && <Check className="w-4 h-4 text-emerald-600" />}
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                <strong>Recommended for Teacher Demo:</strong> 100% offline, zero latency, no API key required, failsafe.
              </p>
            </div>

            <div
              onClick={() => setUseRealAPI(true)}
              className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                useRealAPI 
                  ? 'border-emerald-500 bg-emerald-50/60 shadow-sm' 
                  : 'border-slate-200 hover:border-slate-300'
              }`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                  <Key className="w-4 h-4 text-amber-600" /> Live Gemini LLM
                </span>
                {useRealAPI && <Check className="w-4 h-4 text-emerald-600" />}
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Connects to Google's Gemini 1.5 Flash API for cloud generative synthesis.
              </p>
            </div>
          </div>

          {/* API Key Input (if Live Gemini selected) */}
          {useRealAPI && (
            <div className="p-4 rounded-2xl bg-amber-50/60 border border-amber-200/80 space-y-2 animate-fadeIn">
              <div className="flex justify-between items-center">
                <label className="text-xs font-bold text-amber-900">Google Gemini API Key</label>
                <button
                  type="button"
                  onClick={() => setShowKey(!showKey)}
                  className="text-[11px] font-semibold text-amber-800 hover:underline"
                >
                  {showKey ? 'Hide' : 'Show'}
                </button>
              </div>
              <input
                type={showKey ? "text" : "password"}
                placeholder="AIzaSy..."
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                className="w-full px-3.5 py-2 text-sm rounded-xl border border-amber-300 bg-white focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
              <p className="text-[11px] text-amber-800/80">
                Stored securely in your local browser storage. If invalid or empty, it automatically falls back to Built-In AI.
              </p>
            </div>
          )}
        </div>

        {/* Project Technical Notes (Great for VIVA & Teacher questions) */}
        <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 text-xs text-slate-600 space-y-1.5">
          <div className="flex items-center gap-1.5 font-bold text-slate-900">
            <Info className="w-4 h-4 text-emerald-600" />
            <span>Academic Project Highlights:</span>
          </div>
          <ul className="list-disc list-inside space-y-1 text-slate-600 pl-1">
            <li><strong>Mifflin-St Jeor TDEE Engine:</strong> Scientific basal metabolic calculation with goal calories.</li>
            <li><strong>Dynamic Recipe Synthesizer:</strong> Macro-accurate recipe generation by pantry items.</li>
            <li><strong>Interactive Kitchen Assistant:</strong> Conversational culinary knowledge base with Text-to-Speech.</li>
            <li><strong>Smart Grocery Aggregator:</strong> Auto-categorized aisle mapping for weekly meal plan.</li>
          </ul>
        </div>

        {/* Footer Actions */}
        <div className="pt-2 flex flex-col sm:flex-row gap-2 justify-between items-center border-t border-slate-100">
          <button
            type="button"
            onClick={onResetDefaults}
            className="text-xs text-slate-500 hover:text-rose-600 font-semibold flex items-center gap-1 transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5" /> Reset Demo Data
          </button>

          <div className="flex gap-2 w-full sm:w-auto">
            <button
              onClick={onClose}
              className="px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-xl transition-all"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="px-5 py-2 text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl shadow-sm transition-all"
            >
              Save Preferences
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

