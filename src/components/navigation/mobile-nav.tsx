"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import type { NavItem } from "@/types";

type MobileNavProps = {
  items: NavItem[];
  ctaLabel: string;
  ctaHref: string;
};

export function MobileNav({ items, ctaLabel, ctaHref }: MobileNavProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="mobile-nav-panel"
        onClick={() => setOpen((value) => !value)}
        className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md border border-white/15 bg-white/5 text-white"
      >
        {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
      </button>

      {open ? (
        <div className="absolute left-0 right-0 top-full border-t border-white/10 bg-[#101c2d]/98 backdrop-blur">
          <nav
            id="mobile-nav-panel"
            aria-label="Mobile primary"
            className="container-shell flex flex-col gap-1 py-4"
          >
            {items.map((item) => {
              const external = item.href.startsWith("http://") || item.href.startsWith("https://");
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                  onClick={() => setOpen(false)}
                  className="rounded-md px-2 py-3 text-base font-medium text-slate-100 hover:bg-white/5"
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href={ctaHref}
              onClick={() => setOpen(false)}
              className="brand-gradient mt-3 inline-flex min-h-11 items-center justify-center rounded-lg px-5 py-3 text-sm font-semibold text-white"
            >
              {ctaLabel}
            </Link>
          </nav>
        </div>
      ) : null}
    </div>
  );
}
