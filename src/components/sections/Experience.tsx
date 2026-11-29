import { EXPERIENCE } from "@/data/experience";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Disclosure } from "@/components/ui/Disclosure";
import { ThemeIcon } from "@/components/ui/ThemeIcon";
import { TipRow } from "@/components/ui/TipRow";

/**
 * One continuous timeline. Each role is a single row (dot, title,
 * company | type | dates, chevron); opening it shows the description,
 * bullets and the stack as icons (hover for the name). Open source PRs live in OpenSourcePRs.
 */
export function ExperienceSection() {
  return (
    <>
      <SectionLabel tone="navy" as="h2">
        Experience
      </SectionLabel>

      <div className="exp-timeline">
        {EXPERIENCE.map((entry) => (
          <Disclosure
            key={`${entry.role}-${entry.org}`}
            className={entry.current ? "exp-role exp-role--current" : "exp-role"}
            label={`${entry.role} at ${entry.org}, ${entry.period}. Show details`}
            summary={
              <>
                <span className="exp-dot" aria-hidden />
                <span className="exp-role-text">
                  <span className="exp-title">{entry.role}</span>
                  <span className="exp-meta">
                    <span>{entry.org}</span>
                    <i aria-hidden />
                    <span>{entry.employment}</span>
                    <i aria-hidden className="exp-meta-sep" />
                    <span className="exp-period">{entry.period}</span>
                  </span>
                </span>
              </>
            }
          >
            <p className="exp-desc">{entry.description}</p>
            {entry.bullets.length > 0 && (
              <ul className="exp-bullets">
                {entry.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            )}
            {entry.stack.length > 0 && (
              <TipRow className="exp-icons-wrap">
                <ul className="pcard-icons" aria-label="Worked with">
                  {entry.stack.map((st) => (
                    <li key={st.name} className="tech-icon tech-icon-sm" tabIndex={0} aria-label={st.name}>
                      <ThemeIcon icon={st.icon} color={st.color} name={st.name} size={18} decorative />
                      <span className="tech-tooltip" role="tooltip">
                        {st.name}
                      </span>
                    </li>
                  ))}
                </ul>
              </TipRow>
            )}
          </Disclosure>
        ))}
      </div>
    </>
  );
}
