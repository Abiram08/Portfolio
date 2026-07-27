export function QuoteSection() {
  return (
    <section id="quote" className="px-6 py-16 flex flex-col items-center text-center">
      <span
        className="text-3xl leading-none text-[--fg-muted]"
        aria-hidden="true"
      >
        &ldquo;
      </span>
      <blockquote className="text-base md:text-lg text-[--fg-secondary] leading-relaxed mt-1 max-w-[36ch] font-display mx-auto">
        Obsession eclipses talent, every single time.
      </blockquote>
      <cite className="not-italic text-xs text-[--fg-muted] mt-4 block">
        — unknown
      </cite>
    </section>
  );
}
