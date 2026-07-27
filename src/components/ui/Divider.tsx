export function Divider({ className }: { className?: string }) {
  return (
    <div
      className={`relative ${className ?? ""}`}
      style={{ borderBottom: "1px solid var(--line)" }}
      aria-hidden={true}
    />
  );
}
