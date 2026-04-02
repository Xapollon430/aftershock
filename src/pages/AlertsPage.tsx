import { useOutletContext } from "react-router-dom";
import type { LiveTerminalState } from "../data/liveData";
import RelativeTimeLabel from "../components/RelativeTimeLabel";

const notificationChannels = ["Terminal", "SMS Secure", "Encrypted Mail", "API Hook"];

export default function AlertsPage() {
  const liveState = useOutletContext<LiveTerminalState>();

  return (
    <section className="terminal-workspace alerts-page" aria-labelledby="alerts-title">
      <header className="workspace-hero">
        <div className="workspace-hero-copy">
          <p className="eyebrow">Alerts</p>
          <h1 id="alerts-title">Alerts &amp; Thresholds</h1>
          <p className="workspace-summary">
            Configure high-integrity triggers for sovereign intelligence and route critical events
            through the terminal ecosystem.
          </p>
        </div>
        <div className="workspace-hero-actions">
          <button type="button">Discard</button>
          <button type="button">Deploy Intel</button>
        </div>
      </header>

      <div className="workspace-columns">
        <aside className="workspace-panel workspace-panel-stack">
          <section aria-labelledby="active-watchlists-title">
            <div className="panel-heading panel-heading-inline">
              <div>
                <h2 id="active-watchlists-title">Active Watchlists</h2>
                <p>Current entities and sectors mapped into automated escalation rules.</p>
              </div>
              <button type="button">Add New</button>
            </div>
            <ul className="signal-list-rows">
              {liveState.alerts.map((alert) => (
                <li key={alert.id}>
                  <span>{alert.label}</span>
                  <span>{alert.status}</span>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="system-health-title">
            <div className="panel-heading">
              <h2 id="system-health-title">System Health</h2>
              <p>Telemetry and sync state for active monitoring nodes.</p>
            </div>
            <ul className="signal-list-rows">
              <li>
                <span>Uptime</span>
                <span>99.998%</span>
              </li>
              <li>
                <span>Latency</span>
                <span>{liveState.metrics.latencyMs}ms</span>
              </li>
              <li>
                <span>Nodes</span>
                <span>Synchronized</span>
              </li>
            </ul>
          </section>
        </aside>

        <section className="workspace-panel workspace-panel-wide" aria-labelledby="thresholds-title">
          <div className="panel-heading">
            <h2 id="thresholds-title">Threshold Workspace</h2>
            <p>Severity logic, routing behavior, and recent executions for the selected watch set.</p>
          </div>

          <div className="threshold-grid">
            <label className="signal-card" htmlFor="severity-threshold">
              <span className="workspace-meta-label">Severity Threshold</span>
              <strong>LVL 4.5 / 5.0</strong>
              <input
                id="severity-threshold"
                aria-label="Severity Threshold"
                type="range"
                min="1"
                max="5"
                step="0.1"
                defaultValue="4.5"
              />
              <p>Dispatch high-priority payloads once narratives cross the upper risk band.</p>
            </label>
            <label className="signal-card" htmlFor="growth-rate-trigger">
              <span className="workspace-meta-label">Growth Rate Trigger</span>
              <strong>&gt; 50% in 30 days</strong>
              <input
                id="growth-rate-trigger"
                aria-label="Growth Rate Trigger"
                type="range"
                min="5"
                max="200"
                step="5"
                defaultValue="50"
              />
              <p>Escalate when complaint growth breaks beyond the rolling baseline.</p>
            </label>
          </div>

          <section aria-labelledby="notification-ecosystem-title">
            <div className="panel-heading">
              <h2 id="notification-ecosystem-title">Notification Ecosystem</h2>
              <p>Routing channels currently armed for triggered events.</p>
            </div>
            <div className="channel-grid">
              {notificationChannels.map((channel) => (
                <article key={channel} className="signal-card">
                  <span className="workspace-meta-label">Channel</span>
                  <strong>{channel}</strong>
                </article>
              ))}
            </div>
          </section>

          <section aria-labelledby="recent-executions-title">
            <div className="panel-heading">
              <h2 id="recent-executions-title">Recent Executions</h2>
              <p>Triggered events now flowing through the active alert system.</p>
            </div>
            <ul className="signal-tape">
              {liveState.criticalEvents.map((event) => (
                <li key={event.id}>
                  <div>
                    <strong>{event.title}</strong>
                    <span>{event.source}</span>
                  </div>
                  <RelativeTimeLabel value={event.observedAt} className="signal-time" />
                </li>
              ))}
            </ul>
          </section>
        </section>
      </div>
    </section>
  );
}
