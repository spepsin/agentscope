export type AgentStatus = 'running' | 'success' | 'error' | 'anomaly' | 'idle';
export type StepType = 'llm_call' | 'tool_call' | 'decision' | 'retrieval' | 'code_exec';
export type AlertSeverity = 'critical' | 'warning' | 'info';

export interface Agent {
  id: string;
  name: string;
  description: string;
  status: AgentStatus;
  lastRun: string;
  totalRuns: number;
  errorRate: number;
  avgLatency: number;
  healthScore: number;
  model: string;
}

export interface LLMCall {
  id: string;
  model: string;
  temperature: number;
  maxTokens: number;
  promptTokens: number;
  completionTokens: number;
  cachedTokens: number;
  totalTokens: number;
  latencyMs: number;
  timeToFirstToken: number;
  prompt: string;
  response: string;
  finishReason: string;
}

export interface ToolCall {
  id: string;
  toolName: string;
  input: Record<string, unknown>;
  output: Record<string, unknown> | string;
  latencyMs: number;
  status: 'success' | 'error';
  error?: string;
}

export interface TraceStep {
  id: string;
  stepNumber: number;
  type: StepType;
  name: string;
  status: 'success' | 'error' | 'warning' | 'running';
  startTime: string;
  durationMs: number;
  llmCall?: LLMCall;
  toolCall?: ToolCall;
  thought?: string;
  error?: string;
}

export interface Trace {
  id: string;
  agentId: string;
  agentName: string;
  status: AgentStatus;
  startTime: string;
  endTime?: string;
  durationMs: number;
  totalSteps: number;
  totalTokens: number;
  totalCost: number;
  steps: TraceStep[];
  goal: string;
  result?: string;
  errorMessage?: string;
}

export interface Alert {
  id: string;
  severity: AlertSeverity;
  title: string;
  description: string;
  agentId: string;
  agentName: string;
  traceId?: string;
  detectedAt: string;
  status: 'active' | 'resolved' | 'acknowledged';
  anomalyType: string;
  suggestedFix: string;
}

export interface MetricPoint {
  timestamp: string;
  value: number;
}

export interface DashboardMetrics {
  activeAgents: number;
  totalTraces24h: number;
  errorRate: number;
  avgLatencyMs: number;
  totalTokens24h: number;
  totalCost24h: number;
  errorRateSeries: MetricPoint[];
  latencySeries: MetricPoint[];
  tokenSeries: MetricPoint[];
}
