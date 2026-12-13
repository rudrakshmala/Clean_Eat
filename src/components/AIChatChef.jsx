import React, { useState, useRef, useEffect } from 'react';
import { 
  MessageSquare, Send, Sparkles, ChefHat, Volume2, Copy, Check, 
  Trash2, ArrowRight, Lightbulb, Bot, User, Utensils
} from 'lucide-react';
import { CHEF_CHAT_SUGGESTIONS } from '../data/defaultData';
import { askChefAI } from '../services/aiService';

export default function AIChatChef({ userProfile, onShowToast }) {
  const userName = userProfile?.name || "Friend";
  const userCal = userProfile?.calculated?.targetCalories || 1800;

  const [messages, setMessages] = useState([
    {
      id: "msg-init",
      sender: "ai",
      text: `👋 Namaste ${userName}! I'm **Chef NutriAI**, your culinary assistant and clinical nutritionist.\n\nI know your current weight (${userProfile?.weightKg || 74}kg) and daily target of **${userCal} kcal/day**.\n\nAsk me anything: Indian home food calories (rotis, dal, sabzi), hitting 90g+ protein on a vegetarian diet, weight loss tips for ghar ka khana, or 15-minute healthy dinners!`,
      time: "Just now"
    }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [copiedId, setCopiedId] = useState(null);
  const chatEndRef = useRef(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const handleSend = async (textToSend) => {
    const text = (textToSend || input).trim();
    if (!text || loading) return;

    const userMsg = {
      id: `msg-${Date.now()}`,
      sender: "user",
      text,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    if (!textToSend) setInput("");
    setLoading(true);

    try {
      const replyText = await askChefAI(text, messages, userProfile);
      const aiMsg = {
        id: `msg-${Date.now() + 1}`,
        sender: "ai",
        text: replyText,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, aiMsg]);
    } catch (err) {
      console.error(err);
      onShowToast("Chef was interrupted. Please try again.", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = (id, text) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
    onShowToast("Copied to clipboard!", "success");
  };

  const handleSpeak = (text) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      // Strip markdown symbols for clean audio speech
      const cleanText = text.replace(/[*_#•]/g, '');
      const utterance = new SpeechSynthesisUtterance(cleanText);
      utterance.rate = 1.0;
      utterance.pitch = 1.0;
      window.speechSynthesis.speak(utterance);
      onShowToast("Reading response aloud...", "info");
    } else {
      onShowToast("Text-to-speech not supported in this browser.", "error");
    }
  };

  const handleClear = () => {
    setMessages([
      {
        id: "msg-init",
        sender: "ai",
        text: `👋 Kitchen reset! Ask me anything about your meals, rotis, dals, or weight goals, ${userName}!`,
        time: "Just now"
      }
    ]);
    onShowToast("Chat history cleared.", "info");
  };

  // Helper to render bold text and bullet points cleanly
  const renderFormattedText = (text) => {
    return text.split('\n').map((line, idx) => {
      if (!line) return <div key={idx} className="h-2" />;
      
      // Replace **bold**
      const parts = line.split(/(\*\*.*?\*\*)/g);
      return (
        <p key={idx} className="leading-relaxed">
          {parts.map((part, pIdx) => {
            if (part.startsWith('**') && part.endsWith('**')) {
              return <strong key={pIdx} className="font-extrabold text-slate-900">{part.slice(2, -2)}</strong>;
            }
            return part;
          })}
        </p>
      );
    });
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Header bar */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200/90 shadow-sm flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-500 text-white flex items-center justify-center shadow-md shadow-emerald-500/20">
            <ChefHat className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-extrabold text-slate-900">Chef NutriAI Kitchen Assistant</h2>
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" title="Online & Ready" />
            </div>
            <p className="text-xs text-slate-500">
              Calibrated for <strong>{userName}</strong> ({userProfile?.weightKg || 74}kg • {userCal} kcal target)
            </p>
          </div>
        </div>

        <button
          onClick={handleClear}
          title="Clear Conversation"
          className="p-2.5 rounded-xl border border-slate-200 text-slate-400 hover:text-rose-500 hover:bg-rose-50 transition-colors"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>

      {/* Suggested Quick Prompt Pills */}
      <div className="space-y-2">
        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1">
          <Lightbulb className="w-3.5 h-3.5 text-amber-500" /> Instant Home Food Questions:
        </span>
        <div className="flex flex-wrap gap-2">
          {CHEF_CHAT_SUGGESTIONS.map((sug, i) => (
            <button
              key={i}
              onClick={() => handleSend(sug)}
              className="text-xs bg-white hover:bg-emerald-50 text-slate-700 hover:text-emerald-800 px-3 py-1.5 rounded-xl border border-slate-200 hover:border-emerald-300 font-medium transition-all shadow-sm"
            >
              {sug}
            </button>
          ))}
        </div>
      </div>

      {/* Chat Messages Log */}
      <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-4 sm:p-6 min-h-[440px] max-h-[550px] overflow-y-auto space-y-4">
        {messages.map((msg) => {
          const isAI = msg.sender === "ai";
          return (
            <div
              key={msg.id}
              className={`flex gap-3 items-start ${isAI ? 'justify-start' : 'justify-end'}`}
            >
              {isAI && (
                <div className="w-8 h-8 rounded-xl bg-emerald-600 text-white flex items-center justify-center flex-shrink-0 text-xs font-bold shadow-sm">
                  <Bot className="w-4 h-4" />
                </div>
              )}

              <div className={`max-w-[85%] sm:max-w-[75%] rounded-2xl p-4 space-y-2 shadow-sm ${
                isAI 
                  ? 'bg-slate-50 text-slate-800 border border-slate-200/80' 
                  : 'bg-emerald-600 text-white rounded-tr-none'
              }`}>
                <div className="text-xs sm:text-sm font-medium">
                  {renderFormattedText(msg.text)}
                </div>

                <div className={`flex items-center justify-between text-[10px] pt-1 ${
                  isAI ? 'text-slate-400' : 'text-emerald-100'
                }`}>
                  <span>{msg.time}</span>
                  {isAI && (
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleSpeak(msg.text)}
                        title="Listen to audio"
                        className="hover:text-emerald-600 transition-colors p-1"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleCopy(msg.id, msg.text)}
                        title="Copy to clipboard"
                        className="hover:text-emerald-600 transition-colors p-1"
                      >
                        {copiedId === msg.id ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {!isAI && (
                <div className="w-8 h-8 rounded-xl bg-slate-900 text-white flex items-center justify-center flex-shrink-0 text-xs font-bold">
                  <User className="w-4 h-4" />
                </div>
              )}
            </div>
          );
        })}

        {loading && (
          <div className="flex gap-3 items-start justify-start">
            <div className="w-8 h-8 rounded-xl bg-emerald-600 text-white flex items-center justify-center flex-shrink-0 text-xs font-bold animate-pulse">
              <ChefHat className="w-4 h-4" />
            </div>
            <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-4 rounded-tl-none flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-bounce" />
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-bounce [animation-delay:0.2s]" />
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-bounce [animation-delay:0.4s]" />
              <span className="text-xs font-semibold text-slate-500 ml-1">Chef is calculating home food macros...</span>
            </div>
          </div>
        )}

        <div ref={chatEndRef} />
      </div>

      {/* Input Field */}
      <form
        onSubmit={(e) => { e.preventDefault(); handleSend(); }}
        className="flex gap-2 bg-white p-2 rounded-2xl border border-slate-200 shadow-sm focus-within:ring-2 focus-within:ring-emerald-500"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask Chef NutriAI (e.g. 'How many calories in 2 rotis + dal?', 'Lose fat with home food', 'Hit 90g protein')..."
          className="flex-1 px-4 py-2.5 text-sm rounded-xl focus:outline-none text-slate-800 placeholder:text-slate-400"
        />
        <button
          type="submit"
          disabled={!input.trim() || loading}
          className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm flex items-center gap-1.5 shadow-sm transition-all disabled:opacity-40"
        >
          <Send className="w-4 h-4" />
          <span>Ask</span>
        </button>
      </form>
    </div>
  );
}
