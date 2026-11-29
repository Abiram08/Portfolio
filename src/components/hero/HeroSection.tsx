"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { BlurShimmerText } from "@/components/ui/BlurShimmerText";

const EMAIL = "nellaiabiram08@gmail.com";
const ROLES = ["Full Stack Engineer", "Backend Engineer", "Open Source", "Indie Builder", "Design Engineer"];

/**
 * Entrance runs in CSS (.enter) so the intro is visible before hydration and
 * animates on the compositor. Non-uniform stagger reads as one gesture.
 */
const DELAYS = [0, 60, 110, 150];
const delay = (i: number) => ({ "--d": `${DELAYS[i]}ms` }) as React.CSSProperties;

export default function HeroSection() {
  return (
    <div id="about" className="scroll-mt-16">
      <div className="intro-id enter" style={delay(0)}>
        <div className="intro-avatar">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/avatar.webp" alt="" width={64} height={64} fetchPriority="high" decoding="async" />
        </div>
        <div className="min-w-0">
          <h1 className="intro-name">Nellai Abiram</h1>
          <p className="intro-role">
            <BlurShimmerText phrases={ROLES} />
          </p>
        </div>
      </div>

      <p className="bio enter" style={delay(1)}>
        I&apos;m a 20yo <strong>developer</strong> from Tamil Nadu, building
        developer tools where the interface matters as much as what runs underneath.
      </p>

      <p className="bio enter" style={delay(2)}>
        Currently, I&apos;m building{" "}
        <Link href="/projects/lorex" className="bio-product">
          Lorex
        </Link>{" "}
        – local memory shared by your coding agents, and{" "}
        <Link href="/projects/quota" className="bio-product">
          Quota
        </Link>{" "}
        – a tiny app that shows how much of your AI coding limits you have left.
      </p>

      <p className="bio enter" style={delay(3)}>
        You can find more of my work in{" "}
        <Link href="/projects" className="hl hl-yellow">
          projects
        </Link>
        , and me on{" "}
        <a href="https://x.com/abiram028" target="_blank" rel="noopener noreferrer" className="hl hl-green">
          x
        </a>{" "}
        and{" "}
        <a href="https://github.com/Abiram08" target="_blank" rel="noopener noreferrer" className="hl hl-purple">
          github
        </a>
        . Got something in mind?{" "}
        <span className="whitespace-nowrap">
          <a href={`mailto:${EMAIL}`} className="hl hl-peach">
            work with me
          </a>
          <CopyEmail />
        </span>
      </p>
    </div>
  );
}

/** Copy-to-clipboard with an icon crossfade (blur bridges the swap). */
function CopyEmail() {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 1600);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <button
      type="button"
      className="copy-btn"
      data-copied={copied ? "" : undefined}
      onClick={copy}
      aria-label={copied ? "Email copied" : `Copy email ${EMAIL}`}
      title={copied ? "Copied" : "Copy email"}
    >
      <Copy className="copy-icon copy-icon-idle" size={14} strokeWidth={1.75} aria-hidden />
      <Check className="copy-icon copy-icon-done" size={14} strokeWidth={2} aria-hidden />
      <span className="sr-only" aria-live="polite">
        {copied ? "Copied" : ""}
      </span>
    </button>
  );
}
