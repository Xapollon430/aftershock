import { useOutletContext } from "react-router-dom";
import type { LiveTerminalState } from "../data/liveData";
import RelativeTimeLabel from "../components/RelativeTimeLabel";

const geographyNodes = ["New York", "Phoenix", "Chicago", "Dallas", "Atlanta"];

export default function GlobalSignalPage() {
  const liveState = useOutletContext<LiveTerminalState>();
  const leadingEvent = liveState.criticalEvents[0];

  return (
    <section className="terminal-workspace global-signal-page" aria-labelledby="global-signal-title">
      <header className="workspace-hero">
        <div className="workspace-hero-copy">
          <p className="eyebrow">Global Signal</p>
          <h1 id="global-signal-title">Global Signal</h1>
          <p className="workspace-summary">
            Live sector momentum, anomaly pressure, and event escalation across the active watch
            set.
          </p>
        </div>
        <div className="workspace-hero-meta">
          <div>
            <span className="workspace-meta-label">Signal density</span>
            <strong>{liveState.metrics.activeSignals}</strong>
          </div>
          <div>
            <span className="workspace-meta-label">Latency</span>
            <strong>{liveState.metrics.latencyMs}ms</strong>
          </div>
        </div>
      </header>

      <section className="metric-strip" aria-label="Signal metrics">
        <article className="metric-panel">
          <span className="workspace-meta-label">Active Signals</span>
          <strong>{liveState.metrics.activeSignals}</strong>
          <p>Monitored complaint clusters and event bursts now active across the network.</p>
        </article>
        <article className="metric-panel">
          <span className="workspace-meta-label">Alert Rate</span>
          <strong>{liveState.metrics.alertRate}%</strong>
          <p>Escalations breaching watch thresholds in the current event cycle.</p>
        </article>
        <article className="metric-panel">
          <span className="workspace-meta-label">Severity Index</span>
          <strong>{liveState.metrics.severityIndex}</strong>
          <p>Composite risk weighting across live sectors, filings, and critical narratives.</p>
        </article>
      </section>

      <div className="workspace-columns">
        <section className="workspace-panel workspace-panel-wide" aria-labelledby="sector-momentum-title">
          <div className="panel-heading">
            <h2 id="sector-momentum-title">Sector Momentum</h2>
            <p>Current rotation of active risk across the tracked investment sectors.</p>
          </div>
          <div className="momentum-grid">
            {liveState.sectors.map((sector) => (
              <article key={sector.id} className="signal-card">
                <div className="signal-card-header">
                  <span className="workspace-meta-label">{sector.trend}</span>
                  <RelativeTimeLabel value={sector.observedAt} className="signal-time" />
                </div>
                <h3>{sector.name}</h3>
                <div className="signal-card-stats">
                  <span>{sector.signalScore} signal score</span>
                  <span>{sector.activeIncidents} active incidents</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <aside className="workspace-panel workspace-panel-stack">
          <section aria-labelledby="current-anomaly-title">
            <div className="panel-heading">
              <h2 id="current-anomaly-title">Current Anomaly</h2>
              <p>Highest-integrity event presently driving system attention.</p>
            </div>
            <article className="signal-card signal-card-emphasis">
              <span className="workspace-meta-label">{leadingEvent.severity}</span>
              <h3>{leadingEvent.title}</h3>
              <p>{leadingEvent.source}</p>
              <RelativeTimeLabel value={leadingEvent.observedAt} className="signal-time" />
            </article>
          </section>

          <section aria-labelledby="geography-spread-title">
            <div className="panel-heading">
              <h2 id="geography-spread-title">Geographic Spread</h2>
              <p>Jurisdictional nodes receiving the highest concentration of fresh narratives.</p>
            </div>
            <ul className="signal-list-rows">
              {geographyNodes.map((node, index) => (
                <li key={node}>
                  <span>{node}</span>
                  <span>{index + 3} hot nodes</span>
                </li>
              ))}
            </ul>
          </section>
        </aside>
      </div>

      <div className="workspace-columns">
        <section className="workspace-panel workspace-panel-wide" aria-labelledby="active-incidents-title">
          <div className="panel-heading">
            <h2 id="active-incidents-title">Active Incidents</h2>
            <p>Fresh narratives now crossing the internal escalation threshold.</p>
          </div>
          <div className="incident-list">
            {liveState.narratives.slice(0, 3).map((narrative) => (
              <article key={narrative.id} className="incident-row">
                <div>
                  <span className="workspace-meta-label">{narrative.sector}</span>
                  <h3>{narrative.title}</h3>
                </div>
                <p>{narrative.summary}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="workspace-panel" aria-labelledby="event-chronology-title">
          <div className="panel-heading">
            <h2 id="event-chronology-title">Event Chronology</h2>
            <p>Recent system-level triggers observed by the terminal.</p>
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
      </div>
    </section>
  );
}
