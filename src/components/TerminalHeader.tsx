type TerminalHeaderProps = {
  workspaceLabel: string;
};

export default function TerminalHeader({ workspaceLabel }: TerminalHeaderProps) {
  return (
    <header className="terminal-header">
      <div className="terminal-header-search">
        <label className="sr-only" htmlFor="terminal-search">
          Search signal database
        </label>
        <input
          id="terminal-search"
          name="terminal-search"
          type="search"
          placeholder="QUERY SIGNAL DATABASE..."
          aria-label="Search signal database"
        />
      </div>

      <div className="terminal-header-meta">
        <span>{workspaceLabel}</span>
        <span className="terminal-feed-state">
          <span className="terminal-feed-dot" aria-hidden="true" />
          Live Feed: Active
        </span>
      </div>
    </header>
  );
}
