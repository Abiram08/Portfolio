export type Tone = "red" | "violet" | "blue" | "navy";

/** Section heading: bio-sized text in a tinted chip (same language as the bio links). */
export function SectionLabel({
  children,
  tone = "violet",
  as: Tag = "p",
  className = "",
}: {
  children: React.ReactNode;
  tone?: Tone;
  as?: "p" | "h2" | "h3";
  /** @deprecated numbering removed from the design */
  number?: string;
  className?: string;
}) {
  return (
    <Tag className={`section-label ${className}`.trim()} data-tone={tone}>
      {children}
    </Tag>
  );
}
