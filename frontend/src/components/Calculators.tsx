'use client';

import React, { useState } from 'react';
import { Calculator, DollarSign, ShieldAlert, Sliders, TrendingUp } from 'lucide-react';

export default function Calculators() {
  const [activeTab, setActiveTab] = useState<'sip' | 'rsu'>('sip');

  // SIP State
  const [monthlySip, setMonthlySip] = useState(50000);
  const [expectedReturn, setExpectedReturn] = useState(14);
  const [timeHorizon, setTimeHorizon] = useState(10);
  const [annualStepUp, setAnnualStepUp] = useState(10);

  // RSU State
  const [annualUsdRsu, setAnnualUsdRsu] = useState(20000);
  const [usdInrRate, setUsdInrRate] = useState(84.0);
  const [taxSlabPercent, setTaxSlabPercent] = useState(31.2);

  const calculateSipWealth = () => {
    let currentSip = monthlySip;
    let totalInvested = 0;
    let currentCorpus = 0;
    const monthlyRate = expectedReturn / 12 / 100;

    for (let year = 1; year <= timeHorizon; year++) {
      for (let month = 1; month <= 12; month++) {
        totalInvested += currentSip;
        currentCorpus = (currentCorpus + currentSip) * (1 + monthlyRate);
      }
      currentSip = currentSip * (1 + annualStepUp / 100);
    }

    return {
      totalInvested,
      estimatedGains: Math.max(0, currentCorpus - totalInvested),
      totalCorpus: currentCorpus,
    };
  };

  const sipResults = calculateSipWealth();

  const calculateRsuTax = () => {
    const grossInr = annualUsdRsu * usdInrRate;
    const taxLiabilityInr = grossInr * (taxSlabPercent / 100);
    const netRealizedInr = grossInr - taxLiabilityInr;
    const netRealizedUsd = netRealizedInr / usdInrRate;
    return { grossInr, taxLiabilityInr, netRealizedInr, netRealizedUsd };
  };

  const rsuResults = calculateRsuTax();

  const fmtLakhs = (val: number) =>
    val >= 10000000
      ? `₹${(val / 10000000).toFixed(2)} Cr`
      : `₹${(val / 100000).toFixed(2)} Lakhs`;

  // Yield bar heights for visualization
  const sipBarData = [
    { label: 'Invested', value: sipResults.totalInvested, color: '#8B5CF6' },
    { label: 'Returns', value: sipResults.estimatedGains, color: '#00E87B' },
    { label: 'Corpus', value: sipResults.totalCorpus, color: '#FBBF24' },
  ];

  return (
    <div className="space-y-5">
      {/* Tab Row */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-[#8B5CF6]/10 flex items-center justify-center">
          <Calculator className="w-5 h-5 text-[#8B5CF6]" />
        </div>
        <div className="flex-1">
          <h2 className="text-base font-extrabold text-white">Financial Tools for Engineers</h2>
          <p className="text-xs text-[#666]">Simulate wealth growth & RSU net realization</p>
        </div>
        <div className="flex items-center gap-1 bg-[#141414] p-1 rounded-xl border border-[#1E1E1E]">
          <button
            onClick={() => setActiveTab('sip')}
            className={`px-4 py-1.5 text-xs font-bold rounded-lg transition-all ${
              activeTab === 'sip'
                ? 'bg-[#00E87B] text-[#0A0A0A]'
                : 'text-[#888] hover:text-white'
            }`}
          >
            SIP FIRE Growth
          </button>
          <button
            onClick={() => setActiveTab('rsu')}
            className={`px-4 py-1.5 text-xs font-bold rounded-lg transition-all ${
              activeTab === 'rsu'
                ? 'bg-[#FF4D8D] text-white'
                : 'text-[#888] hover:text-white'
            }`}
          >
            RSU Tax Calc
          </button>
        </div>
      </div>

      {activeTab === 'sip' ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Controls */}
          <div className="card-dark p-6 lg:col-span-2 space-y-5">
            {/* Monthly SIP */}
            <div>
              <div className="flex justify-between text-xs font-semibold text-[#ccc] mb-2">
                <span>Monthly SIP</span>
                <span className="font-mono text-[#00E87B] font-bold">₹{monthlySip.toLocaleString('en-IN')}</span>
              </div>
              <input type="range" min="5000" max="300000" step="5000" value={monthlySip}
                onChange={(e) => setMonthlySip(Number(e.target.value))}
                className="w-full h-2 bg-[#1E1E1E] rounded-lg appearance-none cursor-pointer accent-[#00E87B]" />
            </div>
            {/* Expected CAGR */}
            <div>
              <div className="flex justify-between text-xs font-semibold text-[#ccc] mb-2">
                <span>Expected CAGR</span>
                <span className="font-mono text-[#8B5CF6] font-bold">{expectedReturn}%</span>
              </div>
              <input type="range" min="6" max="24" step="0.5" value={expectedReturn}
                onChange={(e) => setExpectedReturn(Number(e.target.value))}
                className="w-full h-2 bg-[#1E1E1E] rounded-lg appearance-none cursor-pointer accent-[#8B5CF6]" />
            </div>
            {/* Horizon */}
            <div>
              <div className="flex justify-between text-xs font-semibold text-[#ccc] mb-2">
                <span>Time Horizon</span>
                <span className="font-mono text-[#22D3EE] font-bold">{timeHorizon} Years</span>
              </div>
              <input type="range" min="1" max="30" step="1" value={timeHorizon}
                onChange={(e) => setTimeHorizon(Number(e.target.value))}
                className="w-full h-2 bg-[#1E1E1E] rounded-lg appearance-none cursor-pointer accent-[#22D3EE]" />
            </div>
            {/* Step-Up */}
            <div>
              <div className="flex justify-between text-xs font-semibold text-[#ccc] mb-2">
                <span>Annual Step-Up</span>
                <span className="font-mono text-[#FBBF24] font-bold">{annualStepUp}%</span>
              </div>
              <input type="range" min="0" max="25" step="1" value={annualStepUp}
                onChange={(e) => setAnnualStepUp(Number(e.target.value))}
                className="w-full h-2 bg-[#1E1E1E] rounded-lg appearance-none cursor-pointer accent-[#FBBF24]" />
            </div>
          </div>

          {/* Results */}
          <div className="card-dark p-6 flex flex-col justify-between">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#00E87B]">
                Projected Wealth
              </span>
              <div className="big-number text-white mt-1 mb-4">{fmtLakhs(sipResults.totalCorpus)}</div>

              {/* Mini Bar Chart */}
              <div className="flex items-end gap-3 h-24 mb-4">
                {sipBarData.map((bar, idx) => {
                  const maxVal = Math.max(...sipBarData.map(b => b.value));
                  const pct = (bar.value / maxVal) * 100;
                  return (
                    <div key={idx} className="flex-1 flex flex-col items-center gap-1">
                      <span className="text-[9px] font-mono text-[#888]">{fmtLakhs(bar.value)}</span>
                      <div
                        className="w-full rounded-t-lg transition-all duration-500"
                        style={{ height: `${pct}%`, backgroundColor: bar.color }}
                      />
                      <span className="text-[9px] text-[#666] font-medium">{bar.label}</span>
                    </div>
                  );
                })}
              </div>

              <div className="space-y-2 border-t border-[#1E1E1E] pt-3 text-xs">
                <div className="flex justify-between">
                  <span className="text-[#888]">Multiplier:</span>
                  <span className="font-mono font-bold text-[#FBBF24]">
                    {(sipResults.totalCorpus / (sipResults.totalInvested || 1)).toFixed(2)}x
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Controls */}
          <div className="card-dark p-6 lg:col-span-2 space-y-5">
            <div>
              <div className="flex justify-between text-xs font-semibold text-[#ccc] mb-2">
                <span>Annual USD RSUs ($)</span>
                <span className="font-mono text-[#22D3EE] font-bold">${annualUsdRsu.toLocaleString()}</span>
              </div>
              <input type="range" min="1000" max="100000" step="1000" value={annualUsdRsu}
                onChange={(e) => setAnnualUsdRsu(Number(e.target.value))}
                className="w-full h-2 bg-[#1E1E1E] rounded-lg appearance-none cursor-pointer accent-[#22D3EE]" />
            </div>
            <div>
              <div className="flex justify-between text-xs font-semibold text-[#ccc] mb-2">
                <span>USD/INR Rate</span>
                <span className="font-mono text-[#8B5CF6] font-bold">₹{usdInrRate.toFixed(2)}</span>
              </div>
              <input type="range" min="78" max="90" step="0.5" value={usdInrRate}
                onChange={(e) => setUsdInrRate(Number(e.target.value))}
                className="w-full h-2 bg-[#1E1E1E] rounded-lg appearance-none cursor-pointer accent-[#8B5CF6]" />
            </div>
            <div>
              <div className="flex justify-between text-xs font-semibold text-[#ccc] mb-2">
                <span>Tax Slab (%)</span>
                <span className="font-mono text-[#FF4D8D] font-bold">{taxSlabPercent}%</span>
              </div>
              <input type="range" min="10" max="39" step="0.1" value={taxSlabPercent}
                onChange={(e) => setTaxSlabPercent(Number(e.target.value))}
                className="w-full h-2 bg-[#1E1E1E] rounded-lg appearance-none cursor-pointer accent-[#FF4D8D]" />
            </div>
          </div>

          {/* Results */}
          <div className="card-dark p-6 flex flex-col justify-between">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#22D3EE]">
                Net Post-Tax Cashflow
              </span>
              <div className="big-number text-white mt-1 mb-4">{fmtLakhs(rsuResults.netRealizedInr)}</div>

              <div className="space-y-2.5 border-t border-[#1E1E1E] pt-3 text-xs">
                <div className="flex justify-between">
                  <span className="text-[#888]">Gross (INR):</span>
                  <span className="font-mono font-bold text-white">{fmtLakhs(rsuResults.grossInr)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#888]">TDS Tax:</span>
                  <span className="font-mono font-bold text-[#FF4D8D]">{fmtLakhs(rsuResults.taxLiabilityInr)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#888]">Net (USD):</span>
                  <span className="font-mono font-bold text-[#22D3EE]">
                    ${rsuResults.netRealizedUsd.toLocaleString('en-US', { maximumFractionDigits: 0 })}
                  </span>
                </div>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-[#FF4D8D]/8 border border-[#FF4D8D]/15 text-[11px] text-[#FF7EB3] mt-4 flex items-start gap-2">
              <ShieldAlert className="w-3.5 h-3.5 text-[#FF4D8D] shrink-0 mt-0.5" />
              <span>All foreign equities must be reported in Schedule FA of ITR-2/3.</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
