import { Link } from "react-router-dom";

const sectors = [
  {
    name: "Healthcare",
    description:
      "Detecting regulatory friction and patient safety clusters within private equity-owned provider networks."
  },
  {
    name: "Automotive",
    description:
      "Real-time mapping of manufacturing defects and warranty escalation cycles ahead of recall announcements."
  },
  {
    name: "Real Estate",
    description:
      "Monitoring tenant litigation trends and occupancy risk signals in institutional multi-family portfolios."
  },
  {
    name: "Home Services",
    description:
      "Tracking the collapse of service quality in consolidated HVAC, plumbing, and solar maintenance conglomerates."
  }
];

const timeline = [
  { label: "M0", note: "Complaint origin detected" },
  { label: "M6", note: "Aftershock signal locked" },
  { label: "M12", note: "Mainstream media reporting" }
];

export default function LandingPage() {
  return (
    <div className="site-shell">
      <div className="page-grid" aria-hidden="true" />
      <header className="topbar">
        <Link to="/" className="brandmark">
          Aftershock
        </Link>
        <nav className="topnav" aria-label="Primary">
          <a href="#signal">The Dark Pool</a>
          <a href="#sectors">Ground Truth</a>
          <a href="#advantage">Executive Signal</a>
        </nav>
        <div className="topbar-actions">
          <a className="nav-link" href="#terminal-access">
            Request Access
          </a>
          <Link className="button button-primary" to="/app/global-signal">
            Initialize Terminal
          </Link>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow">Institutional Grade Intelligence</p>
            <h1>
              Bloomberg reports the earthquake.{" "}
              <span className="hero-signal-text">Aftershock detects the tremors.</span>
            </h1>
            <p className="hero-tagline">Where Smart Money Finds Problems Before They Become News.</p>
            <p className="hero-summary">
              Aftershock turns complaints, filings, and service narratives into an early-warning
              surface for institutions.
            </p>
            <div className="hero-actions">
              <Link className="button button-primary" to="/app/global-signal">
                Initialize Terminal
              </Link>
              <a className="nav-link hero-feed-state" href="#signal">
                <span className="pulse-indicator" aria-hidden="true" />
                Live Signal Feed Active
              </a>
            </div>
          </div>

          <div className="hero-signal">
            <div className="signal-kicker">
              <span>Data density: 0.982</span>
              <span>04:00 GMT</span>
            </div>
            <div className="signal-visual">
              <span className="tremor-line" />
              <span className="tremor-line tremor-line-strong" />
              <span className="tremor-line" />
              <span className="tremor-line tremor-line-faint" />
            </div>
            <div className="signal-block">
              <span className="signal-label">Live sector array</span>
              <strong>Dark market structure mapped in real time.</strong>
            </div>
          </div>
        </section>

        <section className="section statement" id="signal">
          <div className="section-intro">
            <p className="eyebrow">The Dark Pool</p>
            <h2>The signal hidden inside public complaints.</h2>
          </div>
          <div className="statement-grid">
            <p>
              Aftershock is the dark pool of consumer intelligence. Public complaint databases
              contain the operational evidence that surfaces before earnings commentary or media
              coverage can frame it.
            </p>
            <p>
              While standard sentiment analysis tracks what people say on social media, we track
              where they take legal and regulatory action. The crack appears there first, long
              before the first tremor is felt on Wall Street.
            </p>
          </div>
        </section>

        <section className="section sectors" id="sectors">
          <div className="section-intro">
            <p className="eyebrow">Target Analysis Vectors</p>
            <h2>Priority Sectors</h2>
          </div>
          <div className="sector-grid">
            {sectors.map((sector, index) => (
              <article
                key={sector.name}
                className={`sector-panel ${index % 2 === 0 ? "sector-panel-wide" : ""}`}
              >
                <p className="sector-index">0{index + 1}</p>
                <h3>{sector.name}</h3>
                <p>{sector.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section workflow" id="advantage">
          <div className="section-intro">
            <p className="eyebrow">Lead Time Before The Street</p>
            <h2>The 12-Month Advantage</h2>
          </div>
          <div className="workflow-rail">
            {timeline.map((item) => (
              <div key={item.label} className="workflow-step">
                <span className="workflow-index">{item.label}</span>
                <p>{item.note}</p>
              </div>
            ))}
          </div>
          <p className="workflow-summary">
            We tell investors where problems are exploding <strong>6 to 12 months</strong> before
            it becomes public knowledge.
          </p>
        </section>

        <section className="section final-cta" id="terminal-access">
          <p className="eyebrow">Terminal Access</p>
          <h2>Secure Terminal Access.</h2>
          <p>
            Membership is restricted to institutional partners and sovereign wealth directors.
            Provide your professional credentials for verification.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" to="/app/global-signal">
              Request Access
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
