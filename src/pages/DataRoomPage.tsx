import { useEffect } from "react";

const filterGroups = [
  {
    label: "Source Agency",
    value: "ALL REPOSITORIES",
    options: ["ALL REPOSITORIES", "CFPB NARRATIVES", "FTC SENTINEL", "PACER RECENT FILINGS"]
  },
  {
    label: "Temporal Window",
    value: "LAST 24 HOURS",
    options: ["LAST 24 HOURS", "LAST 7 DAYS", "Q3 FISCAL", "CUSTOM ARCHIVE"]
  },
  {
    label: "Target Industry",
    value: "FINANCIAL SERVICES",
    options: ["FINANCIAL SERVICES", "PHARMACEUTICALS", "LOGISTICS & SUPPLY", "TECH MONOPOLIES"]
  },
  {
    label: "Severity Filter",
    value: "ALL SEVERITIES",
    options: ["ALL SEVERITIES", "HIGH RISK (SIG-9)", "MEDIUM EXPOSURE", "NOISE SUPPRESSION"]
  }
];

const narrativeCards = [
  {
    title: "CFPB-ID: #892-229",
    subtitle: "Financial Sector • Consumer Credit Report",
    badge: "High Severity",
    excerpt:
      "...continued attempts to verify the original creditor were met with automated responses that did not address the fundamental discrepancy in the reporting date. This has resulted in a cascading failure of my credit viability during a critical refinancing window...",
    classification: "Regulatory Evasion",
    sentiment: "-0.82 (High Distress)",
    accentColor: "#8F0193",
    badgeTone: "data-room-badge-critical",
    sentimentTone: "data-room-sentiment-critical"
  },
  {
    title: "PACER-ENTRY: 44-CIV-902",
    subtitle: "Industrial Sector • Supply Chain Negligence",
    badge: "Routine Audit",
    excerpt:
      "The defendant failed to maintain adequate safety standards at the lithium extraction site, leading to a temporary cessation of output. The plaintiff alleges contractual breach regarding delivery timelines for Q3 fiscal obligations...",
    classification: "Operational Failure",
    sentiment: "-0.14 (Neutral)",
    accentColor: "#3b4b37",
    badgeTone: "data-room-badge-neutral",
    sentimentTone: "data-room-sentiment-neutral"
  },
  {
    title: "FTC-SIGNAL: #XJ-1029",
    subtitle: "Tech Sector • Privacy Infringement",
    badge: "Anomaly Detected",
    excerpt:
      "Systematic extraction of biometric metadata without explicit opt-in protocols was observed during the recent patch cycle. This represents a direct deviation from the previous compliance posture of the target firm...",
    classification: "Privacy Breach",
    sentiment: "-0.65 (Negative)",
    accentColor: "#00FF41",
    badgeTone: "data-room-badge-anomaly",
    sentimentTone: "data-room-sentiment-critical"
  }
];

const sentimentTopics = [
  { label: "Data Privacy", value: 75, toneClass: "data-room-topic-fill-primary" },
  { label: "Lending Ethics", value: 42, toneClass: "data-room-topic-fill-secondary" },
  { label: "Infrastructure", value: 18, toneClass: "data-room-topic-fill-neutral" }
];

const topEntities = [
  { name: "JP Morgan Chase & Co.", hits: "822 hits", toneClass: "data-room-entity-hits-critical" },
  { name: "Wells Fargo Corp.", hits: "641 hits", toneClass: "data-room-entity-hits-critical" },
  { name: "Equifax Inc.", hits: "319 hits", toneClass: "data-room-entity-hits-secondary" },
  { name: "Goldman Sachs Group", hits: "104 hits", toneClass: "data-room-entity-hits-critical" }
];

function toControlId(label: string) {
  return label.toLowerCase().split(" ").join("-");
}

export default function DataRoomPage() {
  useEffect(() => {
    document.body.classList.add("data-room-route");

    return () => {
      document.body.classList.remove("data-room-route");
    };
  }, []);

  return (
    <section className="terminal-workspace data-room-page" aria-labelledby="data-room-title">
      <header className="workspace-hero data-room-hero">
        <div className="workspace-hero-copy">
          <p className="eyebrow">Data Room</p>
          <h1 id="data-room-title">Signal Explorer</h1>
          <p className="workspace-summary data-room-summary">
            Real-time narrative extraction from federal repositories. Tracking consumer volatility
            and institutional risk signals across 4,200 jurisdictional endpoints.
          </p>
        </div>
        <div className="workspace-hero-meta data-room-hero-meta">
          <div>
            <span className="workspace-meta-label">Index Depth</span>
            <strong>14.2M</strong>
          </div>
          <div>
            <span className="workspace-meta-label">Last Update</span>
            <strong>02m ago</strong>
          </div>
        </div>
      </header>

      <section className="filter-bar data-room-filters" aria-label="Data room filters">
        {filterGroups.map((group) => (
          <label key={group.label} className="filter-pill data-room-filter" htmlFor={toControlId(group.label)}>
            <span className="workspace-meta-label">{group.label}</span>
            <select id={toControlId(group.label)} defaultValue={group.value}>
              {group.options.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </label>
        ))}
      </section>

      <div className="workspace-columns data-room-layout">
        <section className="workspace-panel workspace-panel-wide data-room-feed" aria-label="Narrative feed">
          <div className="panel-heading panel-heading-inline data-room-feed-header">
            <div>
              <p className="data-room-count">Displaying 1,242 raw narratives</p>
            </div>
            <div className="panel-actions">
              <button type="button">Export CSV</button>
              <button type="button">Save Search</button>
            </div>
          </div>

          <div className="data-room-cards">
            {narrativeCards.map((card) => (
              <article key={card.title} className="data-room-card" style={{ borderLeftColor: card.accentColor }}>
                <div className="data-room-card-top">
                  <div className="data-room-card-identity">
                    <div className="data-room-card-icon" aria-hidden="true" />
                    <div>
                      <h3>{card.title}</h3>
                      <p>{card.subtitle}</p>
                    </div>
                  </div>
                  <span className={`data-room-badge ${card.badgeTone}`}>{card.badge}</span>
                </div>

                <div className="data-room-excerpt mono-data">{card.excerpt}</div>

                <div className="data-room-card-footer">
                  <div className="data-room-chip">
                    <span className="workspace-meta-label">Classification:</span>
                    <span>{card.classification}</span>
                  </div>
                  <div className="data-room-chip">
                    <span className="workspace-meta-label">Sentiment:</span>
                    <span className={card.sentimentTone}>{card.sentiment}</span>
                  </div>
                  <button type="button" className="data-room-link">
                    View Full PACER Filing
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <aside className="data-room-rail">
          <section className="workspace-panel data-room-side-panel" aria-labelledby="aggregated-sentiment-title">
            <div className="panel-heading">
              <h2 id="aggregated-sentiment-title">Aggregated Sentiment</h2>
            </div>
            <div className="data-room-sentiment">
              <div className="data-room-sentiment-header">
                <div className="data-room-sentiment-score">-0.42</div>
                <div className="data-room-sentiment-bias">Bearish Bias</div>
              </div>

              <div className="data-room-sentiment-meter">
                <span className="data-room-sentiment-fill" />
                <span className="data-room-sentiment-knob" />
              </div>

              <div className="data-room-topic-list">
                  {sentimentTopics.map((topic) => (
                  <div key={topic.label} className="data-room-topic-row">
                    <span className="workspace-meta-label data-room-topic-label">{topic.label}</span>
                    <div className="data-room-topic-value">
                      <div className="data-room-topic-bar">
                        <span className={topic.toneClass} style={{ width: `${topic.value}%` }} />
                      </div>
                      <strong>{topic.value}%</strong>
                    </div>
                  </div>
                ))}
              </div>

              <div className="data-room-correlation">
                <h3>Signal Correlation</h3>
                <div className="data-room-correlation-copy">
                  <span className="data-room-warning" aria-hidden="true">
                    ▲
                  </span>
                  <p className="mono-data">
                    Current volume of 'Credit Denial' narratives is 14% higher than the 30-day moving average.
                    Historical correlation suggests institutional volatility within 12 business days.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section className="workspace-panel data-room-side-panel" aria-labelledby="top-mentioned-entities-title">
            <div className="panel-heading">
              <h2 id="top-mentioned-entities-title">Top Mentioned Entities</h2>
            </div>
            <ul className="signal-list-rows data-room-entity-list">
              {topEntities.map((entity) => (
                <li key={entity.name}>
                  <span>{entity.name}</span>
                  <span className={`data-room-entity-hits ${entity.toneClass}`}>{entity.hits}</span>
                </li>
              ))}
            </ul>
          </section>

          <div className="data-room-visualizer" aria-label="Narrative Density">
            <div className="data-room-visualizer-wave">
              <svg viewBox="0 0 400 100" aria-hidden="true" focusable="false">
                <path d="M0 80 Q 50 20 100 80 T 200 40 T 300 90 T 400 50" fill="none" stroke="#00FF41" strokeWidth="0.5" />
                <path d="M0 60 Q 50 10 100 60 T 200 20 T 300 70 T 400 30" fill="none" stroke="#8F0193" strokeWidth="0.5" />
              </svg>
            </div>
            <div className="data-room-visualizer-labels">
              <span>Narrative Density</span>
              <span>v1.0.8-ALPHA</span>
            </div>
          </div>
        </aside>
      </div>

      <aside className="terminal-critical-dock data-room-critical-dock" aria-label="Critical signal detected">
        <div className="data-room-dock-icon">
          <span className="material-symbols-outlined" aria-hidden="true">
            bolt
          </span>
        </div>
        <div>
          <p className="eyebrow">Critical Signal Detected</p>
          <h3>Market Liquidity Alert</h3>
        </div>
      </aside>
    </section>
  );
}
