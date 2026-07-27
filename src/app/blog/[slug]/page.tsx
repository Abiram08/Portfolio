import { notFound } from "next/navigation";
import Link from "next/link";
import { BLOG_POSTS } from "@/data/blog-posts";
import { Footer } from "@/footer/Footer";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) notFound();

  return (
    <>
      <main className="content-rail">
        <article className="px-6 pt-12 pb-8">
          <Link
            href="/blog"
            className="text-xs text-[--fg-muted] hover:text-[--fg] transition-colors duration-150"
          >
            ← Blog
          </Link>
          <p className="text-xs font-mono text-[--fg-muted] mt-6 mb-2">
            {post.date} · {post.readingTime} read
          </p>
          <h1 className="font-display text-2xl font-bold text-[--fg]">
            {post.title}
          </h1>
          <div className="flex gap-1.5 mt-3">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="text-[10px] font-mono px-2 py-0.5 rounded bg-[--bg-card] text-[--fg-muted]"
              >
                {tag}
              </span>
            ))}
          </div>
          <div className="mt-8 pt-8 section-line">
            <p className="text-sm text-[--fg-secondary] pt-8">Coming soon.</p>
          </div>
        </article>

        <div className="section-line">
          <Footer />
        </div>
      </main>
    </>
  );
}
