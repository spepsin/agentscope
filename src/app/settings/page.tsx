'use client';

import { Settings, Sliders, Bell, Cpu, Shield, Key } from 'lucide-react';

const sections = [
  {
    icon: Sliders,
    title: 'General',
    description: 'Platform preferences, timezone, and display settings',
    items: ['Default model view', 'Token display unit', 'Timezone', 'Date format'],
  },
  {
    icon: Bell,
    title: 'Alert Rules',
    description: 'Configure thresholds for anomaly detection and alerting',
    items: ['Error rate threshold (%)', 'Token budget limit (per trace)', 'Max loop iterations', 'Latency SLA (ms)'],
  },
  {
    icon: Cpu,
    title: 'Models & Budget',
    description: 'Set cost limits and model preferences per agent',
    items: ['Monthly token budget', 'Per-trace cost cap ($)', 'Fallback model strategy', 'Cache policy'],
  },
  {
    icon: Key,
    title: 'API Keys',
    description: 'Manage integrations with LLM providers and tools',
    items: ['OpenAI API key', 'Anthropic API key', 'Google AI API key', 'Webhook endpoint'],
  },
  {
    icon: Shield,
    title: 'Access & Security',
    description: 'User roles, audit logs, and data retention policies',
    items: ['User management', 'Role-based access', 'Audit log retention', 'PII masking'],
  },
];

export default function SettingsPage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20, animation: 'fadeInUp 0.4s ease' }}>
      <div>
        <h1 style={{ fontSize: 22, fontWeight: 700, letterSpacing: '-0.5px' }}>Settings</h1>
        <p style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 4 }}>
          Configure your AgentScope workspace, alert rules, and API integrations
        </p>
        <div className="accent-line" style={{ width: 40, marginTop: 10 }} />
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {sections.map(section => {
          const Icon = section.icon;
          return (
            <div key={section.title} className="card" style={{ padding: '20px 24px' }}>
              <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start', marginBottom: 16 }}>
                <div style={{
                  width: 38, height: 38, borderRadius: 9,
                  background: 'var(--accent-cyan-dim)', flexShrink: 0,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <Icon size={17} color="var(--accent-cyan)" />
                </div>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 600 }}>{section.title}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>{section.description}</div>
                </div>
                <button className="btn btn-ghost" style={{ marginLeft: 'auto', fontSize: 12, padding: '6px 14px' }}>
                  Configure
                </button>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 8 }}>
                {section.items.map(item => (
                  <div key={item} style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    padding: '8px 12px', borderRadius: 7, background: 'var(--bg-secondary)',
                    border: '1px solid var(--border)',
                  }}>
                    <span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{item}</span>
                    <div style={{ width: 32, height: 18, borderRadius: 9, background: 'var(--accent-cyan)', position: 'relative', cursor: 'pointer' }}>
                      <div style={{ position: 'absolute', right: 2, top: 2, width: 14, height: 14, borderRadius: '50%', background: '#000' }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <div style={{
        padding: '16px 20px',
        borderRadius: 10,
        background: 'linear-gradient(135deg, var(--accent-cyan-dim), var(--accent-purple-dim))',
        border: '1px solid var(--border-accent)',
        display: 'flex', alignItems: 'center', gap: 14,
      }}>
        <Settings size={20} color="var(--accent-cyan)" />
        <div>
          <div style={{ fontSize: 13, fontWeight: 600 }}>AgentScope v0.1.0</div>
          <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Enterprise AI Observability — All systems operational</div>
        </div>
        <button className="btn btn-primary" style={{ marginLeft: 'auto' }}>
          Check for Updates
        </button>
      </div>
    </div>
  );
}
