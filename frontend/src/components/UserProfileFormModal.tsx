'use client';

import React, { useState } from 'react';
import { UserProfileInput } from '@/types';
import { X, Sliders, DollarSign, ShieldAlert, Sparkles, Send } from 'lucide-react';

interface UserProfileFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (input: UserProfileInput) => void;
  currentInput: UserProfileInput;
  isStreaming: boolean;
}

export default function UserProfileFormModal({
  isOpen,
  onClose,
  onSubmit,
  currentInput,
  isStreaming
}: UserProfileFormModalProps) {
  const [formData, setFormData] = useState<UserProfileInput>(currentInput);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-xl glass-panel border border-slate-800 rounded-2xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-900/90">
          <div className="flex items-center gap-2">
            <Sliders className="w-5 h-5 text-emerald-400" />
            <h2 className="text-sm font-bold text-white tracking-wide">Configure Financial Profile</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
          {/* Income & Expenses Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Monthly Take-Home Salary (INR)
              </label>
              <input
                type="number"
                required
                min="10000"
                step="5000"
                value={formData.monthly_takehome}
                onChange={(e) => setFormData({ ...formData, monthly_takehome: Number(e.target.value) })}
                className="w-full px-3.5 py-2 rounded-xl text-xs font-mono glass-input"
                placeholder="e.g. 180000"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Fixed Expenses (Rent, EMI, Food)
              </label>
              <input
                type="number"
                required
                min="0"
                step="2000"
                value={formData.monthly_fixed_expenses}
                onChange={(e) => setFormData({ ...formData, monthly_fixed_expenses: Number(e.target.value) })}
                className="w-full px-3.5 py-2 rounded-xl text-xs font-mono glass-input"
                placeholder="e.g. 70000"
              />
            </div>
          </div>

          {/* Liquid Savings & RSUs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Current Liquid Savings / FDs (INR)
              </label>
              <input
                type="number"
                required
                min="0"
                step="10000"
                value={formData.current_liquid_savings}
                onChange={(e) => setFormData({ ...formData, current_liquid_savings: Number(e.target.value) })}
                className="w-full px-3.5 py-2 rounded-xl text-xs font-mono glass-input"
                placeholder="e.g. 200000"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Annual USD RSUs Vesting ($)
              </label>
              <input
                type="number"
                min="0"
                step="1000"
                value={formData.rsu_vesting_annual_usd}
                onChange={(e) => setFormData({ ...formData, rsu_vesting_annual_usd: Number(e.target.value) })}
                className="w-full px-3.5 py-2 rounded-xl text-xs font-mono glass-input"
                placeholder="e.g. 10000"
              />
            </div>
          </div>

          {/* Risk Tolerance & Primary Goal */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Risk Tolerance
              </label>
              <select
                value={formData.risk_tolerance}
                onChange={(e) => setFormData({ ...formData, risk_tolerance: e.target.value as any })}
                className="w-full px-3.5 py-2 rounded-xl text-xs font-mono glass-input bg-slate-900"
              >
                <option value="LOW">LOW (Capital Preservation)</option>
                <option value="MODERATE">MODERATE (Balanced Growth)</option>
                <option value="HIGH">HIGH (Aggressive Growth / FIRE)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Primary Financial Goal
              </label>
              <select
                value={formData.primary_goal}
                onChange={(e) => setFormData({ ...formData, primary_goal: e.target.value as any })}
                className="w-full px-3.5 py-2 rounded-xl text-xs font-mono glass-input bg-slate-900"
              >
                <option value="WEALTH_CREATION">WEALTH CREATION</option>
                <option value="FIRE">FIRE (Financial Independence)</option>
                <option value="BUY_HOUSE_3YRS">BUY HOUSE IN 3 YRS</option>
                <option value="EMERGENCY_FUND">EMERGENCY FUND BUFFER</option>
              </select>
            </div>
          </div>

          {/* Custom Query Prompt */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Custom Financial Goal & Question
            </label>
            <textarea
              rows={3}
              required
              value={formData.user_query}
              onChange={(e) => setFormData({ ...formData, user_query: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl text-xs font-sans glass-input leading-relaxed"
              placeholder="e.g. How should I allocate my monthly surplus and optimize tax on my upcoming RSU vest?"
            />
          </div>

          {/* Footer Actions */}
          <div className="pt-3 border-t border-slate-800 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold rounded-xl text-slate-400 hover:text-white transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isStreaming}
              className="flex items-center gap-2 px-5 py-2 text-xs font-bold rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 shadow-md shadow-emerald-500/20 active:scale-95 transition-all"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Save & Run Advisor</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
