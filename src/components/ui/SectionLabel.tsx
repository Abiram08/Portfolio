export function SectionLabel({
  children,
  number,
  className = "",
}: {
  children: React.ReactNode;
  number?: string;
  className?: string;
}) {
  return (
    <p
      className={`mb-2 text-[10px] font-medium uppercase tracking-[0.16em] text-[--fg-muted] ${className}`}
    >
      {number && (
        <span className="mr-2 font-mono tabular-nums opacity-50">#{number.replace(/^0+/, "")}</span>
      )}
      {children}
    </p>
  );
}
