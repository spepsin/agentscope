'use client';

import { Search, Bell, ChevronDown, RefreshCw } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function TopBar() {
  const [time, setTime] = useState('');

  useEffect(() => {
    const update = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }));
    };
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header style={{
      height: 56,
      background: 'var(--bg-secondary)',
      borderBottom: '1px solid var(--border)',
      display: 'flex',
      alignItems: 'center',
      padding: '0 20px',
      gap: 12,
      position: 'sticky',
      top: 0,
      zIndex: 100,
    }}>
      {/* Search */}
      <div style={{ flex: 1, maxWidth: 400, position: 'relative' }}>
        <Search size={14} color="var(--text-muted)" style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)' }} />
        <input
          className="input"
          placeholder="Search traces, agents, alerts..."
          style={{ paddingLeft: 32, height: 34, fontSize: 12 }}
        />
      </div>

      <div style={{ flex: 1 }} />

      {/* Live clock */}
      <div style={{
        fontFamily: 'JetBrains Mono, monospace',
        fontSize: 12,
        color: 'var(--text-muted)',
        background: 'var(--bg-card)',
        padding: '4px 10px',
        borderRadius: 6,
        border: '1px solid var(--border)',
      }}>
        {time}
      </div>

      {/* Refresh */}
      <button className="btn btn-ghost" style={{ padding: '6px 10px', gap: 5 }}>
        <RefreshCw size={13} />
        <span style={{ fontSize: 12 }}>Live</span>
        <span style={{
          width: 6, height: 6, borderRadius: '50%',
          background: 'var(--success)',
          boxShadow: '0 0 6px var(--success)',
          display: 'inline-block',
        }} />
      </button>

      {/* Alerts bell */}
      <button className="btn btn-ghost" style={{ padding: '6px 10px', position: 'relative' }}>
        <Bell size={14} />
        <span style={{
          position: 'absolute',
          top: 4,
          right: 4,
          width: 8,
          height: 8,
          borderRadius: '50%',
          background: 'var(--error)',
          border: '2px solid var(--bg-secondary)',
        }} />
      </button>

      {/* User avatar */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        padding: '4px 10px',
        borderRadius: 8,
        cursor: 'pointer',
        border: '1px solid var(--border)',
        background: 'var(--bg-card)',
      }}>
        <div style={{
          width: 26,
          height: 26,
          borderRadius: '50%',
          background: 'linear-gradient(135deg, var(--accent-cyan), var(--accent-purple))',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 11,
          fontWeight: 700,
          color: '#fff',
        }}>P</div>
        <span style={{ fontSize: 12, color: 'var(--text-secondary)', fontWeight: 500 }}>pepsins</span>
        <ChevronDown size={12} color="var(--text-muted)" />
      </div>
    </header>
  );
}
