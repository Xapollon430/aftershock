import { Outlet } from "react-router-dom";
import CriticalSignalDock from "./CriticalSignalDock";
import TerminalHeader from "./TerminalHeader";
import TerminalSidebar from "./TerminalSidebar";
import type { CriticalEvent } from "../data/liveData";
import { useLiveTerminal } from "../hooks/useLiveTerminal";

const fallbackCriticalEvent: CriticalEvent = {
  id: "critical-fallback",
  title: "Monitoring standby",
  source: "Awaiting the next critical signal",
  severity: "elevated",
  observedAt: "2026-04-01T10:00:00.000Z"
};

export default function TerminalLayout() {
  const liveState = useLiveTerminal();
  const criticalEvent = liveState.criticalEvents[0] ?? fallbackCriticalEvent;

  return (
    <div className="terminal-shell">
      <TerminalSidebar />
      <div className="terminal-main-frame">
        <TerminalHeader workspaceLabel="Intelligence Workspace" />
        <main className="terminal-main">
          <Outlet context={liveState} />
        </main>
      </div>
      <CriticalSignalDock event={criticalEvent} />
    </div>
  );
}
