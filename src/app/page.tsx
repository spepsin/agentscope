'use client';

import { dashboardMetrics, agents, traces } from '@/lib/mockData';
import StatusBadge from '@/components/StatusBadge';
import {
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid
} from 'recharts';
import {
  Activity, Cpu, AlertTriangle, Clock, Coins, TrendingUp, TrendingDown, Minus, Bot
} from 'lucide-react';
import Link from 'next/link';

function formatTokens(n: number) {
  if (n >= 1000000) return `${(n / 1000000).toFixed(1)}M`;
  if (n >= 1000) return `${(n / 1000).toFixed(0)}K`;
  return String(n);
}

function formatTime(iso: string) {
  const d = new Date(iso);
  return d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false });
}

const kpis = [
  {
    label: 'Active Agents',
    value: dashboardMetrics.activeAgents,
    suffix: `/ ${agents.length}`,
    icon: Bot,
    color: 'var(--accent-cyan)',
    bg: 'var(--accent-cyan-dim)',
    trend: 'up',
    trendVal: '+1 vs yesterday',
  },
  {
    label: 'Traces (24h)',
    value: dashboardMetrics.totalTraces24h.toLocaleString(),
    icon: Activity,
    color: 'var(--success)',
    bg: 'var(--success-dim)',
    trend: 'up',
    trendVal: '+12.4%',
  },
  {
    label: 'Error Rate',
    value: `${dashboardMetrics.errorRate}%`,
    icon: AlertTriangle,
    color: 'var(--error)',
    bg: 'var(--error-dim)',
    trend: 'down',
    trendVal: '+2.1% vs avg',
  },
  {
    label: 'Avg Latency',
    value: `${(dashboardMetrics.avgLatencyMs / 1000).toFixed(1)}s`,
    icon: Clock,
    color: 'var(--warning)',
    bg: 'var(--warning-dim)',
    trend: 'neutral',
    trendVal: '±3% vs avg',
  },
  {
    label: 'Tokens (24h)',
    value: formatTokens(dashboardMetrics.totalTokens24h),
    icon: Cpu,
    color: '#a78bfa',
    bg: 'var(--accent-purple-dim)',
    trend: 'up',
    trendVal: '+18.2%',
  },
  {
    label: 'Cost (24h)',
    value: `$${dashboardMetrics.totalCost24h.toFixed(2)}`,
    icon: Coins,
    color: '#fb923c',
    bg: 'rgba(251,146,60,0.12)',
    trend: 'up',
    trendVal: '+$2.40 vs avg',
  },
];

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const CustomTooltip = ({ active, payload, label, unit }: any) => {
  if (active && payload && payload.length) {
    return (
      <div style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--border-accent)',
        borderRadius: 8,
        padding: '8px 12px',
        fontSize: 12,
      }}>
        <div style={{ color: 'var(--text-muted)', marginBottom: 4 }}>{label}</div>
        <div style={{ color: 'var(--accent-cyan)', fontWeight: 600 }}>{payload[0].value}{unit}</div>
      </div>
    );
  }
  return null;
};

function MiniChart({ data, color, unit }: { data: { timestamp: string; value: number }[]; color: string; unit?: string }) {
  const chartData = data.map(d => ({ ...d, t: formatTime(d.timestamp) }));
  return (
    <ResponsiveContainer width="100%" height={80}>
      <AreaChart data={chartData} margin={{ top: 4, right: 0, left: 0, bottom: 0 }}>
        <defs>
          <linearGradient id={`grad-${color.replace(/[^a-z0-9]/gi, '')}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor={color} stopOpacity={0.3} />
            <stop offset="95%" stopColor={color} stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
        <XAxis dataKey="t" hide />
        <YAxis hide />
        <Tooltip content={<CustomTooltip unit={unit} />} />
        <Area type="monotone" dataKey="value" stroke={color} strokeWidth={2}
          fill={`url(#grad-${color.replace(/[^a-z0-9]/gi, '')})`} dot={false} />
      </AreaChart>
    </ResponsiveContainer>
  );
}

export default function DashboardPage() {
  const recentTraces = [...traces].sort((a, b) => new Date(b.startTime).getTime() - new Date(a.startTime).getTime()).slice(0, 5);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24, animation: 'fadeInUp 0.4s ease' }}>
      {/* Header */}
      <div>
        <h1 style={{ fontSize: 22, fontWeight: 700, color: 'var(--text-primary)', letterSpacing: '-0.5px' }}>
          Dashboard
        </h1>
        <p style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 4 }}>
          Real-time observability across all your AI agents
        </p>
        <div className="accent-line" style={{ width: 40, marginTop: 10 }} />
      </div>

      {/* KPI Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14 }}>
        {kpis.map(kpi => {
          const Icon = kpi.icon;
          const TrendIcon = kpi.trend === 'up' ? TrendingUp : kpi.trend === 'down' ? TrendingDown : Minus;
          const trendColor = kpi.label === 'Error Rate' && kpi.trend === 'down'
            ? 'var(--error)' : kpi.trend === 'up' ? 'var(--success)' : 'var(--text-muted)';
          return (
            <div key={kpi.label} className="card" style={{ padding: '16px 20px' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 12 }}>
                <div style={{
                  width: 36, height: 36, borderRadius: 9,
                  background: kpi.bg,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <Icon size={17} color={kpi.color} />
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 11, color: trendColor }}>
                  <TrendIcon size={12} />
                  {kpi.trendVal}
                </div>
              </div>
              <div style={{ fontSize: 26, fontWeight: 800, color: 'var(--text-primary)', lineHeight: 1, letterSpacing: '-0.5px' }}>
                {kpi.value}
                {kpi.suffix && <span style={{ fontSize: 14, fontWeight: 400, color: 'var(--text-muted)', marginLeft: 4 }}>{kpi.suffix}</span>}
              </div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>{kpi.label}</div>
            </div>
          );
        })}
      </div>

      {/* Charts Row */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 14 }}>
        {[
          { title: 'Error Rate', data: dashboardMetrics.errorRateSeries, color: '#ef4444', unit: '%' },
          { title: 'Avg Latency', data: dashboardMetrics.latencySeries, color: '#f59e0b', unit: 'ms' },
          { title: 'Token Usage', data: dashboardMetrics.tokenSeries, color: '#a78bfa', unit: '' },
        ].map(chart => (
          <div key={chart.title} className="card" style={{ padding: '16px 16px 8px' }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 12 }}>{chart.title} (24h)</div>
            <MiniChart data={chart.data} color={chart.color} unit={chart.unit} />
          </div>
        ))}
      </div>

      {/* Bottom Row: Agent Grid + Recent Traces */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
        {/* Agent Health Grid */}
        <div className="card" style={{ padding: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
            <h3 style={{ fontSize: 14, fontWeight: 600 }}>Agent Health</h3>
            <Link href="/traces" style={{ fontSize: 12, color: 'var(--accent-cyan)', textDecoration: 'none' }}>View all →</Link>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {agents.map(agent => (
              <div key={agent.id} style={{
                display: 'flex', alignItems: 'center', gap: 12,
                padding: '10px 12px', borderRadius: 8,
                background: 'var(--bg-secondary)',
                border: '1px solid var(--border)',
              }}>
                <div style={{
                  width: 32, height: 32, borderRadius: 8,
                  background: `linear-gradient(135deg, var(--accent-cyan-dim), var(--accent-purple-dim))`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 13, fontWeight: 700, color: 'var(--accent-cyan)',
                  flexShrink: 0,
                }}>
                  {agent.name.charAt(0)}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)', truncate: 'ellipsis' }}>{agent.name}</div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 1 }}>{agent.model}</div>
                </div>
                {/* Health bar */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <div style={{ width: 60, height: 4, background: 'var(--bg-card)', borderRadius: 4, overflow: 'hidden' }}>
                    <div style={{
                      height: '100%',
                      width: `${agent.healthScore}%`,
                      background: agent.healthScore >= 80 ? 'var(--success)' : agent.healthScore >= 50 ? 'var(--warning)' : 'var(--error)',
                      borderRadius: 4,
                      transition: 'width 0.4s ease',
                    }} />
                  </div>
                  <span style={{ fontSize: 11, color: 'var(--text-muted)', minWidth: 28 }}>{agent.healthScore}%</span>
                  <StatusBadge status={agent.status} size="sm" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Traces */}
        <div className="card" style={{ padding: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
            <h3 style={{ fontSize: 14, fontWeight: 600 }}>Recent Traces</h3>
            <Link href="/traces" style={{ fontSize: 12, color: 'var(--accent-cyan)', textDecoration: 'none' }}>View all →</Link>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {recentTraces.map(trace => (
              <Link key={trace.id} href={`/traces/${trace.id}`} style={{ textDecoration: 'none' }}>
                <div style={{
                  padding: '10px 12px', borderRadius: 8,
                  background: 'var(--bg-secondary)',
                  border: '1px solid var(--border)',
                  cursor: 'pointer',
                  transition: 'all 0.15s',
                }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--border-accent)'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)'; }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 5 }}>
                    <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-primary)' }}>{trace.agentName}</span>
                    <StatusBadge status={trace.status} size="sm" />
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 6, lineHeight: 1.4 }}>
                    {trace.goal.length > 55 ? trace.goal.slice(0, 55) + '…' : trace.goal}
                  </div>
                  <div style={{ display: 'flex', gap: 12 }}>
                    {[
                      { label: `${trace.totalSteps} steps` },
                      { label: formatTokens(trace.totalTokens) + ' tokens' },
                      { label: formatTime(trace.startTime) },
                    ].map(item => (
                      <span key={item.label} style={{ fontSize: 10, color: 'var(--text-muted)', fontFamily: 'JetBrains Mono, monospace' }}>
                        {item.label}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
