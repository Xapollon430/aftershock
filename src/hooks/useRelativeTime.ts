import { useEffect, useState } from "react";

function formatRelativeTime(value: string | number | Date, now = Date.now()) {
  const target = new Date(value).getTime();
  const deltaMinutes = Math.max(0, Math.round((now - target) / 60000));

  if (deltaMinutes < 1) {
    return "just now";
  }

  if (deltaMinutes < 60) {
    return `${deltaMinutes}m ago`;
  }

  const deltaHours = Math.round(deltaMinutes / 60);

  if (deltaHours < 24) {
    return `${deltaHours}h ago`;
  }

  const deltaDays = Math.round(deltaHours / 24);
  return `${deltaDays}d ago`;
}

export function useRelativeTime(value: string | number | Date) {
  const [label, setLabel] = useState(() => formatRelativeTime(value));

  useEffect(() => {
    const update = () => {
      setLabel(formatRelativeTime(value));
    };

    update();
    const timer = window.setInterval(update, 60000);

    return () => window.clearInterval(timer);
  }, [value]);

  return label;
}

export { formatRelativeTime };
