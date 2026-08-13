'use client';

import React, { useState, useEffect } from 'react';
import { ShieldCheck, Cpu, Sliders, Calculator, BookOpen, Sparkles, RefreshCw, Zap } from 'lucide-react';

interface HeaderProps {
  activeTab: 'advisor' | 'calculators' | 'knowledge';
  setActiveTab: (tab: 'advisor' | 'calculators' | 'knowledge') => void;
  onOpenFormModal: () => void;
  isStreaming: boolean;
}

export default function Header({
  activeTab,
  setActiveTab,
  onOpenFormModal,
  isStreaming
}: HeaderProps) {
  const [apiStatus, setApiStatus] = useState<'online' | 'offline' | 'checking'>('checking');

  useEffect(() => {
    const checkBackend = async () => {
      try {
        const baseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';
        const res = await fetch(`${baseUrl}/health`, { signal: AbortSignal.timeout(3000) });
        if (res.ok) {
          setApiStatus('online');
        } else {
          setApiStatus('offline');
        }
      } catch {
        setApiStatus('offline');
      }
    };

    checkBackend();
    const interval = setInterval(checkBackend, 10000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full glass-panel border-b border-slate-800/80 px-4 lg:px-8 py-3">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Brand Logo & Tagline */}
        <div className="flex items-center gap-3">
          <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 via-teal-500 to-cyan-500 p-0.5 shadow-lg shadow-emerald-500/20">
            <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
              <Cpu className="w-5 h-5 text-emerald-400" />
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2">
              <span className="text-xl font-bold tracking-tight text-white font-sans">
                TechVest <span className="gradient-text-emerald font-extrabold">AI</span>
              </span>
              <span className="px-2 py-0.5 text-[10px] font-mono font-semibold tracking-wider bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 rounded-full uppercase">
                v1.0 Agentic
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Autonomous Financial Intelligence for Software Engineers
            </p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="flex items-center gap-1 bg-slate-900/90 p-1 rounded-xl border border-slate-800">
          <button
            onClick={() => setActiveTab('advisor')}
            className={`flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg transition-all ${
              activeTab === 'advisor'
                ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-md shadow-emerald-900/30'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Multi-Agent Advisor</span>
          </button>

          <button
            onClick={() => setActiveTab('calculators')}
            className={`flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg transition-all ${
              activeTab === 'calculators'
                ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-md shadow-emerald-900/30'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            <Calculator className="w-3.5 h-3.5" />
            <span>Wealth & RSU Tools</span>
          </button>

          <button
            onClick={() => setActiveTab('knowledge')}
            className={`flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg transition-all ${
              activeTab === 'knowledge'
                ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-md shadow-emerald-900/30'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Tax & RAG Rules</span>
          </button>
        </nav>

        {/* Status Badge & Profile Config CTA */}
        <div className="flex items-center gap-3">
          {/* API Health Pill */}
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-900/80 border border-slate-800 text-xs">
            <span className="relative flex h-2 w-2">
              <span
                className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                  apiStatus === 'online' ? 'bg-emerald-400' : 'bg-rose-400'
                }`}
              ></span>
              <span
                className={`relative inline-flex rounded-full h-2 w-2 ${
                  apiStatus === 'online' ? 'bg-emerald-500' : 'bg-rose-500'
                }`}
              ></span>
            </span>
            <span className="font-mono text-[11px] text-slate-300">
              API: {apiStatus === 'online' ? 'FastAPI Connected' : 'Connecting...'}
            </span>
          </div>

          {/* User Input Trigger */}
          <button
            onClick={onOpenFormModal}
            disabled={isStreaming}
            className="flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-xl bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 hover:border-slate-600 transition-all shadow-md active:scale-95 disabled:opacity-50"
          >
            <Sliders className="w-3.5 h-3.5 text-emerald-400" />
            <span>Configure Profile</span>
          </button>
        </div>

      </div>
    </header>
  );
}
