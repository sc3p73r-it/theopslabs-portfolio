import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type LinkButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
  external?: boolean;
};

const variants = {
  primary:
    "brand-gradient text-white shadow-sm hover:brightness-110 focus-visible:outline-white",
  secondary:
    "border border-white/25 bg-white/5 text-white hover:bg-white/10",
  ghost:
    "border border-slate-200 bg-white text-slate-900 hover:border-[#1685e8] hover:text-[#1685e8]",
} as const;

export function LinkButton({
  href,
  children,
  variant = "primary",
  className,
  external = false,
}: LinkButtonProps) {
  const classes = cn(
    "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition duration-200",
    variants[variant],
    className,
  );

  if (external) {
    return (
      <a href={href} className={classes} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
