export type TerminalTrend = "rising" | "steady" | "cooling";

export type SectorPulse = {
  id: string;
  name: string;
  signalScore: number;
  activeIncidents: number;
  trend: TerminalTrend;
  observedAt: string;
};

export type NarrativeItem = {
  id: string;
  sector: string;
  title: string;
  summary: string;
  severity: number;
  observedAt: string;
};

export type AlertItem = {
  id: string;
  label: string;
  channel: string;
  status: "armed" | "triggered" | "suppressed";
  observedAt: string;
};

export type CriticalEvent = {
  id: string;
  title: string;
  source: string;
  severity: "high" | "elevated" | "critical";
  observedAt: string;
};

export type LiveTerminalMetrics = {
  activeSignals: number;
  alertRate: number;
  severityIndex: number;
  latencyMs: number;
};

export type LiveTerminalState = {
  heartbeat: number;
  metrics: LiveTerminalMetrics;
  sectors: SectorPulse[];
  narratives: NarrativeItem[];
  alerts: AlertItem[];
  criticalEvents: CriticalEvent[];
};

const seedTime = new Date("2026-04-01T10:00:00.000Z").toISOString();

const sectorSeeds: SectorPulse[] = [
  {
    id: "sector-healthcare",
    name: "Healthcare",
    signalScore: 87,
    activeIncidents: 12,
    trend: "rising",
    observedAt: seedTime
  },
  {
    id: "sector-automotive",
    name: "Automotive",
    signalScore: 74,
    activeIncidents: 9,
    trend: "steady",
    observedAt: seedTime
  },
  {
    id: "sector-real-estate",
    name: "Real Estate",
    signalScore: 68,
    activeIncidents: 7,
    trend: "cooling",
    observedAt: seedTime
  },
  {
    id: "sector-home-services",
    name: "Home Services",
    signalScore: 81,
    activeIncidents: 10,
    trend: "rising",
    observedAt: seedTime
  }
];

const narrativeSeeds: NarrativeItem[] = [
  {
    id: "narrative-001",
    sector: "Healthcare",
    title: "Staffing gaps are compounding in regional systems",
    summary:
      "Patient complaints cluster around triage delays, billing uncertainty, and repeated handoff failures.",
    severity: 91,
    observedAt: seedTime
  },
  {
    id: "narrative-002",
    sector: "Automotive",
    title: "Warranty friction is moving upstream",
    summary:
      "Service forums and complaint logs now show accelerated escalation before formal recall language appears.",
    severity: 78,
    observedAt: seedTime
  },
  {
    id: "narrative-003",
    sector: "Real Estate",
    title: "Maintenance backlog is visible in tenant filings",
    summary:
      "Escalations reference mold, slow response cycles, and persistent unresolved lease obligations.",
    severity: 69,
    observedAt: seedTime
  },
  {
    id: "narrative-004",
    sector: "Home Services",
    title: "Service quality is breaking after roll-ups",
    summary:
      "Consolidated operators are seeing complaint density rise as scheduling and dispatch systems thin out.",
    severity: 83,
    observedAt: seedTime
  }
];

const alertSeeds: AlertItem[] = [
  {
    id: "alert-001",
    label: "Healthcare severity threshold",
    channel: "Terminal",
    status: "triggered",
    observedAt: seedTime
  },
  {
    id: "alert-002",
    label: "Automotive anomaly escalation",
    channel: "Email",
    status: "armed",
    observedAt: seedTime
  },
  {
    id: "alert-003",
    label: "Real estate density surge",
    channel: "Webhook",
    status: "suppressed",
    observedAt: seedTime
  }
];

const criticalEventSeeds: CriticalEvent[] = [
  {
    id: "critical-001",
    title: "Market liquidity alert",
    source: "Cross-sector complaint acceleration",
    severity: "critical",
    observedAt: seedTime
  },
  {
    id: "critical-002",
    title: "Compliance spike detected",
    source: "Healthcare and home services overlap",
    severity: "high",
    observedAt: seedTime
  },
  {
    id: "critical-003",
    title: "Entity pressure rising",
    source: "Automotive warranty cluster",
    severity: "elevated",
    observedAt: seedTime
  }
];

const initialMetrics: LiveTerminalMetrics = {
  activeSignals: 284,
  alertRate: 42,
  severityIndex: 67,
  latencyMs: 18
};

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function rotate<T>(items: T[], offset: number) {
  if (items.length === 0 || !Number.isFinite(offset)) {
    return items;
  }

  const normalized = offset % items.length;

  return [...items.slice(normalized), ...items.slice(0, normalized)];
}

function swing(step: number, positive: number, negative: number) {
  return step % 2 === 0 ? positive : -negative;
}

function cloneTimestamps<T extends { observedAt: string }>(items: T[]) {
  return items.map((item) => ({ ...item }));
}

function advanceCollection<T>(
  items: T[],
  offset: number,
  mapper: (item: T, index: number) => T
) {
  if (items.length === 0) {
    return items;
  }

  return rotate(items, offset).map(mapper);
}

export function createLiveTerminalState(): LiveTerminalState {
  return {
    heartbeat: 0,
    metrics: { ...initialMetrics },
    sectors: cloneTimestamps(sectorSeeds),
    narratives: cloneTimestamps(narrativeSeeds),
    alerts: cloneTimestamps(alertSeeds),
    criticalEvents: cloneTimestamps(criticalEventSeeds)
  };
}

export function advanceLiveTerminalState(
  state: LiveTerminalState,
  tick = state.heartbeat + 1
): LiveTerminalState {
  const cycle = Math.max(1, tick);
  const narrativeOffset = state.narratives.length > 0 ? cycle % state.narratives.length : 0;
  const alertOffset = state.alerts.length > 0 ? cycle % state.alerts.length : 0;
  const criticalOffset =
    state.criticalEvents.length > 0 ? cycle % state.criticalEvents.length : 0;

  return {
    heartbeat: state.heartbeat + 1,
    metrics: {
      activeSignals: clamp(
        state.metrics.activeSignals + swing(cycle, 9, 7),
        0,
        999
      ),
      alertRate: clamp(state.metrics.alertRate + swing(cycle + 1, 3, 2), 0, 100),
      severityIndex: clamp(state.metrics.severityIndex + swing(cycle + 2, 4, 3), 0, 100),
      latencyMs: clamp(state.metrics.latencyMs + swing(cycle + 3, 2, 1), 12, 120)
    },
    sectors: state.sectors.map((sector, index) => ({
      ...sector,
      signalScore: clamp(sector.signalScore + swing(cycle + index, 4, 3), 0, 100),
      activeIncidents: clamp(sector.activeIncidents + swing(cycle + index + 1, 2, 1), 0, 99),
      trend: (["rising", "steady", "cooling"] as const)[(cycle + index) % 3]
    })),
    narratives: advanceCollection(state.narratives, narrativeOffset, (narrative, index) => ({
      ...narrative,
      severity: clamp(narrative.severity + swing(cycle + index, 2, 1), 0, 100)
    })),
    alerts: advanceCollection(state.alerts, alertOffset, (alert, index) => ({
      ...alert,
      status: (["armed", "triggered", "suppressed"] as const)[(cycle + index) % 3]
    })),
    criticalEvents: advanceCollection(state.criticalEvents, criticalOffset, (event, index) => ({
      ...event,
      severity: (["critical", "high", "elevated"] as const)[(cycle + index) % 3]
    }))
  };
}

export const liveDataSeed = createLiveTerminalState();
