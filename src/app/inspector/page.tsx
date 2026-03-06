'use client';

import { traces } from '@/lib/mockData';
import { useState } from 'react';
import { TraceStep } from '@/lib/types';
import { Copy, CheckCircle, BarChart3, Clock, Coins } from 'lucide-react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';

// Gather all LLM calls across all traces
const allLLMSteps: (TraceStep & { traceId: string; agentName: string })[] = traces.flatMap(t =>
  t.steps.filter(s => s.llmCall).map(s => ({ ...s, traceId: t.id, agentName: t.agentName }))
);

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      onClick={() => { navigator.clipboard.writeText(text); setCopied(true); setTimeout(() => setCopied(false), 2000); }}
      style={{ background: 'var(--bg-card-hover)', border: '1px solid var(--border)', borderRadius: 6, padding: '4px 10px', cursor: 'pointer', color: 'var(--text-muted)', fontSize: 11, display: 'flex', alignItems: 'center', gap: 5 }}
    >
      {copied ? <CheckCircle size={11} color="var(--success)" /> : <Copy size={11} />}
      {copied ? 'Copied!' : 'Copy'}
    </button>
  );
}

function CodeViewer({ content, label, color }: { content: string; label: string; color: string }) {
  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
        <div style={{ fontSize: 11, fontWeight: 700, color, textTransform: 'uppercase', letterSpacing: '0.4px' }}>{label}</div>
        <CopyButton text={content} />
      </div>
      <pre style={{
        flex: 1,
        background: '#07101f',
        border: `1px solid ${color}33`,
        borderRadius: 8,
        padding: '14px 16px',
        fontSize: 11.5,
        fontFamily: 'JetBrains Mono, monospace',
        color: 'var(--text-primary)',
        whiteSpace: 'pre-wrap',
        wordBreak: 'break-word',
        lineHeight: 1.7,
        overflowY: 'auto',
        minHeight: 180,
        maxHeight: 300,
        margin: 0,
      }}>{content || '(empty)'}</pre>
    </div>
  );
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const PieTooltip = ({ active, payload }: any) => {
  if (active && payload?.length) {
    return (
      <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 8, padding: '6px 12px', fontSize: 12 }}>
        <span style={{ color: payload[0].payload.fill }}>{payload[0].name}: </span>
        <span style={{ fontWeight: 600 }}>{payload[0].value.toLocaleString()}</span>
      </div>
    );
  }
  return null;
};

export default function InspectorPage() {
  const [selectedIdx, setSelectedIdx] = useState(0);

  const step = allLLMSteps[selectedIdx];
  const call = step.llmCall!;

  const tokenData = [
    { name: 'Prompt', value: call.promptTokens, fill: '#00d4ff' },
    { name: 'Completion', value: call.completionTokens, fill: '#10b981' },
    { name: 'Cached', value: call.cachedTokens, fill: '#7c3aed' },
  ].filter(d => d.value > 0);

  const latencyData = [
    { phase: 'TTFT', ms: call.timeToFirstToken },
    { phase: 'Generation', ms: Math.max(0, call.latencyMs - call.timeToFirstToken) },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20, animation: 'fadeInUp 0.4s ease', height: '100%' }}>
      {/* Header */}
      <div>
        <h1 style={{ fontSize: 22, fontWeight: 700, letterSpacing: '-0.5px' }}>LLM Inspector</h1>
        <p style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 4 }}>
          Deep-dive into prompts, responses, token usage, and latency for every LLM call
        </p>
        <div className="accent-line" style={{ width: 40, marginTop: 10 }} />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr', gap: 16, minHeight: 0 }}>
        {/* Call selector */}
        <div className="card" style={{ overflow: 'auto', maxHeight: 'calc(100vh - 200px)' }}>
          <div style={{ padding: '12px 14px', borderBottom: '1px solid var(--border)', fontSize: 11, fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase' }}>
            {allLLMSteps.length} LLM Calls
          </div>
          {allLLMSteps.map((s, i) => (
            <div key={s.id} onClick={() => setSelectedIdx(i)}
              style={{
                padding: '10px 14px',
                borderBottom: '1px solid var(--border)',
                cursor: 'pointer',
                background: i === selectedIdx ? 'var(--accent-cyan-dim)' : 'transparent',
                borderLeft: i === selectedIdx ? '2px solid var(--accent-cyan)' : '2px solid transparent',
                transition: 'all 0.15s',
              }}
              onMouseEnter={e => { if (i !== selectedIdx) (e.currentTarget as HTMLElement).style.background = 'var(--bg-card-hover)'; }}
              onMouseLeave={e => { if (i !== selectedIdx) (e.currentTarget as HTMLElement).style.background = 'transparent'; }}
            >
              <div style={{ fontSize: 12, fontWeight: 600, color: i === selectedIdx ? 'var(--accent-cyan)' : 'var(--text-primary)', marginBottom: 3 }}>
                {s.name}
              </div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 3 }}>{s.agentName}</div>
              <div style={{ display: 'flex', gap: 8 }}>
                <span style={{ fontSize: 10, fontFamily: 'JetBrains Mono, monospace', color: 'var(--text-muted)' }}>{s.llmCall!.totalTokens.toLocaleString()} tok</span>
                <span style={{ fontSize: 10, fontFamily: 'JetBrains Mono, monospace', color: 'var(--text-muted)' }}>{s.llmCall!.latencyMs}ms</span>
              </div>
            </div>
          ))}
        </div>

        {/* Inspector panel */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14, minWidth: 0 }}>
          {/* Meta bar */}
          <div className="card" style={{ padding: '14px 20px' }}>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
              <div>
                <div style={{ fontSize: 10, color: 'var(--text-muted)', marginBottom: 2 }}>Model</div>
                <div style={{ fontSize: 13, fontWeight: 600, fontFamily: 'JetBrains Mono, monospace', color: 'var(--accent-cyan)' }}>{call.model}</div>
              </div>
              <div style={{ width: 1, height: 30, background: 'var(--border)' }} />
              {[
                { label: 'Temperature', val: call.temperature, icon: null },
                { label: 'Max Tokens', val: call.maxTokens.toLocaleString(), icon: null },
                { label: 'Total Tokens', val: call.totalTokens.toLocaleString(), icon: Coins },
                { label: 'Latency', val: `${call.latencyMs}ms`, icon: Clock },
                { label: 'Finish', val: call.finishReason, icon: null },
              ].map(m => (
                <div key={m.label}>
                  <div style={{ fontSize: 10, color: 'var(--text-muted)', marginBottom: 2 }}>{m.label}</div>
                  <div style={{ fontSize: 13, fontWeight: 500, fontFamily: 'JetBrains Mono, monospace' }}>{String(m.val)}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Prompt + Response */}
          <div style={{ display: 'flex', gap: 14, flex: 1, minHeight: 0 }}>
            <CodeViewer content={call.prompt} label="Prompt" color="var(--accent-cyan)" />
            <CodeViewer content={call.response || '(generating…)'} label="Response" color="var(--success)" />
          </div>

          {/* Charts row */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
            {/* Token donut */}
            <div className="card" style={{ padding: '16px 20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 12 }}>
                <BarChart3 size={14} color="var(--text-muted)" />
                <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-secondary)' }}>Token Breakdown</span>
              </div>
              <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
                <ResponsiveContainer width={120} height={120}>
                  <PieChart>
                    <Pie data={tokenData} dataKey="value" innerRadius={35} outerRadius={55} paddingAngle={3}>
                      {tokenData.map((d, i) => <Cell key={i} fill={d.fill} stroke="none" />)}
                    </Pie>
                    <Tooltip content={<PieTooltip />} />
                  </PieChart>
                </ResponsiveContainer>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {tokenData.map(d => (
                    <div key={d.name} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div style={{ width: 10, height: 10, borderRadius: 2, background: d.fill, flexShrink: 0 }} />
                      <div>
                        <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{d.name}</div>
                        <div style={{ fontSize: 13, fontWeight: 600, fontFamily: 'JetBrains Mono, monospace' }}>{d.value.toLocaleString()}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Latency waterfall */}
            <div className="card" style={{ padding: '16px 20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 12 }}>
                <Clock size={14} color="var(--text-muted)" />
                <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-secondary)' }}>Latency Waterfall</span>
              </div>
              <ResponsiveContainer width="100%" height={100}>
                <BarChart data={latencyData} layout="vertical" margin={{ top: 0, right: 20, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" horizontal={false} />
                  <XAxis type="number" tick={{ fontSize: 10, fill: 'var(--text-muted)' }} axisLine={false} tickLine={false} />
                  <YAxis type="category" dataKey="phase" tick={{ fontSize: 10, fill: 'var(--text-muted)' }} axisLine={false} tickLine={false} width={70} />
                  <Bar dataKey="ms" radius={4}>
                    {latencyData.map((_, i) => <Cell key={i} fill={i === 0 ? 'var(--accent-cyan)' : 'var(--success)'} />)}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
