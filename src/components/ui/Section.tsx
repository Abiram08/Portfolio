"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Page section. Scroll-reveal is CSS (compositor-driven); this component
 * only flips `data-reveal` / `data-inview` attributes.
 */
export function Section({
  id,
  children,
  className = "",
  animate = true,
}: {
  id?: string;
  children: React.ReactNode;
  className?: string;
  /** Above-the-fold sections animate their own content instead. */
  animate?: boolean;
}) {
  const ref = useRef<HTMLElement>(null);
  // Server HTML is always visible. After mount, only sections still below
  // the fold get armed (hidden) and then revealed when scrolled to, so slow
  // or failed JS can never leave content invisible.
  const [armed, setArmed] = useState(false);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    if (!animate) return;
    const el = ref.current;
    if (!el) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;

    setArmed(true);
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -60px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [animate]);

  return (
    <section
      ref={ref}
      id={id}
      className={`portfolio-section ${className}`.trim()}
      data-reveal={armed ? "" : undefined}
      data-inview={armed && inView ? "" : undefined}
    >
      <div className="section-frame">
        <div className="section-content">{children}</div>
      </div>
    </section>
  );
}
