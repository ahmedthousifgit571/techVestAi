'use client';

import React from 'react';
import {
  LayoutDashboard,
  TrendingUp,
  Wallet,
  BookOpen,
  Settings,
  Cpu,
  X,
} from 'lucide-react';

interface SidebarProps {
  activeTab: 'advisor' | 'calculators' | 'knowledge';
  setActiveTab: (tab: 'advisor' | 'calculators' | 'knowledge') => void;
  className?: string;
  onCloseMobile?: () => void;
}

const NAV_ITEMS = [
  { id: 'advisor' as const, label: 'DASHBOARD', icon: LayoutDashboard },
  { id: 'calculators' as const, label: 'WEALTH TOOLS', icon: TrendingUp },
  { id: 'knowledge' as const, label: 'TAX & RULES', icon: BookOpen },
];

export default function Sidebar({ activeTab, setActiveTab, className = '', onCloseMobile }: SidebarProps) {
  return (
    <aside className={`flex flex-col w-56 shrink-0 bg-[#0F0F0F] border-r border-[#1E1E1E] h-screen overflow-y-auto ${className}`}>
      {/* Logo */}
      <div className="px-5 pt-6 pb-6 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-[#00E87B] flex items-center justify-center">
            <Cpu className="w-5 h-5 text-[#0A0A0A]" strokeWidth={2.5} />
          </div>
          <div>
            <h1 className="text-base font-extrabold text-white tracking-tight leading-none">
              TechVest AI
            </h1>
            <span className="text-[10px] font-semibold text-[#888] tracking-wider uppercase">
              Agentic Finance
            </span>
          </div>
        </div>
        {onCloseMobile && (
          <button
            onClick={onCloseMobile}
            className="p-1.5 rounded-lg hover:bg-[#1E1E1E] text-[#888] hover:text-white transition-colors lg:hidden"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex flex-col gap-1 px-3 flex-1">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`sidebar-nav-item ${activeTab === item.id ? 'active' : ''}`}
          >
            <item.icon className="w-[18px] h-[18px]" />
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      {/* Bottom Settings */}
      <div className="px-3 pb-5 mt-auto">
        <div className="border-t border-[#1E1E1E] pt-4">
          <button className="sidebar-nav-item">
            <Settings className="w-[18px] h-[18px]" />
            <span>Settings</span>
          </button>
        </div>
      </div>
    </aside>
  );
}
