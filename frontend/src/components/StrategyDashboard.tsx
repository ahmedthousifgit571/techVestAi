'use client';

import React, { useState } from 'react';
import { FinancialStrategyPayload } from '@/types';
import { 
  TrendingUp, 
  ShieldCheck, 
  DollarSign, 
  PieChart as PieIcon, 
  FileText, 
  CheckSquare, 
  Square, 
  Sparkles, 
  ArrowUpRight, 
  Globe, 
  AlertTriangle,
  Award,
  ChevronRight
} from 'lucide-react';

interface StrategyDashboardProps {
  payload: FinancialStrategyPayload | null;
  isLoading: boolean;
}

export default function StrategyDashboard({ payload, isLoading }: StrategyDashboardProps) {
  const [completedSteps, setCompletedSteps] = useState<Record<number, boolean>>({});

  const toggleStep = (index: number) => {
    setCompletedSteps((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  if (isLoading) {
    return (
      <div className="h-full glass-card border border-slate-800 rounded-2xl p-8 flex flex-col items-center justify-center text-center space-y-4">
        <div className="relative">
          <div className="w-16 h-16 rounded-full border-4 border-emerald-500/20 border-t-emerald-500 animate-spin"></div>
          <Sparkles className="w-6 h-6 text-emerald-400 absolute inset-0 m-auto animate-pulse" />
        </div>
        <div>
          <h3 className="text-base font-bold text-white">Synthesizing Strategy Payload</h3>
          <p className="text-xs text-slate-400 max-w-sm mt-1">
            Agents are analyzing tax slabs, yfinance live market quotes, and RSU vesting schedules...
          </p>
        </div>
      </div>
    );
  }

  if (!payload) {
    return (
      <div className="h-full glass-card border border-slate-800 rounded-2xl p-8 flex flex-col items-center justify-center text-center text-slate-400 space-y-3">
        <PieIcon className="w-12 h-12 text-slate-600 animate-pulse-subtle" />
        <h3 className="text-sm font-bold text-slate-300">Financial Strategy Dashboard Idle</h3>
        <p className="text-xs text-slate-500 max-w-xs">
          Run the multi-agent advisor or select a persona preset to view your tailored strategy payload.
        </p>
      </div>
    );
  }

  const getEmergencyBadge = (status: string) => {
    switch (status) {
      case 'HEALTHY':
        return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30';
      case 'BUILDING':
        return 'bg-amber-500/20 text-amber-300 border-amber-500/30';
      default:
        return 'bg-rose-500/20 text-rose-400 border-rose-500/30';
    }
  };

  return (
    <div className="space-y-5">
      {/* 1. KPI Summary Banner */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {/* Monthly Surplus */}
        <div className="glass-card p-4 border border-slate-800 hover:border-emerald-500/30 transition-all">
          <div className="flex items-center justify-between text-slate-400 text-xs font-semibold mb-1">
            <span>Investable Surplus</span>
            <DollarSign className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-xl font-extrabold text-white font-mono">
            ₹{payload.monthly_investable_surplus.toLocaleString('en-IN')}
          </div>
          <span className="text-[10px] text-emerald-400 font-medium">Available Monthly</span>
        </div>

        {/* Starting SIP */}
        <div className="glass-card p-4 border border-slate-800 hover:border-teal-500/30 transition-all">
          <div className="flex items-center justify-between text-slate-400 text-xs font-semibold mb-1">
            <span>Recommended SIP</span>
            <TrendingUp className="w-4 h-4 text-teal-400" />
          </div>
          <div className="text-xl font-extrabold text-white font-mono">
            ₹{payload.recommended_min_starting_sip.toLocaleString('en-IN')}
          </div>
          <span className="text-[10px] text-teal-400 font-medium">Monthly SIP Deployment</span>
        </div>

        {/* Emergency Fund */}
        <div className="glass-card p-4 border border-slate-800 hover:border-cyan-500/30 transition-all">
          <div className="flex items-center justify-between text-slate-400 text-xs font-semibold mb-1">
            <span>Emergency Buffer</span>
            <ShieldCheck className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="text-xl font-extrabold text-white font-mono">
            ₹{(payload.emergency_fund_current / 100000).toFixed(1)}L
          </div>
          <div className="flex items-center gap-1.5 mt-1">
            <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full border ${getEmergencyBadge(payload.emergency_fund_status)}`}>
              {payload.emergency_fund_status}
            </span>
            <span className="text-[10px] text-slate-500">Target: ₹{(payload.emergency_fund_target / 100000).toFixed(1)}L</span>
          </div>
        </div>

        {/* Investment Horizon */}
        <div className="glass-card p-4 border border-slate-800 hover:border-amber-500/30 transition-all">
          <div className="flex items-center justify-between text-slate-400 text-xs font-semibold mb-1">
            <span>Strategy Horizon</span>
            <Award className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-base font-extrabold text-amber-400 uppercase font-mono">
            {payload.horizon_recommendation.replace('_', ' ')}
          </div>
          <span className="text-[10px] text-slate-400">Risk Profile Matched</span>
        </div>
      </div>

      {/* 2. Asset Allocation Breakdown Card */}
      <div className="glass-card p-5 border border-slate-800">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <PieIcon className="w-5 h-5 text-emerald-400" />
            <h3 className="text-sm font-bold text-white tracking-wide">
              Target Asset Allocation & Live Tickers
            </h3>
          </div>
          <span className="text-xs font-mono text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
            100% Allocated
          </span>
        </div>

        {/* Allocation Progress Bar */}
        <div className="w-full h-3 rounded-full bg-slate-900 overflow-hidden flex mb-5 border border-slate-800">
          {payload.allocations.map((alloc, idx) => {
            const colors = ['bg-emerald-500', 'bg-teal-500', 'bg-cyan-500', 'bg-amber-500'];
            return (
              <div
                key={idx}
                style={{ width: `${alloc.percentage}%` }}
                className={`${colors[idx % colors.length]} transition-all duration-500 hover:opacity-80`}
                title={`${alloc.category}: ${alloc.percentage}%`}
              />
            );
          })}
        </div>

        {/* Allocation Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
          {payload.allocations.map((alloc, idx) => (
            <div key={idx} className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800/80 hover:border-slate-700 transition-all">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs font-bold text-slate-200">
                  {alloc.category}
                </span>
                <span className="text-xs font-mono font-extrabold text-emerald-400">
                  {alloc.percentage}%
                </span>
              </div>

              <div className="text-sm font-extrabold text-white font-mono mb-2">
                ₹{alloc.recommended_monthly_amount.toLocaleString('en-IN')}<span className="text-[10px] text-slate-400 font-sans font-normal">/mo</span>
              </div>

              {alloc.ticker && (
                <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 border-t border-slate-900 pt-2">
                  <span className="text-slate-400">{alloc.ticker}</span>
                  {alloc.current_price && (
                    <span className="text-slate-300 font-semibold">
                      ₹{alloc.current_price.toFixed(2)}
                    </span>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* 3. Deep Insights Grid: RSU & Tax Regime Strategy */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* RSU & Foreign Equity Card */}
        <div className="glass-card p-5 border border-slate-800 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Globe className="w-5 h-5 text-cyan-400" />
              <h3 className="text-sm font-bold text-white">
                RSU & Foreign Equity Strategy
              </h3>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed bg-slate-950/50 p-3.5 rounded-xl border border-slate-800/80 font-sans">
              {payload.rsu_strategy_summary}
            </p>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-cyan-400 font-mono">
            <span>Schedule FA Compliant</span>
            <span className="flex items-center gap-1">
              US Tech Exposure <ChevronRight className="w-3 h-3" />
            </span>
          </div>
        </div>

        {/* Tax Regime Advisor Card */}
        <div className="glass-card p-5 border border-slate-800 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <FileText className="w-5 h-5 text-teal-400" />
              <h3 className="text-sm font-bold text-white">
                Tax Regime Optimization
              </h3>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed bg-slate-950/50 p-3.5 rounded-xl border border-slate-800/80 font-sans">
              {payload.tax_regime_recommendation}
            </p>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-teal-400 font-mono">
            <span>Section 115BAC Optimized</span>
            <span className="flex items-center gap-1">
              Tax Savings First <ChevronRight className="w-3 h-3" />
            </span>
          </div>
        </div>
      </div>

      {/* 4. Actionable 1-2-3 Execution Checklist */}
      <div className="glass-card p-5 border border-slate-800">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <CheckSquare className="w-5 h-5 text-amber-400" />
            <h3 className="text-sm font-bold text-white">
              Actionable Execution Checklist for Engineer
            </h3>
          </div>
          <span className="text-xs text-slate-400 font-mono">
            {Object.values(completedSteps).filter(Boolean).length} / {payload.actionable_steps.length} Completed
          </span>
        </div>

        <div className="space-y-2.5">
          {payload.actionable_steps.map((step, idx) => {
            const isChecked = !!completedSteps[idx];
            return (
              <div
                key={idx}
                onClick={() => toggleStep(idx)}
                className={`p-3.5 rounded-xl border transition-all cursor-pointer flex items-start gap-3 ${
                  isChecked
                    ? 'bg-emerald-950/20 border-emerald-500/40 text-slate-400 line-through'
                    : 'bg-slate-950/60 border-slate-800 text-slate-200 hover:border-slate-700'
                }`}
              >
                <div className="mt-0.5 shrink-0">
                  {isChecked ? (
                    <CheckSquare className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <Square className="w-4 h-4 text-slate-500" />
                  )}
                </div>
                <div className="text-xs font-sans leading-relaxed">
                  <span className="font-bold font-mono text-amber-400 mr-2">Step {idx + 1}:</span>
                  {step}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
