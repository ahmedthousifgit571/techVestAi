'use client';

import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface TickerItem {
  symbol: string;
  price: string;
  change: string;
  isPositive: boolean;
}

const TICKER_DATA: TickerItem[] = [
  { symbol: 'NIFTYBEES.NS', price: '₹268.45', change: '+0.84%', isPositive: true },
  { symbol: 'MON100.NS', price: '₹164.20', change: '+1.42%', isPositive: true },
  { symbol: 'USD/INR', price: '₹83.92', change: '-0.12%', isPositive: false },
  { symbol: 'TCS.NS', price: '₹4,210.00', change: '+1.15%', isPositive: true },
  { symbol: 'INFY.NS', price: '₹1,865.50', change: '+0.95%', isPositive: true },
  { symbol: 'GOLDBEES.NS', price: '₹62.80', change: '+0.35%', isPositive: true },
  { symbol: 'HDFCBANK.NS', price: '₹1,640.10', change: '-0.24%', isPositive: false },
  { symbol: 'NVDA', price: '$124.80', change: '+2.65%', isPositive: true },
];

export default function TickerMarquee() {
  return (
    <div className="w-full bg-[#0A0A0A] border-b border-[#1A1A1A] overflow-hidden py-2 select-none">
      <div className="overflow-hidden whitespace-nowrap w-full relative">
        <div className="animate-marquee flex items-center gap-10 text-xs font-mono">
          {[...TICKER_DATA, ...TICKER_DATA].map((item, idx) => (
            <div key={`${item.symbol}-${idx}`} className="inline-flex items-center gap-2">
              <span className="text-[#666] font-medium">{item.symbol}</span>
              <span className="text-white font-bold">{item.price}</span>
              <span className={`inline-flex items-center text-[11px] font-bold ${item.isPositive ? 'text-[#00E87B]' : 'text-[#FF4D8D]'}`}>
                {item.isPositive ? <TrendingUp className="w-3 h-3 mr-0.5" /> : <TrendingDown className="w-3 h-3 mr-0.5" />}
                {item.change}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
