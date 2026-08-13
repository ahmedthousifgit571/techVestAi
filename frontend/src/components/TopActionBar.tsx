'use client';

import React, { useState, useEffect } from 'react';
import { ChevronDown, Edit3, Sparkles, Send, Cpu, Zap } from 'lucide-react';
import { UserProfileInput, PresetPersona } from '@/types';

export const PRESET_PERSONAS: PresetPersona[] = [
  {
    name: 'Senior Software Engineer @ MNC',
    role: 'Senior SDE / Staff Engineer',
    company: 'Big Tech / US MNC',
    badge: 'RSUs ($15k)',
    input: {
      monthly_takehome: 220000,
      monthly_fixed_expenses: 80000,
      current_liquid_savings: 500000,
      rsu_vesting_annual_usd: 15000,
      risk_tolerance: 'MODERATE',
      primary_goal: 'WEALTH_CREATION',
      user_query: 'I earn ₹2.2L take-home monthly with ₹1.4L surplus and $15k annual RSUs. How should I allocate for wealth creation while managing US foreign equity taxes?'
    }
  },
  {
    name: 'Team Lead @ High-Growth Startup',
    role: 'Team Lead / Tech Lead',
    company: 'Series B Startup',
    badge: 'FIRE Goal',
    input: {
      monthly_takehome: 320000,
      monthly_fixed_expenses: 100000,
      current_liquid_savings: 800000,
      rsu_vesting_annual_usd: 5000,
      risk_tolerance: 'HIGH',
      primary_goal: 'FIRE',
      user_query: 'Targeting FIRE in 8-10 years with ₹2.2L monthly surplus. Allocate aggressively into Nifty 50, Nasdaq 100 ETFs, and tax-efficient growth options.'
    }
  },
  {
    name: 'Junior Software Engineer @ Tech Co',
    role: 'Junior SDE / SDE 1',
    company: 'Product / IT Services',
    badge: 'Emergency Fund',
    input: {
      monthly_takehome: 75000,
      monthly_fixed_expenses: 35000,
      current_liquid_savings: 100000,
      rsu_vesting_annual_usd: 0,
      risk_tolerance: 'MODERATE',
      primary_goal: 'EMERGENCY_FUND',
      user_query: 'I earn ₹75,000 monthly with ₹40,000 surplus. Need guidance to complete my 6-month emergency buffer first and start initial equity SIPs.'
    }
  }
];

interface TopActionBarProps {
  onSelectPreset: (preset: UserProfileInput) => void;
  selectedPresetName: string;
  isStreaming: boolean;
  userQuery: string;
  onQueryChange: (query: string) => void;
  onSubmitQuery: () => void;
  apiStatus: 'online' | 'offline' | 'checking';
}

export default function TopActionBar({
  onSelectPreset,
  selectedPresetName,
  isStreaming,
  userQuery,
  onQueryChange,
  onSubmitQuery,
  apiStatus,
}: TopActionBarProps) {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {/* Left Card — Yellow — Agent Persona Selector */}
      <div className="card-yellow p-5 relative">
        <p className="text-xs font-bold uppercase tracking-widest opacity-70 mb-2">
          AGENT PERSONA PRESET
        </p>
        <div className="relative">
          <button
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            disabled={isStreaming}
            className="flex items-center justify-between w-full bg-black/15 hover:bg-black/25 rounded-xl px-4 py-2.5 transition-all text-left disabled:opacity-50"
          >
            <span className="text-sm font-bold">{selectedPresetName}</span>
            <ChevronDown className={`w-4 h-4 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
          </button>

          {isDropdownOpen && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-[#1A1A1A] border border-[#333] rounded-xl shadow-2xl z-50 overflow-hidden">
              {PRESET_PERSONAS.map((persona) => (
                <button
                  key={persona.name}
                  onClick={() => {
                    onSelectPreset(persona.input);
                    setIsDropdownOpen(false);
                  }}
                  className="w-full flex items-center justify-between px-4 py-3 hover:bg-[#252525] transition-colors text-left border-b border-[#222] last:border-0"
                >
                  <div>
                    <span className="text-sm font-bold text-white block">{persona.name}</span>
                    <span className="text-xs text-[#888]">₹{persona.input.monthly_takehome.toLocaleString('en-IN')}/mo • {persona.input.primary_goal.replace('_', ' ')}</span>
                  </div>
                  <span className="text-[10px] font-bold px-2 py-1 rounded-lg bg-[#00E87B]/15 text-[#00E87B]">
                    {persona.badge}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Right Card — Pink — Finance Question Input */}
      <div className="card-pink p-5 flex flex-col">
        <p className="text-xs font-bold uppercase tracking-widest opacity-70 mb-2">
          TYPE TO ASK ABOUT YOUR FINANCES
        </p>
        <div className="flex gap-2 flex-1">
          <textarea
            value={userQuery}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder="How will my investments look in 2035?"
            className="flex-1 bg-white/15 hover:bg-white/20 focus:bg-white/20 text-white placeholder-white/50 rounded-xl px-4 py-3 text-sm font-medium outline-none transition-all resize-none min-h-[72px]"
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey && !isStreaming) {
                e.preventDefault();
                onSubmitQuery();
              }
            }}
          />
          <button
            onClick={onSubmitQuery}
            disabled={isStreaming}
            className="w-10 h-10 flex items-center justify-center rounded-xl bg-white/20 hover:bg-white/30 transition-all active:scale-90 disabled:opacity-50 shrink-0 self-end"
          >
            {isStreaming ? (
              <Cpu className="w-5 h-5" />
            ) : (
              <Sparkles className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
