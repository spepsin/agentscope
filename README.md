# 🔬 AgentScope — AI Agent Observability Platform

> **Datadog for AI agents.** Trace, inspect, debug, and monitor every decision your AI agents make — in real time.

AgentScope gives AI engineers full visibility into agent executions: every LLM call, tool invocation, decision node, token consumed, and anomaly detected. Stop guessing. Start observing.

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| 📊 **Dashboard** | Live KPI cards, 24h sparkline charts, agent health grid |
| 📋 **Trace Explorer** | Filterable table of all agent runs with status badges |
| 🔬 **Execution Timeline** | Step-by-step agent trace with expandable LLM/tool cards |
| 🧠 **LLM Inspector** | Full prompt/response viewer, token breakdown, latency waterfall |
| 🚨 **Anomaly Alerts** | Detected issues (loops, quota errors, token spikes) with AI-suggested fixes |
| ⚙️ **Settings** | Configure alert thresholds, budgets, API keys, and access control |

---

## 🖥️ Screenshots

### Dashboard
> Real-time KPIs, area charts, and agent health bars

### Trace Timeline
> Step-by-step execution with expandable prompt/response cards

### LLM Inspector
> Token donut chart + latency waterfall for every LLM call

### Alerts
> Severity-ranked anomalies with one-click detail and suggested fixes

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** ≥ 18.x ([download](https://nodejs.org))
- **npm** ≥ 9.x (comes with Node)

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/agentscope.git
cd agentscope
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📁 Project Structure

```
src/
├── app/
│   ├── page.tsx              # Dashboard
│   ├── layout.tsx            # Root layout (Sidebar + TopBar)
│   ├── globals.css           # Design system (CSS variables, animations)
│   ├── traces/
│   │   ├── page.tsx          # Traces list with search & filters
│   │   └── [id]/page.tsx     # Trace detail with execution timeline
│   ├── inspector/page.tsx    # LLM call inspector
│   ├── alerts/page.tsx       # Anomaly & alerts panel
│   └── settings/page.tsx     # Settings
├── components/
│   ├── Sidebar.tsx           # Navigation sidebar
│   ├── TopBar.tsx            # Top header with live clock
│   └── StatusBadge.tsx       # Reusable status badge component
└── lib/
    ├── types.ts              # TypeScript interfaces (Agent, Trace, LLMCall, Alert…)
    └── mockData.ts           # Realistic mock data (5 agents, 5 traces, 6 alerts)
```

---

## 🛠️ Built With

- **[Next.js 15](https://nextjs.org/)** — App Router, Server Components
- **[TypeScript](https://www.typescriptlang.org/)** — Full type safety
- **[Recharts](https://recharts.org/)** — Area, Pie & Bar charts
- **[Lucide React](https://lucide.dev/)** — Icon library
- **[Framer Motion](https://www.framer.com/motion/)** — Animations
- **[Google Fonts](https://fonts.google.com/)** — Inter + JetBrains Mono

---

## 🧑‍💻 Navigating the App

### Dashboard `/`
The home view shows a live health overview:
- **KPI cards** show active agents, traces in the last 24h, error rate, average latency, token usage, and cost
- **Area charts** visualize error rate, latency, and token trends over 24 hours
- **Agent health grid** shows a health bar + status badge for each agent
- **Recent traces** lists the 5 most recent agent runs with click-through to detail

### Traces `/traces`
- Use the **search bar** to find traces by agent name, trace ID, or goal
- Use the **status filter pills** (All / Success / Error / Running / Anomaly) to narrow results
- **Click any row** to open the full execution timeline for that trace

### Trace Detail `/traces/:id`
- See the complete **step-by-step timeline** of the agent's execution
- **Click any step** to expand it and see:
  - 💭 Agent thought / reasoning
  - Prompt + model response (with copy button)
  - Tool input/output JSON
  - Token counts, latency, TTFT
- Error steps are highlighted in **red** with the full error message

### LLM Inspector `/inspector`
- **Left sidebar** lists all LLM calls across all traces — click to select one
- **Right panel** shows side-by-side prompt and response with syntax-highlighted code blocks
- **Token Breakdown donut** shows prompt vs. completion vs. cached token split
- **Latency Waterfall** shows time-to-first-token vs. generation time

### Alerts `/alerts`
- **Filter** by severity (Critical / Warning / Info) or status (Active / Acknowledged / Resolved)
- **Click any alert** to open the detail modal showing:
  - Full description of the anomaly
  - 💡 AI-suggested fix
  - Which agent and trace triggered it

---

## 🔌 Connecting Real Data (Coming Soon)

The app currently uses rich mock data in `src/lib/mockData.ts`. To connect real agent telemetry:

1. Replace the mock data exports with API calls to your telemetry backend
2. Add a `/api` route to proxy requests to your agent infrastructure
3. Use WebSockets or SSE for live streaming trace updates

Supported integration points:
- **LangChain / LangGraph** callbacks → map to `TraceStep`
- **OpenAI / Anthropic API** response logs → map to `LLMCall`
- **Any tool executor** → map to `ToolCall`

---

## 📝 License

MIT — free to use, modify, and distribute.

---

## 🙌 Contributing

Pull requests are welcome! To contribute:

1. Fork the repo
2. Create a feature branch: `git checkout -b feature/my-feature`
3. Commit your changes: `git commit -m 'Add my feature'`
4. Push to branch: `git push origin feature/my-feature`
5. Open a Pull Request

---

*Built with ❤️ to make AI agents more observable, debuggable, and trustworthy.*
