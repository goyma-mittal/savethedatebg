import { useEffect, useState } from "react";

const TARGET = new Date("2026-07-02T10:00:00+05:30").getTime();

const calc = () => {
  const diff = Math.max(0, TARGET - Date.now());
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff / 3600000) % 24),
    minutes: Math.floor((diff / 60000) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
};

const Unit = ({ value, label }: { value: number; label: string }) => (
  <div className="flex flex-col items-center px-3 sm:px-5">
    <span className="font-display text-3xl sm:text-5xl text-primary tabular-nums leading-none">
      {String(value).padStart(2, "0")}
    </span>
    <span className="mt-2 text-[10px] sm:text-xs tracking-[0.3em] text-muted-foreground uppercase">
      {label}
    </span>
  </div>
);

export const Countdown = () => {
  const [t, setT] = useState(calc);
  useEffect(() => {
    const id = setInterval(() => setT(calc()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="flex items-center justify-center divide-x divide-[hsl(var(--divider))]/40">
      <Unit value={t.days} label="Days" />
      <Unit value={t.hours} label="Hours" />
      <Unit value={t.minutes} label="Minutes" />
      <Unit value={t.seconds} label="Seconds" />
    </div>
  );
};
