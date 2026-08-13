'use client';

import React from 'react';
import { FinancialStrategyPayload } from '@/types';
import { TrendingUp, ShieldCheck, DollarSign, Timer, Wallet, ArrowUpRight } from 'lucide-react';

interface KpiMetricsRowProps {
  payload: FinancialStrategyPayload | null;
}

export default function KpiMetricsRow({ payload }: KpiMetricsRowProps) {
  const metrics = payload
    ? [
        {
          label: 'MONTHLY SURPLUS',
          value: `₹${payload.monthly_investable_surplus.toLocaleString('en-IN')}`,
          sub: payload.monthly_takehome && payload.monthly_fixed_expenses
            ? `(₹${payload.monthly_takehome.toLocaleString('en-IN')} - ₹${payload.monthly_fixed_expenses.toLocaleString('en-IN')})`
            : null,
          change: null,
          icon: DollarSign,
        },
        {
          label: 'EMERGENCY FUND',
          value: `₹${(payload.emergency_fund_current / 100000).toFixed(1)}L`,
          change: payload.emergency_fund_status,
          icon: ShieldCheck,
        },
        {
          label: 'SIP TARGET',
          value: `₹${payload.recommended_min_starting_sip.toLocaleString('en-IN')}`,
          change: null,
          icon: TrendingUp,
        },
        {
          label: 'HORIZON',
          value: payload.horizon_recommendation.replace('_', ' '),
          change: null,
          icon: Timer,
        },
        {
          label: 'ALLOCATIONS',
          value: `${payload.allocations.length} Assets`,
          change: null,
          icon: Wallet,
        },
      ]
    : [
        { label: 'MONTHLY SURPLUS', value: '—', change: null, icon: DollarSign },
        { label: 'EMERGENCY FUND', value: '—', change: null, icon: ShieldCheck },
        { label: 'SIP TARGET', value: '—', change: null, icon: TrendingUp },
        { label: 'HORIZON', value: '—', change: null, icon: Timer },
        { label: 'ALLOCATIONS', value: '—', change: null, icon: Wallet },
      ];

  const getStatusColor = (status: string | null) => {
    if (!status) return '';
    switch (status) {
      case 'HEALTHY': return 'text-[#00E87B]';
      case 'BUILDING': return 'text-[#FBBF24]';
      case 'CRITICAL': return 'text-[#FF4D8D]';
      default: return 'text-white/60';
    }
  };

  return (
    <div className="kpi-gradient p-5 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
      {metrics.map((m, idx) => (
        <div key={idx} className="flex flex-col gap-1">
          <span className="text-[10px] font-bold uppercase tracking-widest text-white/50">
            {m.label}
          </span>
          <div className="flex items-baseline gap-2">
            <span className="text-xl font-extrabold text-white tracking-tight">
              {m.value}
            </span>
            {m.change && (
              <span className={`text-[11px] font-bold ${getStatusColor(m.change)}`}>
                {m.change}
              </span>
            )}
          </div>
          {m.sub && (
            <span className="text-[10px] font-mono text-white/70 font-medium">
              {m.sub}
            </span>
          )}
        </div>
      ))}
    </div>
  );
}
