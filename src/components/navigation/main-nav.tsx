import Link from "next/link";
import type { NavItem } from "@/types";
import { cn } from "@/lib/utils";

type MainNavProps = {
  items: NavItem[];
  className?: string;
};

function isExternal(href: string): boolean {
  return href.startsWith("http://") || href.startsWith("https://");
}

export function MainNav({ items, className }: MainNavProps) {
  return (
    <nav aria-label="Primary" className={cn("hidden items-center gap-6 lg:flex", className)}>
      {items.map((item) => {
        const external = isExternal(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            target={external ? "_blank" : undefined}
            rel={external ? "noopener noreferrer" : undefined}
            className="text-sm font-medium text-slate-200 transition hover:text-white"
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
