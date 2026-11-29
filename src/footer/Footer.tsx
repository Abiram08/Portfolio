import Link from "next/link";
import { Github, Mail } from "lucide-react";
import { StatusClock } from "@/components/ui/StatusClock";

/** Editor status bar. Same destinations as the title-bar tabs. */
const LINKS = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
];

function XIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

const SOCIALS = [
  { href: "https://x.com/abiram028", label: "X", icon: <XIcon /> },
  { href: "mailto:nellaiabiram08@gmail.com", label: "Email", icon: <Mail size={14} strokeWidth={1.75} aria-hidden /> },
  { href: "https://github.com/Abiram08", label: "GitHub", icon: <Github size={14} strokeWidth={1.75} aria-hidden /> },
];

export function Footer() {
  return (
    <footer className="statusbar">
      <div className="sb-group">
        <span className="sb-item sb-hide-sm">© 2026 Abiram</span>
        <nav aria-label="Footer" className="sb-links">
          {LINKS.map((link) => (
            <Link key={link.href} href={link.href} className="sb-item">
              {link.label}
            </Link>
          ))}
        </nav>
      </div>

      <div className="sb-group">
        {SOCIALS.map((s) => (
          <a
            key={s.label}
            href={s.href}
            aria-label={s.label}
            title={s.label}
            className="sb-item sb-icon"
            {...(s.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          >
            {s.icon}
          </a>
        ))}
        <StatusClock />
      </div>
    </footer>
  );
}
