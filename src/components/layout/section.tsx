import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Container } from "./container";

type SectionProps = {
  children: ReactNode;
  className?: string;
  containerClassName?: string;
  id?: string;
  tone?: "light" | "muted" | "dark";
};

const tones = {
  light: "bg-white text-slate-900",
  muted: "bg-slate-50 text-slate-900",
  dark: "bg-[#101c2d] text-white",
} as const;

export function Section({
  children,
  className,
  containerClassName,
  id,
  tone = "light",
}: SectionProps) {
  return (
    <section id={id} className={cn("section-padding", tones[tone], className)}>
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}
