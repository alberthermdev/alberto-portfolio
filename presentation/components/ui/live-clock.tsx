"use client";

import { useEffect, useState } from "react";

const TIME_ZONE = "America/Mazatlan";

/** Live local time, like the Brooks header. Rendered after mount only. */
export function LiveClock({ place }: { place: string }) {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    const tick = () => setNow(new Date());
    const first = window.setTimeout(tick, 0);
    const id = window.setInterval(tick, 1000);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(id);
    };
  }, []);

  const time = now
    ? new Intl.DateTimeFormat("en-GB", {
        timeZone: TIME_ZONE,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      }).format(now)
    : "--:--:--";

  return (
    <p className="text-xs leading-tight">
      <span className="block text-muted">{place}</span>
      <time className="text-ink tabular-nums" suppressHydrationWarning>
        {time}
      </time>
    </p>
  );
}
