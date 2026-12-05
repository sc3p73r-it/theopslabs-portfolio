import { CheckCircle2 } from "lucide-react";
import { LinkButton } from "@/components/ui/link-button";
import type { PricingPlan } from "@/types";

type Props = {
  plan: PricingPlan;
};

export function PricingCard({ plan }: Props) {
  return (
    <div
      className={`relative flex h-full flex-col rounded-2xl border p-6 shadow-sm ${
        plan.featured
          ? "border-[#1685e8] bg-white ring-1 ring-[#1685e8]/20"
          : "border-slate-200 bg-white"
      }`}
    >
      {plan.featured ? (
        <p className="absolute -top-3 left-6 rounded-full bg-[#1685e8] px-3 py-1 text-xs font-semibold text-white">
          Most Popular
        </p>
      ) : null}
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#1685e8]">
        {plan.name}
      </p>
      <div className="mt-4 flex items-end gap-2">
        <span className="text-4xl font-bold tracking-tight text-[#101c2d]">${plan.priceUsdMonthly}</span>
        <span className="pb-1 text-sm text-slate-500">/{plan.period}</span>
      </div>
      <p className="mt-2 text-sm font-medium text-slate-700">{plan.target}</p>
      <p className="mt-4 text-sm leading-7 text-slate-600">{plan.description}</p>

      <ul className="mt-6 flex-1 space-y-3">
        {plan.inclusions.map((item) => (
          <li key={item} className="flex gap-3 text-sm leading-7 text-slate-600">
            <CheckCircle2 className="mt-1 shrink-0 text-[#28c8e8]" size={16} aria-hidden="true" />
            <span>{item}</span>
          </li>
        ))}
      </ul>

      <div className="mt-8">
        <LinkButton href={plan.ctaHref} variant={plan.featured ? "primary" : "ghost"} className="w-full">
          {plan.ctaLabel}
        </LinkButton>
      </div>
      <p className="mt-4 text-xs text-slate-500">Indicative starting price. Adjustable based on client infrastructure and scope.</p>
    </div>
  );
}
