"use client";

import { Github, Linkedin, Mail, FileText, X } from "lucide-react";
import { motion } from "motion/react";
import SocialButton from "@/components/ui/SocialButton";
import { AnimatedRole } from "@/components/ui/AnimatedRole";

const SOCIALS = [
  { href: "https://github.com/Abiram08", icon: Github, label: "GitHub" },
  {
    href: "https://linkedin.com/in/nellai-abiram",
    icon: Linkedin,
    label: "LinkedIn",
  },
  { href: "https://x.com/AbiramNellai", icon: X, label: "X" },
  { href: "mailto:nellaiabiram08@gmail.com", icon: Mail, label: "Email" },
  { href: "/resume.pdf", icon: FileText, label: "Resume" },
];

const ease = [0.25, 1, 0.5, 1] as const;

export default function HeroSection() {
  return (
    <section id="about" className="px-4 pb-2 pt-10 sm:px-6 sm:pt-12">
      <div className="flex items-center gap-4 sm:gap-5">
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, ease }}
          className="shrink-0"
        >
          <div
            className="h-16 w-16 overflow-hidden rounded-md sm:h-[4.5rem] sm:w-[4.5rem]"
            style={{
              border: "1px solid var(--line)",
              background: "var(--bg-card)",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/Logo.png"
              alt="Nellai Abiram"
              className="h-full w-full object-contain"
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = "none";
              }}
            />
          </div>
        </motion.div>

        <div className="min-w-0">
          <motion.h1
            className="font-display text-[1.75rem] font-bold leading-none tracking-tight text-[--fg] sm:text-4xl"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.05, ease }}
          >
            Nellai Abiram
          </motion.h1>
          <motion.div
            className="mt-2"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1, ease }}
          >
            <AnimatedRole />
          </motion.div>
        </div>
      </div>

      <motion.p
        className="mt-6 max-w-[48ch] text-sm leading-relaxed text-[--fg-secondary] sm:text-[15px]"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.15, ease }}
      >
        20 · CS Undergrad · Figuring out my stuff · Love to build cool shit
      </motion.p>

      <motion.div
        className="mt-7 flex flex-wrap gap-2.5"
        role="list"
        aria-label="Social links"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.2, ease }}
      >
        {SOCIALS.map((s) => (
          <div key={s.label} role="listitem">
            <SocialButton href={s.href} icon={s.icon} label={s.label} />
          </div>
        ))}
      </motion.div>
    </section>
  );
}
