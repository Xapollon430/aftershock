import { useEffect, useState } from "react";
import {
  advanceLiveTerminalState,
  createLiveTerminalState,
  type LiveTerminalState
} from "../data/liveData";

export function useLiveTerminal() {
  const [state, setState] = useState<LiveTerminalState>(() => createLiveTerminalState());

  useEffect(() => {
    const timer = window.setInterval(() => {
      setState((current) => advanceLiveTerminalState(current));
    }, 5000);

    return () => window.clearInterval(timer);
  }, []);

  return state;
}
