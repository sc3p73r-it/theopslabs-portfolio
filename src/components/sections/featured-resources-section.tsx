import Link from "next/link";
import { ArrowRight, CalendarDays, Clock3 } from "lucide-react";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { featuredResources } from "@/content/home";

function formatDate(date: string): string {
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function FeaturedResourcesSection() {
  return (
    <Section tone="muted">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading
          eyebrow="Resources"
          title="Practical knowledge for modern operations"
          description="Technical guides and editorial insights on DevOps, cloud, Linux, Kubernetes, and automation."
        />
        <Link
          href="https://blog.vitaltechmyanmar.com"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#1685e8] hover:text-[#6736dc]"
        >
          View all resources
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        {featuredResources.map((post) => (
          <article key={post.slug} className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#1685e8]">{post.category}</p>
            <h3 className="mt-4 text-xl font-semibold leading-8 text-[#101c2d]">
              <Link
                href="https://blog.vitaltechmyanmar.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#1685e8]"
              >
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
            <p className="mt-4 text-xs text-slate-400">Editorial sample</p>
          </article>
        ))}
      </div>
    </Section>
  );
}
