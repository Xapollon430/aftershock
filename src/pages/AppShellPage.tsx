import { Link } from "react-router-dom";

const summaryItems = [
  { label: "Live sectors", value: "04", note: "Healthcare, Automotive, Real Estate, Home Services" },
  { label: "Tracked signals", value: "128", note: "Static preview dataset for shell design" },
  { label: "Watch window", value: "90d", note: "30d, 90d, and yearly trend views will live here" }
];

const issueItems = [
  {
    sector: "Healthcare",
    title: "Urgent care staffing pressure",
    note: "Complaint growth clustering around wait times, billing shocks, and physician substitution."
  },
  {
    sector: "Automotive",
    title: "Charging reliability failures",
    note: "Operator complaints are accelerating before the broader category narrative settles."
  },
  {
    sector: "Real Estate",
    title: "Maintenance backlog escalation",
    note: "Tenant narratives show repeat failures around mold, delays, and ignored requests."
  }
];

export default function AppShellPage() {
  return (
    <div className="app-shell">
      <aside className="app-sidebar">
        <div>
          <p className="eyebrow">Aftershock</p>
          <h2 className="sidebar-title">Platform Preview</h2>
          <p className="sidebar-copy">
            Frontend-only workspace shell for the future monitoring and diligence product.
          </p>
        </div>

        <nav className="app-nav" aria-label="Workspace">
          <a href="#overview">Overview</a>
          <a href="#issues">Emerging Issues</a>
          <a href="#coverage">Sector Coverage</a>
          <a href="#alerts">Alert Feed</a>
        </nav>

        <Link className="button button-secondary sidebar-link" to="/">
          Back To Landing Page
        </Link>
      </aside>

      <main className="app-main">
        <header className="app-header" id="overview">
          <div>
            <p className="eyebrow">Signal workspace</p>
            <h1>Signal Workspace</h1>
          </div>
          <div className="app-header-meta">
            <span>Platform Preview</span>
            <span>Static data only</span>
            <span>Last refresh: pending backend</span>
          </div>
        </header>

        <section className="summary-band" aria-label="Summary metrics">
          {summaryItems.map((item) => (
            <article key={item.label} className="summary-block">
              <p className="signal-label">{item.label}</p>
              <strong>{item.value}</strong>
              <p>{item.note}</p>
            </article>
          ))}
        </section>

        <div className="app-content-grid">
          <section className="workspace-panel" id="issues">
            <div className="panel-header">
              <h2>Emerging Issues</h2>
              <p>What operators and investors should scan first once live ingestion is connected.</p>
            </div>
            <div className="issue-list">
              {issueItems.map((item) => (
                <article key={item.title} className="issue-row">
                  <div>
                    <p className="signal-label">{item.sector}</p>
                    <h3>{item.title}</h3>
                  </div>
                  <p>{item.note}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="workspace-panel" id="coverage">
            <div className="panel-header">
              <h2>Sector Coverage</h2>
              <p>The launch surface is organized around the four initial investment sectors.</p>
            </div>
            <div className="empty-state">
              <p>No live ingestion connected yet.</p>
              <p>Signal history will populate here.</p>
            </div>
          </section>

          <section className="workspace-panel" id="alerts">
            <div className="panel-header">
              <h2>Alert Feed</h2>
              <p>Severity threshold triggers, custom watchlists, and delivery routing will appear here.</p>
            </div>
            <div className="empty-state">
              <p>Alerts will appear once monitoring is active.</p>
            </div>
          </section>

          <section className="workspace-panel">
            <div className="panel-header">
              <h2>Selected Signal</h2>
              <p>Use this area for drill-down context once a complaint cluster is selected.</p>
            </div>
            <div className="detail-panel-copy">
              <p>
                The future detail view will show trend windows, representative narratives,
                category labels, and related companies or operators across the selected sector.
              </p>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
