"use client";

import { useRef, useState } from "react";
import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react";

type FormValues = {
  name: string;
  email: string;
  company: string;
  service: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormValues, string>>;
type Status = "idle" | "submitting" | "not-configured" | "error";

const initialValues: FormValues = {
  name: "",
  email: "",
  company: "",
  service: "",
  message: "",
};

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  if (values.name.trim().length < 2) errors.name = "Please enter your name.";
  if (!values.email.trim()) errors.email = "Please enter a valid email address.";
  else if (!isValidEmail(values.email.trim())) errors.email = "Please enter a valid email address.";
  if (!values.service.trim()) errors.service = "Please select a service.";
  if (values.message.trim().length < 10) errors.message = "Please tell us a bit about your needs.";
  return errors;
}

type Props = {
  serviceOptions: readonly string[];
};

export function ContactForm({ serviceOptions }: Props) {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const statusRef = useRef<HTMLDivElement>(null);

  function setField<K extends keyof FormValues>(field: K, value: FormValues[K]) {
    setValues((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
    if (status !== "idle" && status !== "submitting") setStatus("idle");
  }

  function focusFirstError(nextErrors: FormErrors) {
    const order: (keyof FormValues)[] = ["name", "email", "company", "service", "message"];
    const first = order.find((key) => nextErrors[key]);
    if (!first) return;
    const el = document.getElementById(`contact-${first}`);
    el?.focus();
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      focusFirstError(nextErrors);
      return;
    }

    setStatus("submitting");
    // No backend configured: do not send data anywhere. Show clear not-configured notice.
    await new Promise((resolve) => setTimeout(resolve, 350));
    setStatus("not-configured");
    requestAnimationFrame(() => statusRef.current?.focus());
  }

  const inputClass =
    "mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-[#101c2d] outline-none transition placeholder:text-slate-400 focus:border-[#1685e8] focus:ring-2 focus:ring-[#1685e8]/20";
  const labelClass = "text-sm font-medium text-[#101c2d]";

  return (
    <form onSubmit={onSubmit} noValidate className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <h2 className="text-xl font-semibold text-[#101c2d]">Send an inquiry</h2>
      <p className="mt-2 text-sm leading-7 text-slate-600">
        Fields marked with * are required.
      </p>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className={labelClass}>
            Name <span className="text-red-600">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            value={values.name}
            onChange={(e) => setField("name", e.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            className={inputClass}
            placeholder="Your name"
          />
          {errors.name ? (
            <p id="contact-name-error" className="mt-2 text-sm text-red-600" role="alert">
              {errors.name}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="contact-email" className={labelClass}>
            Email <span className="text-red-600">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={values.email}
            onChange={(e) => setField("email", e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            className={inputClass}
            placeholder="you@company.com"
          />
          {errors.email ? (
            <p id="contact-email-error" className="mt-2 text-sm text-red-600" role="alert">
              {errors.email}
            </p>
          ) : null}
        </div>
      </div>

      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-company" className={labelClass}>
            Company <span className="font-normal text-slate-400">(optional)</span>
          </label>
          <input
            id="contact-company"
            name="company"
            type="text"
            autoComplete="organization"
            value={values.company}
            onChange={(e) => setField("company", e.target.value)}
            className={inputClass}
            placeholder="Your company name"
          />
        </div>

        <div>
          <label htmlFor="contact-service" className={labelClass}>
            Service of interest <span className="text-red-600">*</span>
          </label>
          <select
            id="contact-service"
            name="service"
            required
            value={values.service}
            onChange={(e) => setField("service", e.target.value)}
            aria-invalid={Boolean(errors.service)}
            aria-describedby={errors.service ? "contact-service-error" : undefined}
            className={inputClass}
          >
            <option value="">Select a service</option>
            {serviceOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {errors.service ? (
            <p id="contact-service-error" className="mt-2 text-sm text-red-600" role="alert">
              {errors.service}
            </p>
          ) : null}
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="contact-message" className={labelClass}>
          Message <span className="text-red-600">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={6}
          value={values.message}
          onChange={(e) => setField("message", e.target.value)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
          className={`${inputClass} resize-y`}
          placeholder="Tell us about your infrastructure, current challenges, or what you need help with."
        />
        {errors.message ? (
          <p id="contact-message-error" className="mt-2 text-sm text-red-600" role="alert">
            {errors.message}
          </p>
        ) : null}
      </div>

      <div className="mt-6">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#1685e8] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#126fca] disabled:cursor-not-allowed disabled:opacity-70"
        >
          {status === "submitting" ? (
            <>
              <Loader2 size={16} className="animate-spin" aria-hidden="true" />
              Checking form...
            </>
          ) : (
            "Send Inquiry"
          )}
        </button>
      </div>

      <div ref={statusRef} tabIndex={-1} aria-live="polite" className="mt-5 outline-none">
        {status === "not-configured" ? (
          <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
            <div className="flex gap-3">
              <AlertCircle size={18} className="mt-0.5 shrink-0" aria-hidden="true" />
              <div>
                <p className="font-semibold">Online message delivery is not configured yet.</p>
                <p className="mt-1 leading-7">
                  Your message was not sent and was not stored. Please use a configured contact channel when available.
                  If no direct channel is listed yet, check back soon.
                </p>
              </div>
            </div>
          </div>
        ) : null}
        {status === "error" ? (
          <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
            <p className="font-semibold">Something went wrong.</p>
            <p className="mt-1">Please review your details and try again.</p>
          </div>
        ) : null}
        {status === "idle" && Object.keys(errors).length === 0 ? (
          <p className="text-xs leading-6 text-slate-500">
            <span className="inline-flex items-center gap-1">
              <CheckCircle2 size={13} className="text-slate-400" aria-hidden="true" />
              No data is sent to a backend from this form in the current setup.
            </span>
          </p>
        ) : null}
      </div>
    </form>
  );
}
