import { SKILLS_ICONS } from "@/data/stack";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ThemeIcon } from "@/components/ui/ThemeIcon";
import { TipRow } from "@/components/ui/TipRow";

export function SkillsSection() {
  return (
    <>
      <SectionLabel tone="red" as="h2">Tech stack</SectionLabel>
      <TipRow className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-4">
        {SKILLS_ICONS.map((skill, index) => (
          <div
            key={skill.name}
            className="tech-icon group stagger-item"
            tabIndex={0}
            style={{ "--i": Math.min(index, 12) } as React.CSSProperties}
            role="img"
            aria-label={skill.name}
          >
            <ThemeIcon icon={skill.icon} color={skill.color} size={30} />
            <span className="tech-tooltip" role="tooltip">{skill.name}</span>
          </div>
        ))}
      </TipRow>
    </>
  );
}
