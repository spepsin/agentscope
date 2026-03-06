'use client';

import { traces } from '@/lib/mockData';
import StatusBadge from '@/components/StatusBadge';
import Link from 'next/link';
import { useState } from 'react';
import { Search, Filter, ArrowUpDown } from 'lucide-react';
import { AgentStatus } from '@/lib/types';

function formatDuration(ms: number) {
  if (ms >= 60000) return `${(ms / 60000).toFixed(1)}m`;
  if (ms >= 1000) return `${(ms / 1000).toFixed(1)}s`;
  return `${ms}ms`;
}

function formatTime(iso: string) {
  const d = new Date(iso);
  return d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false });
}

function formatTokens(n: number) {
  if (n >= 1000) return `${(n / 1000).toFixed(1)}K`;
  return String(n);
}

const ALL_STATUSES: AgentStatus[] = ['success', 'error', 'running', 'anomaly', 'idle'];

export default function TracesPage() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const filtered = traces.filter(t => {
    const matchSearch = !search ||
      t.agentName.toLowerCase().includes(search.toLowerCase()) ||
      t.id.toLowerCase().includes(search.toLowerCase()) ||
      t.goal.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'all' || t.status === statusFilter;
    return matchSearch && matchStatus;
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20, animation: 'fadeInUp 0.4s ease' }}>
      {/* Header */}
      <div>
        <h1 style={{ fontSize: 22, fontWeight: 700, letterSpacing: '-0.5px' }}>Traces</h1>
        <p style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 4 }}>
          {traces.length} total executions — click any trace to inspect the full timeline
        </p>
        <div className="accent-line" style={{ width: 40, marginTop: 10 }} />
      </div>

      {/* Toolbar */}
      <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
        <div style={{ position: 'relative', flex: 1, maxWidth: 360 }}>
          <Search size={13} color="var(--text-muted)" style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)' }} />
          <input
            className="input"
            placeholder="Search by agent, trace ID, or goal…"
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{ paddingLeft: 32, height: 36, fontSize: 12 }}
          />
        </div>

        <div style={{ display: 'flex', gap: 6 }}>
          {['all', ...ALL_STATUSES].map(s => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className="btn btn-ghost"
              style={{
                padding: '5px 12px',
                fontSize: 11,
                background: statusFilter === s ? 'var(--accent-cyan-dim)' : 'transparent',
                borderColor: statusFilter === s ? 'var(--border-accent)' : 'var(--border)',
                color: statusFilter === s ? 'var(--accent-cyan)' : 'var(--text-secondary)',
                fontWeight: statusFilter === s ? 600 : 400,
              }}
            >
              {s === 'all' ? 'All' : s.charAt(0).toUpperCase() + s.slice(1)}
            </button>
          ))}
        </div>

        <button className="btn btn-ghost" style={{ padding: '5px 12px', fontSize: 12, marginLeft: 'auto' }}>
          <Filter size={12} /> Filter
        </button>
        <button className="btn btn-ghost" style={{ padding: '5px 12px', fontSize: 12 }}>
          <ArrowUpDown size={12} /> Sort
        </button>
      </div>

      {/* Table */}
      <div className="card" style={{ overflow: 'hidden' }}>
        {/* Table header */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '140px 1fr 100px 70px 80px 80px 100px',
          padding: '10px 16px',
          borderBottom: '1px solid var(--border)',
          background: 'var(--bg-secondary)',
        }}>
          {['Trace ID', 'Goal', 'Agent', 'Steps', 'Duration', 'Tokens', 'Status'].map(h => (
            <div key={h} style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.4px' }}>
              {h}
            </div>
          ))}
        </div>

        {/* Table rows */}
        {filtered.length === 0 ? (
          <div style={{ padding: '40px 16px', textAlign: 'center', color: 'var(--text-muted)', fontSize: 13 }}>
            No traces match your filters.
          </div>
        ) : (
          filtered.map((trace, i) => (
            <Link key={trace.id} href={`/traces/${trace.id}`} style={{ textDecoration: 'none' }}>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '140px 1fr 100px 70px 80px 80px 100px',
                  padding: '12px 16px',
                  borderBottom: i < filtered.length - 1 ? '1px solid var(--border)' : 'none',
                  alignItems: 'center',
                  cursor: 'pointer',
                  transition: 'background 0.15s',
                }}
                onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = 'var(--bg-card-hover)'}
                onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = 'transparent'}
              >
                {/* Trace ID */}
                <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11, color: 'var(--accent-cyan)' }}>
                  {trace.id}
                </div>
                {/* Goal */}
                <div style={{ fontSize: 12, color: 'var(--text-primary)', paddingRight: 16, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {trace.goal}
                </div>
                {/* Agent */}
                <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{trace.agentName}</div>
                {/* Steps */}
                <div style={{ fontSize: 12, color: 'var(--text-secondary)', fontFamily: 'JetBrains Mono, monospace' }}>
                  {trace.totalSteps}
                </div>
                {/* Duration */}
                <div style={{ fontSize: 12, color: 'var(--text-secondary)', fontFamily: 'JetBrains Mono, monospace' }}>
                  {formatDuration(trace.durationMs)}
                </div>
                {/* Tokens */}
                <div style={{ fontSize: 12, color: 'var(--text-secondary)', fontFamily: 'JetBrains Mono, monospace' }}>
                  {formatTokens(trace.totalTokens)}
                </div>
                {/* Status */}
                <StatusBadge status={trace.status} size="sm" />
              </div>
            </Link>
          ))
        )}
      </div>

      <div style={{ fontSize: 12, color: 'var(--text-muted)', textAlign: 'center' }}>
        Showing {filtered.length} of {traces.length} traces
      </div>
    </div>
  );
}
