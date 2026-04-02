import { act, render, screen } from "@testing-library/react";
import { MemoryRouter, useLocation } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";
import App from "./App";
import { useLiveTerminal } from "./hooks/useLiveTerminal";

function PathProbe() {
  const location = useLocation();

  return <span>{location.pathname}</span>;
}

function LiveTerminalProbe() {
  const liveState = useLiveTerminal();

  return (
    <span data-testid="heartbeat">
      {liveState.heartbeat}
    </span>
  );
}

describe("app routes", () => {
  it("renders the landing page on the root route", () => {
    render(
      <MemoryRouter initialEntries={["/"]}>
        <App />
      </MemoryRouter>
    );

    expect(
      screen.getByRole("heading", {
        name: /bloomberg reports the earthquake\./i
      })
    ).toBeInTheDocument();

    expect(
      screen.getByText(/aftershock detects the tremors\./i)
    ).toBeInTheDocument();

    expect(
      screen.getByText(/turns complaints, filings, and service narratives into an early-warning surface/i)
    ).toBeInTheDocument();

    expect(
      screen.getByRole("heading", {
        name: /the signal hidden inside public complaints\./i
      })
    ).toBeInTheDocument();

    expect(
      screen.getByRole("heading", {
        name: /priority sectors/i
      })
    ).toBeInTheDocument();

    expect(
      screen.getByRole("heading", {
        name: /the 12-month advantage/i
      })
    ).toBeInTheDocument();

    expect(
      screen.getByRole("heading", {
        name: /secure terminal access\./i
      })
    ).toBeInTheDocument();

    expect(screen.getAllByRole("link", { name: /request access/i }).length).toBeGreaterThan(0);
    expect(screen.getAllByRole("link", { name: /initialize terminal/i }).length).toBeGreaterThan(0);
  });

  it("renders the platform shell on the app route", () => {
    render(
      <MemoryRouter initialEntries={["/app"]}>
        <PathProbe />
        <App />
      </MemoryRouter>
    );

    expect(screen.getByText("/app/global-signal")).toBeInTheDocument();

    expect(
      screen.getByRole("heading", {
        name: /global signal/i
      })
    ).toBeInTheDocument();

    expect(screen.getByRole("navigation", { name: /workspace navigation/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /global signal/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /data room/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /alerts/i })).toBeInTheDocument();
    expect(screen.getByText(/live feed: active/i)).toBeInTheDocument();
  });

  it("renders the global signal route", () => {
    render(
      <MemoryRouter initialEntries={["/app/global-signal"]}>
        <App />
      </MemoryRouter>
    );

    expect(
      screen.getByRole("heading", {
        name: /global signal/i
      })
    ).toBeInTheDocument();

    expect(screen.getByRole("heading", { name: /sector momentum/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /active incidents/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /event chronology/i })).toBeInTheDocument();
  });

  it("renders the data room route", () => {
    render(
      <MemoryRouter initialEntries={["/app/data-room"]}>
        <App />
      </MemoryRouter>
    );

    expect(
      screen.getByRole("heading", {
        name: /signal explorer/i
      })
    ).toBeInTheDocument();

    expect(screen.getByText(/displaying 1,242 raw narratives/i)).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /cfpb-id: #892-229/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /pacer-entry: 44-civ-902/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /ftc-signal: #xj-1029/i })).toBeInTheDocument();
    expect(
      screen.getByText(
        /continued attempts to verify the original creditor were met with automated responses/i
      )
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        /the defendant failed to maintain adequate safety standards at the lithium extraction site/i
      )
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        /systematic extraction of biometric metadata without explicit opt-in protocols/i
      )
    ).toBeInTheDocument();
    expect(screen.getByText(/aggregated sentiment/i)).toBeInTheDocument();
    expect(screen.getByText(/top mentioned entities/i)).toBeInTheDocument();
    expect(screen.getByText(/signal correlation/i)).toBeInTheDocument();
    expect(
      screen.getByText(/current volume of 'credit denial' narratives is 14% higher than the 30-day moving average/i)
    ).toBeInTheDocument();
    expect(
      screen.getByText(/historical correlation suggests institutional volatility within 12 business days/i)
    ).toBeInTheDocument();
    expect(screen.getByText(/critical signal detected/i)).toBeInTheDocument();
    expect(screen.getByRole("combobox", { name: /source agency/i })).toBeInTheDocument();
    expect(screen.getByRole("combobox", { name: /temporal window/i })).toBeInTheDocument();
    expect(screen.getByRole("combobox", { name: /target industry/i })).toBeInTheDocument();
    expect(screen.getByRole("combobox", { name: /severity filter/i })).toBeInTheDocument();
    expect(screen.getAllByRole("button", { name: /view full pacer filing/i })).toHaveLength(3);
  });

  it("renders the alerts route", () => {
    render(
      <MemoryRouter initialEntries={["/app/alerts"]}>
        <App />
      </MemoryRouter>
    );

    expect(
      screen.getByRole("heading", {
        name: /alerts & thresholds/i
      })
    ).toBeInTheDocument();

    expect(screen.getByText(/active watchlists/i)).toBeInTheDocument();
    expect(screen.getByText(/notification ecosystem/i)).toBeInTheDocument();
    expect(screen.getByText(/system health/i)).toBeInTheDocument();
    expect(screen.getByRole("slider", { name: /severity threshold/i })).toBeInTheDocument();
    expect(screen.getByRole("slider", { name: /growth rate trigger/i })).toBeInTheDocument();
  });
});

describe("live terminal hook", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it("advances on the refresh interval", () => {
    vi.useFakeTimers();

    render(<LiveTerminalProbe />);

    expect(screen.getByTestId("heartbeat")).toHaveTextContent("0");

    act(() => {
      vi.advanceTimersByTime(5000);
    });

    expect(screen.getByTestId("heartbeat")).toHaveTextContent("1");
  });
});
