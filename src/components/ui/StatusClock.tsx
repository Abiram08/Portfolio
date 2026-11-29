"use client";

import { useEffect, useState } from "react";

/** HH:MM IST for the status bar. Empty until mounted (no hydration drift). */
export function StatusClock() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
    });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 15_000);
    return () => clearInterval(id);
  }, []);

  return (
    <span className="sb-item sb-clock" aria-label={time ? `Local time ${time} IST` : undefined}>
      {time ? `${time} IST` : ""}
    </span>
  );
}
