/** Soft ambient glow only — no side rails, no page grid. */
export function LayoutGrid() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse 100% 55% at 50% -12%, var(--stage-glow) 0%, transparent 55%),
            radial-gradient(ellipse 70% 40% at 50% 110%, var(--stage-glow) 0%, transparent 50%)
          `,
        }}
      />
    </div>
  );
}
