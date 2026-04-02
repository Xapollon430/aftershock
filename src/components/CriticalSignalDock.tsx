import type { CriticalEvent } from "../data/liveData";

type CriticalSignalDockProps = {
  event: CriticalEvent;
};

export default function CriticalSignalDock({ event }: CriticalSignalDockProps) {
  return (
    <aside className="terminal-critical-dock" aria-label="Critical signal">
      <p className="eyebrow">Critical Signal</p>
      <h3>{event.title}</h3>
      <p>{event.source}</p>
    </aside>
  );
}
