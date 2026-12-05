import type { Metadata } from "next";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ContactChannels } from "@/components/contact/contact-channels";
import { ContactForm } from "@/components/contact/contact-form";
import { contactContent } from "@/content/contact";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact TheOpsLabs to discuss DevOps, cloud infrastructure, CI/CD, Kubernetes, monitoring, or automation needs.",
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-[#101c2d] py-20 text-white sm:py-24">
        <Container>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#8ec8ff]">
            {contactContent.intro.eyebrow}
          </p>
          <h1 className="mt-5 max-w-4xl text-4xl font-bold tracking-tight sm:text-5xl">
            {contactContent.intro.title}
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">
            {contactContent.intro.description}
          </p>
        </Container>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <div>
              <SectionHeading
                eyebrow="Get in touch"
                title={contactContent.form.title}
                description={contactContent.form.description}
              />
              <div className="mt-8 space-y-4">
                {contactContent.intro.expectations.map((item) => (
                  <div key={item} className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm leading-7 text-slate-600">
                    {item}
                  </div>
                ))}
              </div>
              <div className="mt-8">
                <ContactChannels />
              </div>
            </div>

            <div>
              <ContactForm serviceOptions={contactContent.form.serviceOptions} />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
