import { Briefcase, MapPin, Github, Calendar, Mail } from "lucide-react";

const OVERVIEW_FIELDS = [
  { icon: Briefcase, label: "Role", value: "Design Engineer" },
  { icon: MapPin, label: "Based in", value: "Tamil Nadu, India" },
  {
    icon: Github,
    label: "GitHub",
    value: "@Abiram08",
    href: "https://github.com/Abiram08",
  },
  {
    icon: Calendar,
    label: "Available for",
    value: "Internships, Fall 2026",
  },
  {
    icon: Mail,
    label: "Email",
    value: "nellaiabiram08@gmail.com",
    href: "mailto:nellaiabiram08@gmail.com",
  },
];

export function OverviewCard() {
  return (
    <div className="surface inline-flex flex-col gap-2 p-4">
      {OVERVIEW_FIELDS.map((field) => {
        const Icon = field.icon;
        const content = (
          <div className="flex items-center gap-2">
            <Icon
              className="h-4 w-4 shrink-0 text-[--fg-muted]"
              strokeWidth={1.75}
              aria-hidden
            />
            <span className="text-xs text-[--fg-muted]">{field.label}</span>
            <span className="text-xs text-[--fg]">{field.value}</span>
          </div>
        );

        if (field.href) {
          return (
            <a
              key={field.label}
              href={field.href}
              target={field.href.startsWith("mailto") ? undefined : "_blank"}
              rel="noopener noreferrer"
              className="transition-opacity hover:opacity-80"
            >
              {content}
            </a>
          );
        }

        return <div key={field.label}>{content}</div>;
      })}
    </div>
  );
}
