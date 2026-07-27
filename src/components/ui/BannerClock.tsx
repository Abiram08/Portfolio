"use client";

import { useState, useEffect } from "react";

export function BannerClock() {
  const [time, setTime] = useState("");

  useEffect(() => {
    function tick() {
      const now = new Date();
      const ist = new Date(
        now.toLocaleString("en-US", { timeZone: "Asia/Kolkata" }),
      );
      const hh = String(ist.getHours()).padStart(2, "0");
      const mm = String(ist.getMinutes()).padStart(2, "0");
      const ss = String(ist.getSeconds()).padStart(2, "0");
      setTime(`${hh}.${mm}.${ss}`);
    }
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  if (!time) return null;

  return (
    <div className="overlay-badge pointer-events-none absolute bottom-3 right-4 z-[4] rounded-md px-2 py-1 font-ascii text-[11px] tracking-wider">
      {time}
    </div>
  );
}
