import { Mail, MapPin, Phone, Send, Linkedin, Facebook, Github } from "lucide-react";
import { siteConfig } from "@/config/site";

function hasValue(value: string): boolean {
  return value.trim().length > 0;
}

export function ContactChannels() {
  const { contact, socials } = siteConfig;
  const channels = [
    hasValue(contact.email)
      ? { label: "Email", value: contact.email, href: `mailto:${contact.email}`, icon: Mail }
      : null,
    hasValue(contact.phone)
      ? { label: "Phone", value: contact.phone, href: `tel:${contact.phone.replace(/\s+/g, "")}`, icon: Phone }
      : null,
    hasValue(socials.telegram)
      ? { label: "Telegram", value: "Telegram", href: socials.telegram, icon: Send }
      : null,
    hasValue(socials.linkedin)
      ? { label: "LinkedIn", value: "LinkedIn", href: socials.linkedin, icon: Linkedin }
      : null,
    hasValue(socials.facebook)
      ? { label: "Facebook", value: "Facebook", href: socials.facebook, icon: Facebook }
      : null,
    hasValue(socials.github)
      ? { label: "GitHub", value: "GitHub", href: socials.github, icon: Github }
      : null,
  ].filter((item): item is NonNullable<typeof item> => item !== null);

  return (
    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
      <h2 className="text-xl font-semibold text-[#101c2d]">Contact channels</h2>
      <p className="mt-3 text-sm leading-7 text-slate-600">
        Use the form to prepare your inquiry. Direct contact channels are listed below when available.
      </p>

      {hasValue(contact.location) ? (
        <div className="mt-6 flex items-start gap-3 text-sm text-slate-700">
          <MapPin size={18} className="mt-0.5 shrink-0 text-[#1685e8]" aria-hidden="true" />
          <div>
            <p className="font-medium text-[#101c2d]">Location</p>
            <p className="mt-1 text-slate-600">{contact.location}</p>
          </div>
        </div>
      ) : null}

      <div className="mt-6 space-y-4">
        {channels.length > 0 ? (
          channels.map((channel) => {
            const Icon = channel.icon;
            return (
              <a
                key={channel.label}
                href={channel.href}
                className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4 text-sm hover:border-[#1685e8]/40"
              >
                <Icon size={18} className="mt-0.5 shrink-0 text-[#1685e8]" aria-hidden="true" />
                <div>
                  <p className="font-medium text-[#101c2d]">{channel.label}</p>
                  <p className="mt-1 text-slate-600">{channel.value}</p>
                </div>
              </a>
            );
          })
        ) : (
          <div className="rounded-xl border border-dashed border-slate-300 bg-white p-4">
            <p className="text-sm font-medium text-[#101c2d]">Contact details coming soon.</p>
            <p className="mt-1 text-sm leading-7 text-slate-600">
              Direct email and messaging channels are not published on this site yet. Please check back
              soon or use a published channel when it becomes available.
            </p>
          </div>
        )}
      </div>

      <div className="mt-6 border-t border-slate-200 pt-5">
        <p className="text-xs leading-6 text-slate-500">
          Please do not include secrets, passwords, or sensitive credentials in your message.
        </p>
      </div>
    </div>
  );
}
