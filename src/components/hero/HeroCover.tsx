"use client";

import { useState } from "react";
import { BannerClock } from "@/components/ui/BannerClock";

export function HeroCover() {
  const [error, setError] = useState(false);

  return (
    <div
      className="relative w-full overflow-hidden"
      style={{
        height: "clamp(190px, 30vh, 280px)",
        background: "var(--bg-elevated)",
      }}
    >
      {!error ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src="/images/Header.png"
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
          onError={() => setError(true)}
        />
      ) : (
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 70% 90% at 50% 55%, var(--bg-elevated) 0%, var(--bg) 100%)",
          }}
        />
      )}

      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-10"
        style={{
          background:
            "linear-gradient(to top, var(--bg) 0%, transparent 100%)",
        }}
      />

      <BannerClock />
    </div>
  );
}
