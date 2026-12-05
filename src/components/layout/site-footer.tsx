import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { mainNavigation } from "@/config/navigation";
import { siteConfig } from "@/config/site";

const serviceLinks = [
  "Infrastructure Management",
  "Cloud Infrastructure",
  "DevOps & CI/CD Automation",
  "Kubernetes & GitOps",
  "Monitoring & Observability",
  "AI & Automation",
];

export function SiteFooter() {
  const year = new Date().getFullYear();
  const configuredSocials = Object.entries(siteConfig.socials).filter(([, value]) => value);

  return (
    <footer className="border-t border-white/10 bg-[#101c2d] text-white">
      <Container className="grid gap-10 py-14 md:grid-cols-2 xl:grid-cols-4">
        <div className="space-y-5">
          <Image
            src="/images/theopslabneon.png"
            alt="TheOpsLabs logo"
            width={170}
            height={52}
            className="h-10 w-auto"
          />
          <p className="max-w-sm text-sm leading-7 text-slate-300">
            TheOpsLabs provides DevOps and Cloud Managed Services to help businesses
            build, deploy, secure, automate, and operate reliable infrastructure.
          </p>
          <p className="text-sm font-medium text-[#8ec8ff]">{siteConfig.tagline}</p>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-200">
            Company
          </h2>
          <ul className="mt-4 space-y-3">
            {mainNavigation
              .filter((item) => ["/about", "/contact", "https://blog.vitaltechmyanmar.com"].includes(item.href))
              .map((item) => {
                const external = item.href.startsWith("http");
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      target={external ? "_blank" : undefined}
                      rel={external ? "noopener noreferrer" : undefined}
                      className="text-sm text-slate-300 hover:text-white"
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-200">
            Services
          </h2>
          <ul className="mt-4 space-y-3">
            {serviceLinks.map((service) => (
              <li key={service}>
                <Link href="/services" className="text-sm text-slate-300 hover:text-white">
                  {service}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-200">
            Contact
          </h2>
          <div className="mt-4 space-y-3 text-sm text-slate-300">
            <p>{siteConfig.contact.location}</p>
            {siteConfig.contact.email ? (
              <p>
                <a className="hover:text-white" href={`mailto:${siteConfig.contact.email}`}>
                  {siteConfig.contact.email}
                </a>
              </p>
            ) : (
              <p className="text-slate-400">Contact details will be published here.</p>
            )}
            {configuredSocials.length > 0 ? (
              <ul className="space-y-2 pt-2">
                {configuredSocials.map(([name, href]) => (
                  <li key={name}>
                    <a href={href} className="capitalize hover:text-white" target="_blank" rel="noopener noreferrer">
                      {name}
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </div>
      </Container>
      <div className="border-t border-white/10">
        <Container className="flex flex-col gap-2 py-5 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {siteConfig.name}. All rights reserved.</p>
          <p>{siteConfig.supportingTagline}</p>
        </Container>
      </div>
    </footer>
  );
}
