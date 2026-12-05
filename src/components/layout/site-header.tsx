import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { MainNav } from "@/components/navigation/main-nav";
import { MobileNav } from "@/components/navigation/mobile-nav";
import { LinkButton } from "@/components/ui/link-button";
import { mainNavigation } from "@/config/navigation";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#101c2d]/95 text-white backdrop-blur">
      <Container className="relative flex min-h-20 items-center justify-between gap-4 py-3">
        <Link href="/" className="flex items-center gap-3" aria-label="TheOpsLabs home">
          <Image
            src="/images/theopslabs-logo.jpg"
            alt="TheOpsLabs logo"
            width={170}
            height={52}
            priority
            className="h-10 w-auto sm:h-11"
          />
        </Link>

        <MainNav items={mainNavigation} />

        <div className="hidden lg:block">
          <LinkButton href="/contact" variant="primary">
            Get Started
          </LinkButton>
        </div>

        <MobileNav
          items={mainNavigation}
          ctaLabel="Get Started"
          ctaHref="/contact"
        />
      </Container>
    </header>
  );
}
