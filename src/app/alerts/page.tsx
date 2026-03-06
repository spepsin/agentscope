'use client';

import { alerts } from '@/lib/mockData';
import StatusBadge from '@/components/StatusBadge';
import { useState } from 'react';
import { AlertTriangle, Info, Zap, X, ChevronRight } from 'lucide-react';
import { Alert, AlertSeverity } from '@/lib/types';

function formatTime(iso: string) {
  const d = new Date(iso);
  return d.toLocaleString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit', hour12: false });
}

const severityIcons: Record<AlertSeverity, React.ElementType> = {
  critical: AlertTriangle,
  warning: Zap,
  info: Info,
};
const severityColors: Record<AlertSeverity, string> = {
  critical: 'var(--error)',
  warning: 'var(--warning)',
  info: 'var(--running)',
};

function AlertModal({ alert, onClose }: { alert: Alert; onClose: () => void }) {
  const Icon = severityIcons[alert.severity];
  const color = severityColors[alert.severity];
  return (
    <div style={{
      position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(4px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000,
    }} onClick={onClose}>
      <div
        className="card"
        style={{ maxWidth: 560, width: '90%', padding: 28, position: 'relative' }}
        onClick={e => e.stopPropagation()}
      >
        <button onClick={onClose} style={{ position: 'absolute', top: 16, right: 16, background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
          <X size={16} />
        </button>

        <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start', marginBottom: 16 }}>
          <div style={{
            width: 40, height: 40, borderRadius: 10,
            background: `${color}22`, border: `1px solid ${color}44`,
            display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
          }}>
            <Icon size={20} color={color} />
          </div>
          <div>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 4 }}>
              <StatusBadge status={alert.severity} size="sm" />
              <StatusBadge status={alert.status} size="sm" />
            </div>
            <h2 style={{ fontSize: 16, fontWeight: 700 }}>{alert.title}</h2>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div>
            <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: 6 }}>Description</div>
            <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.7 }}>{alert.description}</p>
          </div>

          {alert.suggestedFix && (
            <div style={{ background: 'var(--success-dim)', border: '1px solid rgba(16,185,129,0.2)', borderRadius: 8, padding: '12px 14px' }}>
              <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--success)', marginBottom: 6 }}>💡 SUGGESTED FIX</div>
              <p style={{ fontSize: 13, color: 'var(--text-primary)', lineHeight: 1.7 }}>{alert.suggestedFix}</p>
            </div>
          )}

          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {[
              { label: 'Agent', val: alert.agentName },
              { label: 'Type', val: alert.anomalyType },
              { label: 'Detected', val: formatTime(alert.detectedAt) },
              ...(alert.traceId ? [{ label: 'Trace', val: alert.traceId }] : []),
            ].map(m => (
              <div key={m.label} style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border)', borderRadius: 6, padding: '4px 10px', fontSize: 11 }}>
                <span style={{ color: 'var(--text-muted)' }}>{m.label}: </span>
                <span style={{ fontFamily: 'JetBrains Mono, monospace', fontWeight: 500 }}>{m.val}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AlertsPage() {
  const [severityFilter, setSeverityFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selected, setSelected] = useState<Alert | null>(null);

  const filtered = alerts.filter(a => {
    const mSev = severityFilter === 'all' || a.severity === severityFilter;
    const mSt = statusFilter === 'all' || a.status === statusFilter;
    return mSev && mSt;
  });

  const criticalCount = alerts.filter(a => a.severity === 'critical' && a.status === 'active').length;
  const warningCount = alerts.filter(a => a.severity === 'warning' && a.status === 'active').length;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20, animation: 'fadeInUp 0.4s ease' }}>
      <div>
        <h1 style={{ fontSize: 22, fontWeight: 700, letterSpacing: '-0.5px' }}>Anomaly & Alerts</h1>
        <p style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 4 }}>
          Detected issues across all agents — click any alert for details and suggested fixes
        </p>
        <div className="accent-line" style={{ width: 40, marginTop: 10 }} />
      </div>

      {/* Summary cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
        {[
          { label: 'Critical Active', val: criticalCount, color: 'var(--error)', bg: 'var(--error-dim)' },
          { label: 'Warnings Active', val: warningCount, color: 'var(--warning)', bg: 'var(--warning-dim)' },
          { label: 'Resolved (7d)', val: alerts.filter(a => a.status === 'resolved').length, color: 'var(--success)', bg: 'var(--success-dim)' },
        ].map(s => (
          <div key={s.label} className="card" style={{ padding: '16px 20px', borderLeft: `3px solid ${s.color}` }}>
            <div style={{ fontSize: 28, fontWeight: 800, color: s.color }}>{s.val}</div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', gap: 5 }}>
          {['all', 'critical', 'warning', 'info'].map(s => (
            <button key={s} onClick={() => setSeverityFilter(s)} className="btn btn-ghost"
              style={{ padding: '5px 12px', fontSize: 11,
                background: severityFilter === s ? 'var(--accent-cyan-dim)' : 'transparent',
                borderColor: severityFilter === s ? 'var(--border-accent)' : 'var(--border)',
                color: severityFilter === s ? 'var(--accent-cyan)' : 'var(--text-secondary)',
              }}>
              {s.charAt(0).toUpperCase() + s.slice(1)}
            </button>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 5 }}>
          {['all', 'active', 'acknowledged', 'resolved'].map(s => (
            <button key={s} onClick={() => setStatusFilter(s)} className="btn btn-ghost"
              style={{ padding: '5px 12px', fontSize: 11,
                background: statusFilter === s ? 'var(--accent-cyan-dim)' : 'transparent',
                borderColor: statusFilter === s ? 'var(--border-accent)' : 'var(--border)',
                color: statusFilter === s ? 'var(--accent-cyan)' : 'var(--text-secondary)',
              }}>
              {s.charAt(0).toUpperCase() + s.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Alert list */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {filtered.map(alert => {
          const Icon = severityIcons[alert.severity];
          const color = severityColors[alert.severity];
          return (
            <div key={alert.id} className="card"
              onClick={() => setSelected(alert)}
              style={{
                padding: '16px 20px', cursor: 'pointer',
                borderLeft: `3px solid ${color}`,
                display: 'flex', alignItems: 'center', gap: 16,
                opacity: alert.status === 'resolved' ? 0.6 : 1,
              }}
              onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = 'var(--bg-card-hover)'}
              onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = 'var(--bg-card)'}
            >
              <div style={{
                width: 36, height: 36, borderRadius: 9,
                background: `${color}18`, flexShrink: 0,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <Icon size={17} color={color} />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                  <span style={{ fontSize: 13, fontWeight: 600 }}>{alert.title}</span>
                  <StatusBadge status={alert.severity} size="sm" />
                  <StatusBadge status={alert.status} size="sm" />
                </div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)', lineHeight: 1.5, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {alert.description}
                </div>
                <div style={{ marginTop: 6, display: 'flex', gap: 12 }}>
                  <span style={{ fontSize: 10, color: 'var(--text-muted)', fontFamily: 'JetBrains Mono, monospace' }}>{alert.agentName}</span>
                  <span style={{ fontSize: 10, color: 'var(--text-muted)', fontFamily: 'JetBrains Mono, monospace' }}>{alert.anomalyType}</span>
                  <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>{formatTime(alert.detectedAt)}</span>
                </div>
              </div>
              <ChevronRight size={16} color="var(--text-muted)" />
            </div>
          );
        })}
      </div>

      {selected && <AlertModal alert={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}
