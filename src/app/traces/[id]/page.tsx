'use client';

import { traces } from '@/lib/mockData';
import StatusBadge from '@/components/StatusBadge';
import { notFound } from 'next/navigation';
import { useState } from 'react';
import Link from 'next/link';
import { use } from 'react';
import {
  ArrowLeft, Brain, Wrench, GitFork, Database, Code2, 
  ChevronDown, ChevronRight, Copy, CheckCircle, Clock, Coins
} from 'lucide-react';
import { StepType, TraceStep } from '@/lib/types';

function formatDuration(ms: number) {
  if (ms === 0) return '…';
  if (ms >= 60000) return `${(ms / 60000).toFixed(1)}m`;
  if (ms >= 1000) return `${(ms / 1000).toFixed(2)}s`;
  return `${ms}ms`;
}

const stepIcons: Record<StepType, React.ElementType> = {
  llm_call: Brain,
  tool_call: Wrench,
  decision: GitFork,
  retrieval: Database,
  code_exec: Code2,
};

const stepColors: Record<StepType, string> = {
  llm_call: 'var(--accent-cyan)',
  tool_call: 'var(--warning)',
  decision: '#a78bfa',
  retrieval: 'var(--success)',
  code_exec: '#fb923c',
};

function CodeBlock({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <div style={{ position: 'relative' }}>
      <button onClick={handleCopy} style={{
        position: 'absolute', top: 8, right: 8,
        background: 'var(--bg-card)', border: '1px solid var(--border)',
        borderRadius: 5, padding: '3px 8px', cursor: 'pointer', color: 'var(--text-muted)',
        fontSize: 11, display: 'flex', alignItems: 'center', gap: 4,
      }}>
        {copied ? <CheckCircle size={11} color="var(--success)" /> : <Copy size={11} />}
        {copied ? 'Copied' : 'Copy'}
      </button>
      <pre style={{
        background: '#0a0f1a',
        border: '1px solid var(--border)',
        borderRadius: 8,
        padding: '14px 16px',
        fontSize: 11,
        fontFamily: 'JetBrains Mono, monospace',
        color: 'var(--text-primary)',
        whiteSpace: 'pre-wrap',
        wordBreak: 'break-word',
        lineHeight: 1.6,
        maxHeight: 200,
        overflowY: 'auto',
        margin: 0,
      }}>{code}</pre>
    </div>
  );
}

function StepCard({ step, index }: { step: TraceStep; index: number }) {
  const [open, setOpen] = useState(index === 0);
  const Icon = stepIcons[step.type] ?? Brain;
  const color = stepColors[step.type] ?? 'var(--accent-cyan)';

  const statusBorderColor = step.status === 'error' ? 'var(--error)'
    : step.status === 'warning' ? 'var(--warning)'
    : step.status === 'running' ? 'var(--running)'
    : 'transparent';

  return (
    <div style={{
      display: 'flex',
      gap: 0,
    }}>
      {/* Timeline line + dot */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginRight: 14 }}>
        <div style={{
          width: 32, height: 32, borderRadius: '50%',
          background: `rgba(${color === 'var(--accent-cyan)' ? '0,212,255' : color === 'var(--warning)' ? '245,158,11' : '167,139,250'},0.12)`,
          border: `2px solid ${color}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          flexShrink: 0,
          boxShadow: `0 0 12px ${color}44`,
        }}>
          <Icon size={14} color={color} />
        </div>
        <div style={{ flex: 1, width: 1, background: 'var(--border)', marginTop: 4 }} />
      </div>

      {/* Card */}
      <div style={{ flex: 1, marginBottom: 12 }}>
        <div
          className="card"
          onClick={() => setOpen(o => !o)}
          style={{
            cursor: 'pointer',
            borderLeft: `3px solid ${statusBorderColor === 'transparent' ? color : statusBorderColor}`,
            padding: '12px 16px',
            marginBottom: 0,
          }}
        >
          {/* Header */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ fontSize: 10, color: 'var(--text-muted)', fontFamily: 'JetBrains Mono, monospace', minWidth: 20 }}>
              #{step.stepNumber}
            </span>
            <span style={{ fontSize: 13, fontWeight: 600, flex: 1, color: 'var(--text-primary)' }}>{step.name}</span>
            <StatusBadge status={step.status} size="sm" />
            <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
              {step.durationMs > 0 && (
                <span style={{ fontSize: 11, color: 'var(--text-muted)', fontFamily: 'JetBrains Mono, monospace', display: 'flex', alignItems: 'center', gap: 3 }}>
                  <Clock size={10} /> {formatDuration(step.durationMs)}
                </span>
              )}
              {step.llmCall && (
                <span style={{ fontSize: 11, color: 'var(--text-muted)', fontFamily: 'JetBrains Mono, monospace', display: 'flex', alignItems: 'center', gap: 3 }}>
                  <Coins size={10} /> {step.llmCall.totalTokens.toLocaleString()}
                </span>
              )}
            </div>
            {open ? <ChevronDown size={14} color="var(--text-muted)" /> : <ChevronRight size={14} color="var(--text-muted)" />}
          </div>

          {/* Expanded content */}
          {open && (
            <div style={{ marginTop: 14, display: 'flex', flexDirection: 'column', gap: 12 }}>
              {step.thought && (
                <div>
                  <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-muted)', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.4px' }}>
                    💭 Thought
                  </div>
                  <div style={{
                    background: 'var(--accent-purple-dim)',
                    border: '1px solid rgba(124,58,237,0.2)',
                    borderRadius: 8,
                    padding: '10px 12px',
                    fontSize: 12,
                    color: '#c4b5fd',
                    lineHeight: 1.6,
                    fontStyle: 'italic',
                  }}>
                    {step.thought}
                  </div>
                </div>
              )}

              {step.llmCall && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {/* Meta row */}
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    {[
                      { label: 'Model', val: step.llmCall.model },
                      { label: 'Temp', val: step.llmCall.temperature },
                      { label: 'Prompt', val: `${step.llmCall.promptTokens} tok` },
                      { label: 'Completion', val: `${step.llmCall.completionTokens} tok` },
                      { label: 'Latency', val: formatDuration(step.llmCall.latencyMs) },
                      { label: 'TTFT', val: step.llmCall.timeToFirstToken ? `${step.llmCall.timeToFirstToken}ms` : '—' },
                    ].map(m => (
                      <div key={m.label} style={{
                        background: 'var(--bg-secondary)', border: '1px solid var(--border)',
                        borderRadius: 6, padding: '4px 10px', fontSize: 11,
                      }}>
                        <span style={{ color: 'var(--text-muted)' }}>{m.label}: </span>
                        <span style={{ color: 'var(--text-primary)', fontFamily: 'JetBrains Mono, monospace', fontWeight: 500 }}>{String(m.val)}</span>
                      </div>
                    ))}
                  </div>
                  <div>
                    <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-muted)', marginBottom: 6 }}>PROMPT</div>
                    <CodeBlock code={step.llmCall.prompt} />
                  </div>
                  {step.llmCall.response && (
                    <div>
                      <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--success)', marginBottom: 6 }}>RESPONSE</div>
                      <CodeBlock code={step.llmCall.response} />
                    </div>
                  )}
                </div>
              )}

              {step.toolCall && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <div style={{ display: 'flex', gap: 8 }}>
                    {[
                      { label: 'Tool', val: step.toolCall.toolName },
                      { label: 'Latency', val: formatDuration(step.toolCall.latencyMs) },
                      { label: 'Status', val: step.toolCall.status },
                    ].map(m => (
                      <div key={m.label} style={{
                        background: 'var(--bg-secondary)', border: '1px solid var(--border)',
                        borderRadius: 6, padding: '4px 10px', fontSize: 11,
                      }}>
                        <span style={{ color: 'var(--text-muted)' }}>{m.label}: </span>
                        <span style={{ color: 'var(--text-primary)', fontFamily: 'JetBrains Mono, monospace', fontWeight: 500 }}>{m.val}</span>
                      </div>
                    ))}
                  </div>
                  <div>
                    <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--warning)', marginBottom: 6 }}>INPUT</div>
                    <CodeBlock code={JSON.stringify(step.toolCall.input, null, 2)} />
                  </div>
                  <div>
                    <div style={{ fontSize: 11, fontWeight: 600, color: step.toolCall.status === 'error' ? 'var(--error)' : 'var(--success)', marginBottom: 6 }}>OUTPUT</div>
                    <CodeBlock code={typeof step.toolCall.output === 'string' ? step.toolCall.output : JSON.stringify(step.toolCall.output, null, 2)} />
                  </div>
                  {step.toolCall.error && (
                    <div style={{
                      background: 'var(--error-dim)', border: '1px solid rgba(239,68,68,0.2)',
                      borderRadius: 8, padding: '10px 12px', fontSize: 12, color: 'var(--error)',
                    }}>
                      ⚠ {step.toolCall.error}
                    </div>
                  )}
                </div>
              )}

              {step.error && (
                <div style={{
                  background: 'var(--error-dim)', border: '1px solid rgba(239,68,68,0.2)',
                  borderRadius: 8, padding: '10px 12px', fontSize: 12, color: 'var(--error)',
                  lineHeight: 1.6,
                }}>
                  ⚠ {step.error}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function TraceDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const trace = traces.find(t => t.id === id);
  if (!trace) notFound();

  const totalTokens = trace.steps.reduce((s, st) => s + (st.llmCall?.totalTokens ?? 0), 0);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20, animation: 'fadeInUp 0.4s ease' }}>
      {/* Back link */}
      <Link href="/traces" style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--text-muted)', textDecoration: 'none', fontSize: 13, width: 'fit-content' }}>
        <ArrowLeft size={14} /> Back to Traces
      </Link>

      {/* Trace header */}
      <div className="card" style={{ padding: '20px 24px' }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 12 }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
              <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 13, color: 'var(--accent-cyan)' }}>{trace.id}</span>
              <StatusBadge status={trace.status} />
            </div>
            <h1 style={{ fontSize: 18, fontWeight: 700, color: 'var(--text-primary)', letterSpacing: '-0.3px', lineHeight: 1.4 }}>
              {trace.goal}
            </h1>
          </div>
          <div style={{ fontSize: 12, color: 'var(--text-muted)', textAlign: 'right' }}>
            <div>{trace.agentName}</div>
            <div style={{ marginTop: 2 }}>{new Date(trace.startTime).toLocaleString()}</div>
          </div>
        </div>

        {/* Meta chips */}
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {[
            { label: 'Steps', val: trace.totalSteps },
            { label: 'Tokens', val: totalTokens.toLocaleString() },
            { label: 'Cost', val: `$${trace.totalCost.toFixed(4)}` },
            { label: 'Duration', val: formatDuration(trace.durationMs) },
          ].map(m => (
            <div key={m.label} style={{
              background: 'var(--bg-secondary)', border: '1px solid var(--border)',
              borderRadius: 8, padding: '6px 14px', fontSize: 12,
            }}>
              <span style={{ color: 'var(--text-muted)' }}>{m.label}: </span>
              <span style={{ fontWeight: 600, fontFamily: 'JetBrains Mono, monospace' }}>{String(m.val)}</span>
            </div>
          ))}
        </div>

        {trace.result && (
          <div style={{
            marginTop: 12,
            background: 'var(--success-dim)', border: '1px solid rgba(16,185,129,0.2)',
            borderRadius: 8, padding: '10px 14px', fontSize: 12, color: 'var(--success)',
          }}>
            ✓ {trace.result}
          </div>
        )}
        {trace.errorMessage && (
          <div style={{
            marginTop: 12,
            background: 'var(--error-dim)', border: '1px solid rgba(239,68,68,0.2)',
            borderRadius: 8, padding: '10px 14px', fontSize: 12, color: 'var(--error)',
          }}>
            ⚠ {trace.errorMessage}
          </div>
        )}
      </div>

      {/* Timeline */}
      <div>
        <h2 style={{ fontSize: 15, fontWeight: 600, marginBottom: 16, color: 'var(--text-secondary)' }}>
          Execution Timeline
        </h2>
        <div>
          {trace.steps.map((step, i) => (
            <StepCard key={step.id} step={step} index={i} />
          ))}
        </div>
      </div>
    </div>
  );
}
