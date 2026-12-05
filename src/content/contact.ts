import { services } from "@/content/services";

export const contactContent = {
  intro: {
    eyebrow: "Contact",
    title: "Talk to an engineer about your infrastructure goals.",
    description:
      "Share your requirements and we’ll help you identify the right DevOps, cloud, or automation approach for your team.",
    expectations: [
      "Business-hours response scope unless a different support arrangement is agreed.",
      "No fake delivery confirmations — this form shows a clear notice when online delivery is not configured.",
      "For urgent production issues, use an agreed support channel when available.",
    ],
  },
  form: {
    title: "Send an inquiry",
    description:
      "Tell us a bit about your systems, challenges, and what you want to improve.",
    serviceOptions: ["General Inquiry", ...services.map((s) => s.name), "Custom Request"],
  },
} as const;
