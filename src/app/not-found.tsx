import { Container } from "@/components/layout/container";
import { LinkButton } from "@/components/ui/link-button";

export default function NotFound() {
  return (
    <section className="bg-slate-50">
      <Container className="py-24">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#1685e8]">404</p>
        <h1 className="mt-4 text-4xl font-bold tracking-tight text-[#101c2d]">Page not found</h1>
        <p className="mt-4 max-w-xl text-slate-600">
          The page you requested does not exist or may have moved.
        </p>
        <div className="mt-8 flex gap-4">
          <LinkButton href="/" variant="ghost">Go home</LinkButton>
          <LinkButton href="/contact" variant="primary">Contact us</LinkButton>
        </div>
      </Container>
    </section>
  );
}
