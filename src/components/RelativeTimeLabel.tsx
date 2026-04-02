import { useRelativeTime } from "../hooks/useRelativeTime";

type RelativeTimeLabelProps = {
  value: string;
  className?: string;
};

export default function RelativeTimeLabel({ value, className }: RelativeTimeLabelProps) {
  const label = useRelativeTime(value);

  return <span className={className}>{label}</span>;
}
