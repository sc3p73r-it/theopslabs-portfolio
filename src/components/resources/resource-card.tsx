import Link from "next/link";
import { ArrowRight, CalendarDays, Clock3 } from "lucide-react";
import type { ResourcePost } from "@/types";

function formatDate(date: string): string {
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

type Props = {
  post: ResourcePost;
};

export function ResourceCard({ post }: Props) {
  return (
    <article className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#1685e8]">{post.category}</p>
      <h3 className="mt-4 text-xl font-semibold leading-8 text-[#101c2d]">
        <Link href={`/resources/${post.slug}`} className="hover:text-[#1685e8]">
          {post.title}
        </Link>
      </h3>
      <p className="mt-3 text-sm leading-7 text-slate-600">{post.excerpt}</p>
      <div className="mt-6 flex flex-wrap gap-4 text-xs text-slate-500">
        <span className="inline-flex items-center gap-2">
          <CalendarDays size={14} aria-hidden="true" />
          {formatDate(post.publishedAt)}
        </span>
        <span className="inline-flex items-center gap-2">
          <Clock3 size={14} aria-hidden="true" />
          {post.readingTime}
        </span>
      </div>
      <div className="mt-6 flex items-center justify-between gap-4">
        <p className="text-xs text-slate-400">Editorial sample</p>
        <Link
          href={`/resources/${post.slug}`}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#1685e8] hover:text-[#6736dc]"
        >
          Read article
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
