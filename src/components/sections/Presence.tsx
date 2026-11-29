import { Github, Globe, Mail } from "lucide-react";
import { TipRow } from "@/components/ui/TipRow";
import { getNowPlaying } from "@/lib/spotify";

function XIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function SpotifyMark() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" aria-hidden>
      <path
        fill="#1DB954"
        d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"
      />
    </svg>
  );
}

const SOCIALS = [
  { href: "https://x.com/abiram028", label: "X", icon: <XIcon /> },
  {
    href: "https://github.com/Abiram08",
    label: "GitHub",
    icon: <Github size={16} strokeWidth={1.75} aria-hidden />,
  },
  {
    href: "https://abiram08.dev",
    label: "Website",
    icon: <Globe size={16} strokeWidth={1.75} aria-hidden />,
  },
  {
    href: "mailto:nellaiabiram08@gmail.com",
    label: "Email",
    icon: <Mail size={16} strokeWidth={1.75} aria-hidden />,
  },
];

export async function Presence() {
  const track = await getNowPlaying();

  return (
    <div className="presence-card">
      <p className="np-line">
        <SpotifyMark />
        <span className="np-label">Last played</span>
        {track ? (
          <>
            <span className="np-sep" aria-hidden>
              —
            </span>
            <a
              href={track.url}
              target="_blank"
              rel="noopener noreferrer"
              className="np-track"
            >
              {track.title}
              <span className="np-artists"> · {track.artists}</span>
            </a>
          </>
        ) : null}
      </p>

      <TipRow className="presence-socials">
        {SOCIALS.map((social) => (
          <a
            key={social.label}
            href={social.href}
            className="tech-icon tech-icon-sm presence-icon"
            aria-label={social.label}
            {...(social.href.startsWith("http")
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
          >
            {social.icon}
            <span className="tech-tooltip" role="tooltip">
              {social.label}
            </span>
          </a>
        ))}
      </TipRow>
    </div>
  );
}
