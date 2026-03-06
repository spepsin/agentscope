import { AgentStatus, AlertSeverity } from '@/lib/types';

type StatusType = AgentStatus | AlertSeverity | 'active' | 'resolved' | 'acknowledged';

interface Props {
  status: StatusType;
  size?: 'sm' | 'md';
}

const labels: Record<string, string> = {
  success: 'Success',
  error: 'Error',
  running: 'Running',
  anomaly: 'Anomaly',
  idle: 'Idle',
  critical: 'Critical',
  warning: 'Warning',
  info: 'Info',
  active: 'Active',
  resolved: 'Resolved',
  acknowledged: 'Acknowledged',
};

const dotMap: Record<string, string> = {
  success: 'dot-success',
  error: 'dot-error',
  running: 'dot-running',
  anomaly: 'dot-anomaly',
  idle: 'dot-idle',
  critical: 'dot-error',
  warning: 'dot-warning',
  info: 'dot-running',
  active: 'dot-error',
  resolved: 'dot-success',
  acknowledged: 'dot-warning',
};

export default function StatusBadge({ status, size = 'md' }: Props) {
  const dotClass = dotMap[status] ?? 'dot-idle';
  const badgeClass = `badge badge-${status}`;

  return (
    <span className={badgeClass} style={size === 'sm' ? { fontSize: 10, padding: '2px 7px' } : {}}>
      <span className={`dot ${dotClass}`} style={size === 'sm' ? { width: 5, height: 5 } : {}} />
      {labels[status] ?? status}
    </span>
  );
}
