'use client';

import React from 'react';
import { BookOpen, Database, CheckCircle, Scale, FileText } from 'lucide-react';

export default function KnowledgeEngine() {
  return (
    <div className="space-y-5">
      <div className="flex items-center gap-3 pb-4 border-b border-[#1E1E1E]">
        <div className="w-10 h-10 rounded-xl bg-[#FBBF24]/10 flex items-center justify-center">
          <BookOpen className="w-5 h-5 text-[#FBBF24]" />
        </div>
        <div>
          <h2 className="text-base font-extrabold text-white">Tax & RAG Knowledge Base</h2>
          <p className="text-xs text-[#666]">Curated financial vector embeddings for Indian tech workers.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Tax Slabs */}
        <div className="card-dark p-5">
          <div className="flex items-center gap-2 text-[#00E87B] font-bold text-sm mb-3">
            <Scale className="w-4 h-4" />
            <h3>Income Tax Slabs (FY 2024-25)</h3>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-[11px] font-mono text-left border-collapse">
              <thead>
                <tr className="border-b border-[#1E1E1E] text-[#888]">
                  <th className="py-2">Slab (INR)</th>
                  <th className="py-2">New Regime</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1A1A1A] text-[#ccc]">
                <tr><td className="py-2">Up to ₹3,00,000</td><td className="text-[#00E87B] font-bold">0%</td></tr>
                <tr><td className="py-2">₹3L – ₹7L</td><td className="text-[#00E87B]">5%</td></tr>
                <tr><td className="py-2">₹7L – ₹10L</td><td className="text-[#22D3EE]">10%</td></tr>
                <tr><td className="py-2">₹10L – ₹12L</td><td className="text-[#FBBF24]">15%</td></tr>
                <tr><td className="py-2">₹12L – ₹15L</td><td className="text-[#FF8C42]">20%</td></tr>
                <tr><td className="py-2">Above ₹15L</td><td className="text-[#FF4D8D] font-bold">30% + Cess</td></tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* RSU Rules */}
        <div className="card-dark p-5">
          <div className="flex items-center gap-2 text-[#22D3EE] font-bold text-sm mb-3">
            <FileText className="w-4 h-4" />
            <h3>RSU Taxation & Schedule FA</h3>
          </div>

          <ul className="space-y-2.5 text-xs text-[#ccc] leading-relaxed">
            <li className="flex items-start gap-2">
              <CheckCircle className="w-3.5 h-3.5 text-[#22D3EE] shrink-0 mt-0.5" />
              <span><strong className="text-white">Tax on Vest:</strong> Treated as Perquisite (salary income) at peak slab rate. Brokerages withhold ~31.2% via sell-to-cover.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle className="w-3.5 h-3.5 text-[#22D3EE] shrink-0 mt-0.5" />
              <span><strong className="text-white">Capital Gains:</strong> Held &gt;24 months = LTCG (20% indexed). Held ≤24 months = STCG (slab rate).</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle className="w-3.5 h-3.5 text-[#22D3EE] shrink-0 mt-0.5" />
              <span><strong className="text-white">Schedule FA:</strong> Every foreign asset (shares, RSUs, cash balance) must be declared in ITR-2/3.</span>
            </li>
          </ul>
        </div>
      </div>

      {/* RAG Pipeline */}
      <div className="card-dark p-5">
        <div className="flex items-center gap-2 text-[#8B5CF6] font-bold text-sm mb-3">
          <Database className="w-4 h-4" />
          <h3>ChromaDB Vector RAG Engine</h3>
        </div>
        <p className="text-xs text-[#999] leading-relaxed mb-4">
          TechVest AI uses a local ChromaDB vector store with SentenceTransformer embeddings. Financial documents are indexed locally for privacy.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            { step: '1. Ingest', desc: 'PDF tax guides & fund performance data' },
            { step: '2. Query', desc: 'Top-k vector search matched to user intent' },
            { step: '3. Synthesize', desc: 'Pydantic-validated strategy JSON payload' },
          ].map((item, idx) => (
            <div key={idx} className="p-3 rounded-xl bg-[#0F0F0F] border border-[#1A1A1A] text-xs">
              <span className="font-bold text-white block mb-1">{item.step}</span>
              <span className="text-[#666]">{item.desc}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
