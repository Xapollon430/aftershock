import { NavLink, Link } from "react-router-dom";

const navItems = [
  { to: "/app/global-signal", label: "Global Signal" },
  { to: "/app/data-room", label: "Data Room" },
  { to: "/app/alerts", label: "Alerts" }
];

export default function TerminalSidebar() {
  return (
    <aside className="terminal-sidebar" aria-label="Terminal sidebar">
      <div>
        <p className="eyebrow">Aftershock</p>
        <h2 className="sidebar-title">Terminal</h2>
        <p className="sidebar-copy">
          Live intelligence surface for sector risk, narrative flow, and alert escalation.
        </p>
      </div>

      <nav className="terminal-nav" aria-label="Workspace navigation">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) => (isActive ? "terminal-nav-link active" : "terminal-nav-link")}
          >
            {item.label}
          </NavLink>
        ))}
      </nav>

      <Link className="terminal-home-link" to="/">
        Back To Landing Page
      </Link>
    </aside>
  );
}
