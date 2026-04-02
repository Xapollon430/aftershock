import type { LiveTerminalState } from "./liveData";
import { advanceLiveTerminalState, createLiveTerminalState } from "./liveData";

describe("live data engine", () => {
  it("creates seeded sectors, narratives, alerts, and critical events", () => {
    const state = createLiveTerminalState();

    expect(state.sectors).toHaveLength(4);
    expect(state.narratives.length).toBeGreaterThan(0);
    expect(state.alerts.length).toBeGreaterThan(0);
    expect(state.criticalEvents.length).toBeGreaterThan(0);
  });

  it("keeps bounded values while preserving object shape", () => {
    const state = createLiveTerminalState();
    const next = advanceLiveTerminalState(state, 5);

    expect(Object.keys(next)).toEqual(Object.keys(state));
    expect(next.sectors).toHaveLength(state.sectors.length);
    expect(next.narratives).toHaveLength(state.narratives.length);
    expect(next.alerts).toHaveLength(state.alerts.length);
    expect(next.criticalEvents).toHaveLength(state.criticalEvents.length);
    expect(next.metrics.activeSignals).toBeGreaterThanOrEqual(0);
    expect(next.metrics.activeSignals).toBeLessThanOrEqual(999);
    expect(next.metrics.alertRate).toBeGreaterThanOrEqual(0);
    expect(next.metrics.alertRate).toBeLessThanOrEqual(100);
    expect(next.metrics.severityIndex).toBeGreaterThanOrEqual(0);
    expect(next.metrics.severityIndex).toBeLessThanOrEqual(100);
  });

  it("handles empty rotating collections without breaking the updater", () => {
    const emptyState: LiveTerminalState = {
      heartbeat: 3,
      metrics: {
        activeSignals: 10,
        alertRate: 5,
        severityIndex: 8,
        latencyMs: 16
      },
      sectors: [],
      narratives: [],
      alerts: [],
      criticalEvents: []
    };

    const next = advanceLiveTerminalState(emptyState, 4);

    expect(next.sectors).toEqual([]);
    expect(next.narratives).toEqual([]);
    expect(next.alerts).toEqual([]);
    expect(next.criticalEvents).toEqual([]);
    expect(next.metrics.activeSignals).toBeGreaterThanOrEqual(0);
    expect(next.metrics.latencyMs).toBeGreaterThanOrEqual(12);
  });
});
