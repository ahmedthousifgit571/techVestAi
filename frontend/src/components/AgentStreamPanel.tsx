'use client';

import React, { useState } from 'react';
import { AgentExecutionStep } from '@/types';
import {
  Cpu,
  Search,
  Database,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Terminal,
  ChevronDown,
  ChevronUp,
  Zap,
  MoreVertical,
} from 'lucide-react';

interface AgentStreamPanelProps {
  steps: AgentExecutionStep[];
  isStreaming: boolean;
  onRunAdvisor: () => void;
  errorMsg?: string | null;
}

const AGENT_COLORS: Record<string, { dot: string; text: string; bg: string }> = {
  'Profiler Agent':        { dot: 'bg-[#00E87B]', text: 'text-[#00E87B]', bg: 'bg-[#00E87B]/8'  },
  'Educator Agent (RAG)':  { dot: 'bg-[#8B5CF6]', text: 'text-[#A78BFA]', bg: 'bg-[#8B5CF6]/8'  },
  'Market Analyst Agent':  { dot: 'bg-[#22D3EE]', text: 'text-[#22D3EE]', bg: 'bg-[#22D3EE]/8'  },
  'Synthesizer Agent':     { dot: 'bg-[#FBBF24]', text: 'text-[#FBBF24]', bg: 'bg-[#FBBF24]/8'  },
  'System':                { dot: 'bg-[#FF4D8D]', text: 'text-[#FF4D8D]', bg: 'bg-[#FF4D8D]/8'  },
};

export default function AgentStreamPanel({
  steps,
  isStreaming,
  onRunAdvisor,
  errorMsg,
}: AgentStreamPanelProps) {
  const [showLogs, setShowLogs] = useState(false);

  return (
    <div className="card-dark flex flex-col h-full overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-[#1E1E1E]">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-8 h-8 rounded-lg bg-[#00E87B]/10 flex items-center justify-center">
              <Cpu className="w-4 h-4 text-[#00E87B]" />
            </div>
            {isStreaming && (
              <span className="absolute -top-0.5 -right-0.5 flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00E87B] opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#00E87B]" />
              </span>
            )}
          </div>
          <div>
            <h2 className="text-sm font-bold text-white leading-none">Multi-Agent Engine</h2>
            <p className="text-[11px] text-[#666] mt-0.5 font-mono">
              {isStreaming ? 'Live SSE stream...' : `${steps.length} steps logged`}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onRunAdvisor}
            disabled={isStreaming}
            className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold rounded-lg bg-[#00E87B] hover:bg-[#00C466] text-[#0A0A0A] transition-all active:scale-95 disabled:opacity-40"
          >
            {isStreaming ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Zap className="w-3.5 h-3.5" />
            )}
            <span>{isStreaming ? 'Running...' : 'Run Agents'}</span>
          </button>
          <button className="p-1.5 rounded-lg hover:bg-[#1E1E1E] text-[#666] transition-colors">
            <MoreVertical className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Steps */}
      <div className="flex-1 p-4 overflow-y-auto space-y-2.5 min-h-[280px] max-h-[480px]">
        {steps.length === 0 && !isStreaming && (
          <div className="h-full flex flex-col items-center justify-center text-center p-8">
            <div className="w-14 h-14 rounded-2xl bg-[#141414] border border-[#1E1E1E] flex items-center justify-center mb-4">
              <Cpu className="w-6 h-6 text-[#333]" />
            </div>
            <h3 className="text-sm font-bold text-[#555]">Agent Engine Idle</h3>
            <p className="text-xs text-[#444] max-w-xs mt-1">
              Select a persona or click Run Agents to begin.
            </p>
          </div>
        )}

        {steps.map((step, idx) => {
          const colors = AGENT_COLORS[step.agent_name] || AGENT_COLORS['Synthesizer Agent'];
          const isDone = step.step_type === 'COMPLETED';
          const isError = step.step_type === 'ERROR';

          return (
            <div
              key={idx}
              className={`p-3.5 rounded-xl border border-[#1E1E1E] ${colors.bg} relative`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <div className="flex items-center gap-2">
                  <span className={`w-2 h-2 rounded-full ${colors.dot}`} />
                  <span className={`text-xs font-bold ${colors.text}`}>
                    {step.agent_name}
                  </span>
                </div>
                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${
                    isDone
                      ? 'bg-[#00E87B]/15 text-[#00E87B]'
                      : isError
                      ? 'bg-[#FF4D8D]/15 text-[#FF4D8D]'
                      : 'bg-[#FBBF24]/15 text-[#FBBF24] animate-step-pulse'
                  }`}
                >
                  {step.step_type}
                </span>
              </div>

              <p className="text-xs text-[#ccc] leading-relaxed pl-4">
                {step.message}
              </p>

              {isDone && step.payload && (
                <div className="mt-2 pl-4 flex items-center gap-1.5 text-[11px] text-[#00E87B] font-mono">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Payload validated & rendered</span>
                </div>
              )}
            </div>
          );
        })}

        {isStreaming && (
          <div className="p-3.5 rounded-xl border border-[#1E1E1E] bg-[#00E87B]/5 animate-pulse">
            <div className="flex items-center gap-2">
              <Loader2 className="w-4 h-4 text-[#00E87B] animate-spin" />
              <span className="text-xs font-mono text-[#00E87B]">Agent reasoning...</span>
            </div>
          </div>
        )}

        {errorMsg && (
          <div className="p-3.5 rounded-xl border border-[#FF4D8D]/30 bg-[#FF4D8D]/8 flex items-start gap-2 text-xs text-[#FF7EB3]">
            <AlertCircle className="w-4 h-4 text-[#FF4D8D] shrink-0 mt-0.5" />
            <div>
              <span className="font-bold block text-[#FF4D8D]">Execution Failed</span>
              {errorMsg}
            </div>
          </div>
        )}
      </div>

      {/* Footer Toggle */}
      <div className="border-t border-[#1E1E1E] px-4 py-2.5 flex items-center justify-between">
        <button
          onClick={() => setShowLogs(!showLogs)}
          className="flex items-center gap-1.5 text-[#555] hover:text-white text-[11px] font-mono transition-colors"
        >
          <Terminal className="w-3.5 h-3.5" />
          <span>{showLogs ? 'Hide Logs' : 'View SSE Logs'}</span>
          {showLogs ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
        </button>
      </div>

      {showLogs && (
        <div className="bg-[#0A0A0A] p-3 font-mono text-[10px] text-[#00E87B]/80 max-h-40 overflow-y-auto border-t border-[#1A1A1A] space-y-1">
          {steps.map((s, i) => (
            <div key={i} className="whitespace-pre-wrap border-b border-[#111] pb-1">
              <span className="text-[#444]">[{new Date().toLocaleTimeString()}]</span>{' '}
              <span className="text-[#FBBF24]">{s.agent_name}</span> &gt; {s.step_type}: {s.message}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
