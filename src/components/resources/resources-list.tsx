"use client";

import { useMemo, useState } from "react";
import { ResourceCard } from "@/components/resources/resource-card";
import type { ResourcePost } from "@/types";

type Props = {
  posts: ResourcePost[];
  categories: readonly string[];
};

export function ResourcesList({ posts, categories }: Props) {
  const [active, setActive] = useState("All");

  const filtered = useMemo(() => {
    if (active === "All") return posts;
    return posts.filter((post) => post.category === active);
  }, [active, posts]);

  const filters = ["All", ...categories];

  return (
    <div>
      <div className="flex flex-wrap gap-3" aria-label="Resource categories">
        {filters.map((category) => {
          const selected = active === category;
          return (
            <button
              key={category}
              type="button"
              aria-pressed={selected}
              onClick={() => setActive(category)}
              className={`min-h-11 rounded-full border px-4 py-2 text-sm font-medium transition ${
                selected
                  ? "border-[#1685e8] bg-[#1685e8] text-white"
                  : "border-slate-200 bg-white text-slate-700 hover:border-[#1685e8]/40 hover:text-[#1685e8]"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {filtered.length > 0 ? (
        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((post) => (
            <ResourceCard key={post.slug} post={post} />
          ))}
        </div>
      ) : (
        <div className="mt-10 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center">
          <p className="text-base font-medium text-[#101c2d]">No articles in this category yet.</p>
          <p className="mt-2 text-sm text-slate-600">Please check back soon for new editorial resources.</p>
        </div>
      )}
    </div>
  );
}
