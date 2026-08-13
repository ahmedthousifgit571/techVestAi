'use client';

import React, { useState } from 'react';
import { FinancialStrategyPayload } from '@/types';
import {
  PieChart as PieIcon,
  Globe,
  FileText,
  CheckSquare,
  Square,
  MoreVertical,
  X,
  TrendingUp,
  ArrowUpRight,
  BarChart3,
  Wallet,
  ShieldCheck,
  Sparkles,
  LineChart,
} from 'lucide-react';

interface BentoDashboardProps {
  payload: FinancialStrategyPayload | null;
  isLoading: boolean;
}

export default function BentoDashboard({ payload, isLoading }: BentoDashboardProps) {
  const [completedSteps, setCompletedSteps] = useState<Record<number, boolean>>({});

  const toggleStep = (index: number) => {
    setCompletedSteps((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  if (!payload && !isLoading) {
    return (
      <div className="card-dark p-8 flex flex-col items-center justify-center text-center min-h-[400px] relative overflow-hidden">
        {/* Decorative gradient orbs */}
        <div className="absolute top-6 right-8 w-24 h-24 rounded-full bg-[#FF4D8D]/10 blur-2xl" />
        <div className="absolute bottom-10 left-10 w-32 h-32 rounded-full bg-[#FBBF24]/8 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 rounded-full bg-[#00E87B]/5 blur-3xl" />

        {/* Icon grid preview */}
        <div className="grid grid-cols-3 gap-4 mb-6 relative z-10">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#FF4D8D]/20 to-[#FF4D8D]/5 border border-[#FF4D8D]/15 flex items-center justify-center">
            <PieIcon className="w-6 h-6 text-[#FF4D8D]" />
          </div>
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#00E87B]/20 to-[#00E87B]/5 border border-[#00E87B]/15 flex items-center justify-center">
            <BarChart3 className="w-6 h-6 text-[#00E87B]" />
          </div>
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#FBBF24]/20 to-[#FBBF24]/5 border border-[#FBBF24]/15 flex items-center justify-center">
            <LineChart className="w-6 h-6 text-[#FBBF24]" />
          </div>
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#22D3EE]/20 to-[#22D3EE]/5 border border-[#22D3EE]/15 flex items-center justify-center">
            <Wallet className="w-6 h-6 text-[#22D3EE]" />
          </div>
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#8B5CF6]/20 to-[#8B5CF6]/5 border border-[#8B5CF6]/15 flex items-center justify-center">
            <ShieldCheck className="w-6 h-6 text-[#8B5CF6]" />
          </div>
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#FF8C42]/20 to-[#FF8C42]/5 border border-[#FF8C42]/15 flex items-center justify-center">
            <Globe className="w-6 h-6 text-[#FF8C42]" />
          </div>
        </div>

        <div className="relative z-10">
          <h3 className="text-base font-extrabold text-white mb-1.5">Your Financial Dashboard</h3>
          <p className="text-xs text-[#666] max-w-xs leading-relaxed">
            Run the multi-agent advisor to see asset allocations, cashflow charts, live tickers, tax insights & actionable steps.
          </p>
        </div>

        <div className="mt-5 flex items-center gap-2 text-[11px] text-[#FF4D8D] font-mono relative z-10">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Select a persona & click Run Agents to begin</span>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="card-dark p-6 animate-pulse">
            <div className="h-4 bg-[#1E1E1E] rounded w-2/3 mb-4" />
            <div className="h-8 bg-[#1E1E1E] rounded w-1/2 mb-3" />
            <div className="h-24 bg-[#1E1E1E] rounded" />
          </div>
        ))}
      </div>
    );
  }

  if (!payload) return null;

  const ALLOC_COLORS = ['#00E87B', '#8B5CF6', '#22D3EE', '#FF4D8D', '#FBBF24', '#FF8C42'];

  return (
    <div className="space-y-4">
      {/* Row 1: Bento Grid — 3 columns */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

        {/* Card 1 — Asset Allocation Bar Chart (green themed) */}
        <div className="card-dark p-5 lg:col-span-1">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <PieIcon className="w-4 h-4 text-[#00E87B]" />
              <h3 className="text-sm font-bold text-white">ASSET ALLOCATION</h3>
            </div>
            <span className="text-[10px] font-bold text-[#00E87B] bg-[#00E87B]/10 px-2 py-0.5 rounded-md">
              100% Allocated
            </span>
          </div>

          {/* Stacked Horizontal Bar */}
          <div className="w-full h-8 rounded-lg overflow-hidden flex mb-4">
            {payload.allocations.map((a, idx) => (
              <div
                key={idx}
                style={{
                  width: `${a.percentage}%`,
                  backgroundColor: ALLOC_COLORS[idx % ALLOC_COLORS.length],
                }}
                className="bar-segment first:rounded-l-lg last:rounded-r-lg"
                title={`${a.category}: ${a.percentage}%`}
              />
            ))}
          </div>

          {/* Legend */}
          <div className="space-y-2.5">
            {payload.allocations.map((a, idx) => (
              <div key={idx} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span
                    className="w-2.5 h-2.5 rounded-sm shrink-0"
                    style={{ backgroundColor: ALLOC_COLORS[idx % ALLOC_COLORS.length] }}
                  />
                  <span className="text-[#ccc] font-medium">{a.category}</span>
                </div>
                <div className="flex items-center gap-3 font-mono">
                  <span className="text-white font-bold">{a.percentage}%</span>
                  <span className="text-[#888]">₹{a.recommended_monthly_amount.toLocaleString('en-IN')}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Card 2 — Cashflow Distribution (Clear breakdown, no cut-offs) */}
        <div className="card-dark p-5 lg:col-span-1 relative flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-[#FF4D8D] mb-0.5">
                  MONTHLY INCOME BREAKDOWN
                </p>
                <h3 className="text-sm font-extrabold text-white">CASHFLOW DISTRIBUTION</h3>
              </div>
              <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded-md bg-[#00E87B]/10 text-[#00E87B]">
                ₹{payload.monthly_investable_surplus.toLocaleString('en-IN')}/mo Surplus
              </span>
            </div>

            {/* Income vs Expense vs Surplus mini-pills */}
            {payload.monthly_takehome ? (
              <div className="grid grid-cols-3 gap-2 my-3 p-2.5 rounded-xl bg-[#0F0F0F] border border-[#1A1A1A] text-center font-mono">
                <div>
                  <span className="text-[9px] text-[#666] block font-sans">TAKEOHOME</span>
                  <span className="text-xs font-bold text-white">₹{payload.monthly_takehome.toLocaleString('en-IN')}</span>
                </div>
                <div>
                  <span className="text-[9px] text-[#FF4D8D] block font-sans">EXPENSES</span>
                  <span className="text-xs font-bold text-[#FF4D8D]">₹{payload.monthly_fixed_expenses?.toLocaleString('en-IN')}</span>
                </div>
                <div>
                  <span className="text-[9px] text-[#00E87B] block font-sans">INVESTABLE</span>
                  <span className="text-xs font-bold text-[#00E87B]">₹{payload.monthly_investable_surplus.toLocaleString('en-IN')}</span>
                </div>
              </div>
            ) : null}

            {/* Monthly Investment Breakdown List */}
            <div className="space-y-2.5 mt-3">
              {payload.allocations.map((a, idx) => (
                <div key={idx} className="p-2.5 rounded-xl bg-[#0F0F0F] border border-[#1A1A1A] space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2 min-w-0 pr-2">
                      <span
                        className="w-2.5 h-2.5 rounded-full shrink-0"
                        style={{ backgroundColor: ALLOC_COLORS[idx % ALLOC_COLORS.length] }}
                      />
                      <span className="text-white font-bold truncate">{a.category}</span>
                    </div>
                    <div className="flex items-center gap-2 shrink-0 font-mono">
                      <span className="text-xs font-extrabold text-[#00E87B]">
                        ₹{a.recommended_monthly_amount.toLocaleString('en-IN')}
                      </span>
                      <span className="text-[10px] text-[#666]">({a.percentage}%)</span>
                    </div>
                  </div>
                  {/* Visual Bar */}
                  <div className="w-full h-1.5 rounded-full bg-[#1E1E1E] overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${a.percentage}%`,
                        backgroundColor: ALLOC_COLORS[idx % ALLOC_COLORS.length],
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Card 3 — Live Tickers (orange themed) */}
        <div className="card-dark p-5 lg:col-span-1 relative overflow-hidden">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold text-white">LIVE TICKERS</h3>
            <button className="p-1 rounded-lg hover:bg-[#1E1E1E] text-[#555] transition-colors">
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-2">
            {payload.allocations.filter(a => a.ticker).map((a, idx) => (
              <div key={idx} className="flex items-center justify-between p-2.5 rounded-xl bg-[#0F0F0F] border border-[#1A1A1A]">
                <div>
                  <span className="text-xs font-bold text-white block">{a.category}</span>
                  <span className="text-[10px] font-mono text-[#666]">{a.ticker}</span>
                </div>
                <div className="text-right">
                  <span className="text-sm font-extrabold text-white block font-mono">
                    {a.current_price ? `₹${a.current_price.toFixed(2)}` : '—'}
                  </span>
                  <span className="text-[10px] font-mono text-[#00E87B] flex items-center justify-end gap-0.5">
                    <ArrowUpRight className="w-3 h-3" />
                    Live
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Row 2: RSU + Tax + Checklist */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

        {/* RSU Strategy — Green card with glow */}
        <div className="card-green p-5 lg:col-span-1 shadow-[0_0_30px_rgba(0,232,123,0.15)]">
          <div className="flex items-center gap-2 mb-3">
            <Globe className="w-5 h-5" />
            <h3 className="text-sm font-extrabold">RSU & FOREIGN EQUITY</h3>
          </div>
          <p className="text-xs leading-relaxed opacity-80">
            {payload.rsu_strategy_summary}
          </p>
          <div className="mt-4 pt-3 border-t border-black/15 text-[11px] font-bold opacity-70 flex items-center justify-between">
            <span>Schedule FA Compliant</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </div>
        </div>

        {/* Tax Regime — Pink card with glow */}
        <div className="card-pink p-5 lg:col-span-1 shadow-[0_0_30px_rgba(255,77,141,0.15)]">
          <div className="flex items-center gap-2 mb-3">
            <FileText className="w-5 h-5" />
            <h3 className="text-sm font-extrabold">TAX REGIME OPTIMIZATION</h3>
          </div>
          <p className="text-xs leading-relaxed opacity-80">
            {payload.tax_regime_recommendation}
          </p>
          <div className="mt-4 pt-3 border-t border-white/15 text-[11px] font-bold opacity-70 flex items-center justify-between">
            <span>Section 115BAC Analysis</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </div>
        </div>

        {/* Actionable Execution Roadmap Checklist */}
        <div className="card-dark p-5 lg:col-span-1 border-[#FBBF24]/20 shadow-[0_0_20px_rgba(251,191,36,0.08)] flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <CheckSquare className="w-4 h-4 text-[#FBBF24]" />
                <h3 className="text-sm font-bold text-white">EXECUTION ROADMAP</h3>
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#FBBF24]/10 text-[#FBBF24] border border-[#FBBF24]/20">
                {Object.values(completedSteps).filter(Boolean).length}/{payload.actionable_steps.length} Completed
              </span>
            </div>

            <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
              {payload.actionable_steps.map((step, idx) => {
                const isChecked = !!completedSteps[idx];
                return (
                  <button
                    key={idx}
                    onClick={() => toggleStep(idx)}
                    className={`w-full flex items-start gap-2.5 p-2.5 rounded-xl border transition-all text-left text-xs ${
                      isChecked
                        ? 'bg-[#00E87B]/5 border-[#00E87B]/30 text-[#666] line-through'
                        : 'bg-[#0F0F0F] border-[#1A1A1A] text-[#ccc] hover:border-[#333] hover:bg-[#141414]'
                    }`}
                  >
                    {isChecked ? (
                      <CheckSquare className="w-4 h-4 text-[#00E87B] shrink-0 mt-0.5" />
                    ) : (
                      <Square className="w-4 h-4 text-[#FBBF24] shrink-0 mt-0.5" />
                    )}
                    <div className="leading-relaxed">
                      <span className="font-bold font-mono text-[#FBBF24] mr-1.5">
                        Step {idx + 1}:
                      </span>
                      {step.replace(/^Step\s*\d+\s*:\s*/i, '')}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
