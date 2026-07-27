import { Footer } from "@/footer/Footer";
import { SectionLabel } from "@/components/ui/SectionLabel";

export default function BlogPage() {
  return (
    <>
      <main className="content-rail">
        <div className="px-4 pt-12 pb-8 sm:px-6">
          <SectionLabel>Thoughts</SectionLabel>
          <h1 className="font-display text-xl md:text-2xl font-bold text-[--fg] mb-3">
            Thoughts
          </h1>
          <p className="text-sm text-[--fg-secondary] leading-relaxed mb-10">
            Thoughts on building, open source, and developer tooling.
          </p>

          <p className="text-center font-display text-lg md:text-xl text-[--fg-muted] py-16 tracking-wide">
            Still Thinking...
          </p>
        </div>

        <div className="section-line">
          <Footer />
        </div>
      </main>
    </>
  );
}
