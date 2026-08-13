'use client';

import React, { useState, useEffect } from 'react';
import Sidebar from '@/components/Sidebar';
import TickerMarquee from '@/components/TickerMarquee';
import TopActionBar, { PRESET_PERSONAS } from '@/components/TopActionBar';
import KpiMetricsRow from '@/components/KpiMetricsRow';
import AgentStreamPanel from '@/components/AgentStreamPanel';
import BentoDashboard from '@/components/BentoDashboard';
import Calculators from '@/components/Calculators';
import KnowledgeEngine from '@/components/KnowledgeEngine';
import { UserProfileInput, AgentExecutionStep, FinancialStrategyPayload } from '@/types';
import { Cpu, LayoutDashboard, Menu, X } from 'lucide-react';

export default function Home() {
  const [activeTab, setActiveTab] = useState<'advisor' | 'calculators' | 'knowledge'>('advisor');
  const [currentInput, setCurrentInput] = useState<UserProfileInput>(PRESET_PERSONAS[0].input);
  const [selectedPresetName, setSelectedPresetName] = useState<string>(PRESET_PERSONAS[0].name);
  const [userQuery, setUserQuery] = useState<string>(PRESET_PERSONAS[0].input.user_query);

  // SSE State
  const [steps, setSteps] = useState<AgentExecutionStep[]>([]);
  const [payload, setPayload] = useState<FinancialStrategyPayload | null>(null);
  const [isStreaming, setIsStreaming] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // API status
  const [apiStatus, setApiStatus] = useState<'online' | 'offline' | 'checking'>('checking');

  // Mobile sidebar
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

  useEffect(() => {
    const checkBackend = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/health`, { signal: AbortSignal.timeout(3000) });
        setApiStatus(res.ok ? 'online' : 'offline');
      } catch {
        setApiStatus('offline');
      }
    };
    checkBackend();
    const interval = setInterval(checkBackend, 10000);
    return () => clearInterval(interval);
  }, [API_BASE_URL]);

  const runAdvisorStream = async (profileToUse?: UserProfileInput) => {
    const input = profileToUse || currentInput;
    setIsStreaming(true);
    setErrorMsg(null);
    setSteps([]);
    setPayload(null);

    try {
      const response = await fetch(`${API_BASE_URL}/api/advise/stream`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(input),
      });

      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      if (!response.body) throw new Error('No response body');

      const reader = response.body.getReader();
      const decoder = new TextDecoder('utf-8');
      let buffer = '';

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n\n');
        buffer = lines.pop() || '';

        for (const line of lines) {
          const trimmed = line.trim();
          if (trimmed.startsWith('data: ')) {
            const jsonStr = trimmed.replace('data: ', '').trim();
            if (!jsonStr) continue;
            try {
              const stepData: AgentExecutionStep = JSON.parse(jsonStr);
              setSteps((prev) => [...prev, stepData]);
              if (stepData.step_type === 'COMPLETED' && stepData.payload) {
                setPayload(stepData.payload);
              } else if (stepData.step_type === 'ERROR') {
                setErrorMsg(stepData.message);
              }
            } catch (err) {
              console.error('SSE parse error:', err);
            }
          }
        }
      }
    } catch (err: any) {
      // Fallback to sync
      try {
        const syncRes = await fetch(`${API_BASE_URL}/api/advise`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(input),
        });
        if (syncRes.ok) {
          const data: FinancialStrategyPayload = await syncRes.json();
          setPayload(data);
          setSteps([{ agent_name: 'Synthesizer Agent', step_type: 'COMPLETED', message: 'Strategy synthesized (sync fallback).', payload: data }]);
        } else {
          setErrorMsg(`Backend error (${syncRes.status}). Is backend running?`);
        }
      } catch (fallbackErr: any) {
        setErrorMsg(`Cannot connect to backend: ${fallbackErr.message || 'Is backend server online?'}`);
      }
    } finally {
      setIsStreaming(false);
    }
  };

  const handleSelectPreset = (presetInput: UserProfileInput) => {
    setCurrentInput(presetInput);
    setUserQuery(presetInput.user_query);
    const matched = PRESET_PERSONAS.find((p) => p.input.monthly_takehome === presetInput.monthly_takehome);
    if (matched) setSelectedPresetName(matched.name);
    runAdvisorStream(presetInput);
  };

  const handleQuerySubmit = () => {
    let income = currentInput.monthly_takehome;
    let expenses = currentInput.monthly_fixed_expenses;

    const queryLower = userQuery.toLowerCase().replace(/,/g, '');
    const incMatch = queryLower.match(/(?:earn|salary|income|takehome|earning)\D*?(\d+(?:\.\d+)?)\s*(k|l|lakh)?/) || queryLower.match(/(\d+(?:\.\d+)?)\s*(k|l|lakh)?\s*(?:monthly|salary|income|earn)/);
    const expMatch = queryLower.match(/(?:expense|expenses|spend|cost|fixed)\D*?(\d+(?:\.\d+)?)\s*(k|l|lakh)?/) || queryLower.match(/(\d+(?:\.\d+)?)\s*(k|l|lakh)?\s*(?:expense|expenses|spend)/);

    if (incMatch) {
      let val = parseFloat(incMatch[1]);
      const unit = (incMatch[2] || '').toLowerCase();
      if (unit === 'k') val *= 1000;
      else if (unit === 'l' || unit === 'lakh') val *= 100000;
      if (val >= 1000) income = val;
    }

    if (expMatch) {
      let val = parseFloat(expMatch[1]);
      const unit = (expMatch[2] || '').toLowerCase();
      if (unit === 'k') val *= 1000;
      else if (unit === 'l' || unit === 'lakh') val *= 100000;
      if (val > 0) expenses = val;
    }

    const updatedInput: UserProfileInput = {
      ...currentInput,
      monthly_takehome: income,
      monthly_fixed_expenses: expenses,
      user_query: userQuery,
    };
    setCurrentInput(updatedInput);
    runAdvisorStream(updatedInput);
  };

  return (
    <div className="flex h-screen bg-[#0A0A0A] text-white overflow-hidden">
      {/* Desktop Sidebar */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} className="hidden lg:flex sticky top-0" />

      {/* Mobile Sidebar Overlay Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/75 backdrop-blur-sm transition-opacity"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative w-64 z-10 h-full shadow-2xl animate-in slide-in-from-left duration-200">
            <Sidebar
              activeTab={activeTab}
              setActiveTab={(tab) => {
                setActiveTab(tab);
                setMobileMenuOpen(false);
              }}
              onCloseMobile={() => setMobileMenuOpen(false)}
              className="w-full h-full"
            />
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Ticker */}
        <TickerMarquee />

        {/* Mobile header */}
        <div className="lg:hidden flex items-center justify-between px-4 py-3 border-b border-[#1E1E1E] bg-[#0F0F0F]">
          <button onClick={() => setMobileMenuOpen(true)} className="p-1.5 rounded-lg hover:bg-[#1E1E1E] text-white">
            <Menu className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-[#00E87B] flex items-center justify-center">
              <Cpu className="w-4 h-4 text-[#0A0A0A]" strokeWidth={2.5} />
            </div>
            <span className="text-sm font-extrabold">TechVest AI</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="relative flex h-2 w-2">
              <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${apiStatus === 'online' ? 'bg-[#00E87B]' : 'bg-[#FF4D8D]'}`} />
              <span className={`relative inline-flex rounded-full h-2 w-2 ${apiStatus === 'online' ? 'bg-[#00E87B]' : 'bg-[#FF4D8D]'}`} />
            </span>
          </div>
        </div>

        {/* Scrollable Main Area */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-6 space-y-4">
          {activeTab === 'advisor' ? (
            <>
              {/* Top Action Bar: Green Persona + Purple Query */}
              <TopActionBar
                onSelectPreset={handleSelectPreset}
                selectedPresetName={selectedPresetName}
                isStreaming={isStreaming}
                userQuery={userQuery}
                onQueryChange={setUserQuery}
                onSubmitQuery={handleQuerySubmit}
                apiStatus={apiStatus}
              />

              {/* KPI Purple Gradient Row */}
              <KpiMetricsRow payload={payload} />

              {/* Agent Stream + Dashboard Bento */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                {/* Agent Stream (1 column) */}
                <div className="lg:col-span-1">
                  <AgentStreamPanel
                    steps={steps}
                    isStreaming={isStreaming}
                    onRunAdvisor={() => runAdvisorStream()}
                    errorMsg={errorMsg}
                  />
                </div>

                {/* Bento Dashboard (2 columns) */}
                <div className="lg:col-span-2">
                  <BentoDashboard payload={payload} isLoading={isStreaming && !payload} />
                </div>
              </div>
            </>
          ) : activeTab === 'calculators' ? (
            <Calculators />
          ) : (
            <KnowledgeEngine />
          )}
        </main>

        {/* Footer */}
        <footer className="border-t border-[#1A1A1A] bg-[#0A0A0A] py-3 px-6 flex items-center justify-between text-[10px] text-[#444] font-mono shrink-0">
          <span>TechVest AI © 2026 — Autonomous Financial Advisor</span>
          <span className="hidden sm:inline">FastAPI + ChromaDB + yfinance + Next.js</span>
        </footer>
      </div>
    </div>
  );
}
