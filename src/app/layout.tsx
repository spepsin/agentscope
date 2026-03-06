import type { Metadata } from 'next';
import './globals.css';
import Sidebar from '@/components/Sidebar';
import TopBar from '@/components/TopBar';

export const metadata: Metadata = {
  title: 'AgentScope — AI Agent Observability Platform',
  description: 'Monitor, trace, and debug AI agent executions in real-time. Detect anomalies, inspect LLM calls, and understand every decision your agents make.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div style={{ display: 'flex', height: '100vh', overflow: 'hidden' }}>
          <Sidebar />
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
            <TopBar />
            <main style={{
              flex: 1,
              overflow: 'auto',
              background: 'var(--bg-primary)',
              padding: '24px',
            }}>
              {children}
            </main>
          </div>
        </div>
      </body>
    </html>
  );
}
