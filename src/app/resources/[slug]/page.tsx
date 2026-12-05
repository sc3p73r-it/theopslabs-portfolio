import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays, Clock3 } from "lucide-react";
import { Container } from "@/components/layout/container";
import { FinalCtaSection } from "@/components/sections/final-cta-section";
import { ResourceCard } from "@/components/resources/resource-card";
import { getAllResources, getRelatedResources, getResourceBySlug } from "@/content/resources";

type Props = {
  params: Promise<{ slug: string }>;
};

function formatDate(date: string): string {
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function generateStaticParams() {
  return getAllResources().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getResourceBySlug(slug);
  if (!post) return { title: "Resource Not Found" };
  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function ResourceArticlePage({ params }: Props) {
  const { slug } = await params;
  const post = getResourceBySlug(slug);
  if (!post) notFound();

  const related = getRelatedResources(post.relatedSlugs);

  return (
    <>
      <article className="bg-white py-16 sm:py-20">
        <Container className="max-w-4xl">
          <Link href="/resources" className="inline-flex items-center gap-2 text-sm font-semibold text-[#1685e8] hover:text-[#6736dc]">
            <ArrowLeft size={16} aria-hidden="true" />
            Back to resources
          </Link>

          <p className="mt-8 text-sm font-semibold uppercase tracking-[0.18em] text-[#1685e8]">{post.category}</p>
          <h1 className="mt-4 text-4xl font-bold tracking-tight text-[#101c2d] sm:text-5xl">{post.title}</h1>
          <p className="mt-6 text-lg leading-8 text-slate-600">{post.excerpt}</p>

          <div className="mt-6 flex flex-wrap gap-4 text-sm text-slate-500">
            <span className="inline-flex items-center gap-2">
              <CalendarDays size={15} aria-hidden="true" />
              {formatDate(post.publishedAt)}
            </span>
            <span className="inline-flex items-center gap-2">
              <Clock3 size={15} aria-hidden="true" />
              {post.readingTime}
            </span>
            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
              Editorial sample
            </span>
          </div>

          <div className="mt-10 space-y-10 border-t border-slate-200 pt-10">
            {post.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="text-2xl font-semibold text-[#101c2d]">{section.heading}</h2>
                <div className="mt-4 space-y-4">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph} className="text-base leading-8 text-slate-600">
                      {paragraph}
                    </p>
                  ))}
                </div>
                {section.bullets && section.bullets.length > 0 ? (
                  <ul className="mt-5 list-disc space-y-2 pl-6 text-base leading-8 text-slate-600">
                    {section.bullets.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ))}
          </div>

          <div className="mt-12 rounded-2xl border border-slate-200 bg-slate-50 p-6">
            <p className="text-sm leading-7 text-slate-600">
              This article is an editorial resource for general guidance. For advice specific to your environment, contact TheOpsLabs.
            </p>
          </div>
        </Container>
      </article>

      {related.length > 0 ? (
        <section className="bg-slate-50 py-16 sm:py-20">
          <Container>
            <div className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#1685e8]">Related Articles</p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#101c2d]">More practical resources</h2>
            </div>
            <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {related.map((item) => (
                <ResourceCard key={item.slug} post={item} />
              ))}
            </div>
          </Container>
        </section>
      ) : null}

      <FinalCtaSection />
    </>
  );
}
