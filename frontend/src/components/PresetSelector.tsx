'use client';

import React from 'react';
import { UserProfileInput, PresetPersona } from '@/types';
import { Sparkles, Building2, Rocket, ShieldAlert } from 'lucide-react';

import { PRESET_PERSONAS } from '@/components/TopActionBar';

interface PresetSelectorProps {
  onSelectPreset: (preset: UserProfileInput) => void;
  selectedPresetName?: string;
  isStreaming: boolean;
}

export default function PresetSelector({
  onSelectPreset,
  selectedPresetName,
  isStreaming
}: PresetSelectorProps) {
  return (
    <div className="w-full bg-slate-900/60 border border-slate-800/80 rounded-2xl p-4 backdrop-blur-md">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-3">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-emerald-400" />
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300">
            Quick Persona Presets
          </h3>
          <span className="text-[11px] text-slate-500 hidden md:inline">
            Click to auto-populate engineer profiles & run multi-agent engine
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {PRESET_PERSONAS.map((persona) => {
          const isSelected = selectedPresetName === persona.name;
          return (
            <button
              key={persona.name}
              onClick={() => onSelectPreset(persona.input)}
              disabled={isStreaming}
              className={`flex flex-col text-left p-3.5 rounded-xl border transition-all ${
                isSelected
                  ? 'bg-emerald-950/40 border-emerald-500/60 ring-1 ring-emerald-500/30'
                  : 'bg-slate-950/40 border-slate-800 hover:border-slate-700 hover:bg-slate-900/60'
              } disabled:opacity-50 group cursor-pointer`}
            >
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="text-xs font-bold text-white group-hover:text-emerald-400 transition-colors">
                  {persona.name}
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  {persona.badge}
                </span>
              </div>
              
              <div className="text-[11px] text-slate-400 flex items-center justify-between mt-1">
                <span>Income: ₹{(persona.input.monthly_takehome / 100000).toFixed(1)}L/mo</span>
                <span>Goal: {persona.input.primary_goal.replace('_', ' ')}</span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
