import { Container } from "@/components/layout/container";
import { techStack } from "@/content/home";

export function TechStackSection() {
  return (
    <section className="border-y border-slate-200 bg-white py-10">
      <Container>
        <p className="text-center text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
          Technologies We Work With
        </p>
        <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-3">
          {techStack.map((item) => (
            <li
              key={item}
              className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-700"
            >
              {item}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
