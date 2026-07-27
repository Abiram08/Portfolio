"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { BLOG_POSTS } from "@/data/blog-posts";

type Post = (typeof BLOG_POSTS)[number];

/** Ashutosh-style blog card: border frame, title, meta, tags. */
export function BlogRow({ post }: { post: Post }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group block rounded-xl p-4 transition-colors duration-150"
      style={{ border: "1px solid var(--line)" }}
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-sm font-semibold text-[--fg] leading-snug group-hover:underline underline-offset-2 decoration-[--line]">
          {post.title}
        </h3>
        <ArrowUpRight
          size={13}
          className="shrink-0 text-[--fg-muted] opacity-40 group-hover:opacity-100 transition-opacity mt-0.5"
        />
      </div>

      <div className="flex items-center gap-2 mt-2.5 flex-wrap">
        <span className="text-[11px] text-[--fg-muted]">{post.date}</span>
        <span className="text-[--fg-muted] opacity-40">·</span>
        <span className="text-[11px] text-[--fg-muted]">
          {post.readingTime} read
        </span>
      </div>

      {post.tags.length > 0 && (
        <div
          className="flex flex-wrap gap-1.5 mt-3 pt-3"
          style={{ borderTop: "1px solid var(--line)" }}
        >
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="text-[10px] px-2 py-0.5 rounded-md text-[--fg-muted]"
              style={{ border: "1px solid var(--line)" }}
            >
              {tag}
            </span>
          ))}
        </div>
      )}
    </Link>
  );
}
