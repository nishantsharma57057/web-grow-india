"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import {
  industriesList,
  inquiryPackages,
  websiteTypes,
  whatsappLink,
} from "@/lib/site";

type FormState = {
  name: string;
  businessName: string;
  phone: string;
  email: string;
  category: string;
  websiteType: string;
  packageInterest: string;
  message: string;
  website: string;
};

const initialForm: FormState = {
  name: "",
  businessName: "",
  phone: "",
  email: "",
  category: "",
  websiteType: "",
  packageInterest: "",
  message: "",
  website: "",
};

const featureOptions = [
  "Admin dashboard",
  "E-commerce / cart",
  "Payment gateway",
  "Booking system",
  "Photo gallery",
  "Blog / articles",
  "Multilingual",
  "Extra pages",
];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(form: FormState, features: string[]) {
  const errors: Record<string, string> = {};
  if (form.name.trim().length < 2) errors.name = "Please enter your full name.";
  if (form.businessName.trim().length < 2)
    errors.businessName = "Please enter your business name.";

  const digits = form.phone.replace(/[^\d]/g, "");
  const phone =
    digits.length === 12 && digits.startsWith("91")
      ? digits.slice(2)
      : digits.length === 11 && digits.startsWith("0")
        ? digits.slice(1)
        : digits;

  if (!/^[6-9]\d{9}$/.test(phone))
    errors.phone = "Enter a valid 10-digit Indian mobile number.";
  if (!EMAIL_RE.test(form.email.trim()))
    errors.email = "Enter a valid email address.";
  if (!form.category) errors.category = "Select your business category.";
  if (!form.websiteType) errors.websiteType = "Select the website type you need.";
  if (!form.packageInterest)
    errors.packageInterest = "Select the package you are interested in.";
  if (features.length === 0 && form.message.trim().length < 1) {
    errors.features = "Add at least one feature, or describe what you need.";
  }
  return errors;
}

export default function ContactForm({
  compact = false,
  defaultPackage = "",
}: {
  compact?: boolean;
  defaultPackage?: string;
}) {
  const uid = useId();
  const [form, setForm] = useState<FormState>({
    ...initialForm,
    packageInterest: defaultPackage,
  });
  const [features, setFeatures] = useState<string[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [message, setMessage] = useState("");
  const [reference, setReference] = useState("");
  const [notified, setNotified] = useState(false);
  const successRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!defaultPackage) return;
    const params = new URLSearchParams(window.location.search);
    const requested = params.get("package");
    if (requested && inquiryPackages.includes(requested)) {
      setForm((current) => ({ ...current, packageInterest: requested }));
    }
  }, [defaultPackage]);

  useEffect(() => {
    if (status === "success") {
      successRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, [status]);

  const update = (key: keyof FormState) => (
    event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => {
    setForm((current) => ({ ...current, [key]: event.target.value }));
    setErrors((current) => {
      if (!current[key]) return current;
      const next = { ...current };
      delete next[key];
      return next;
    });
  };

  const toggleFeature = (feature: string) => {
    setFeatures((current) =>
      current.includes(feature)
        ? current.filter((item) => item !== feature)
        : [...current, feature],
    );
    setErrors((current) => {
      if (!current.features) return current;
      const next = { ...current };
      delete next.features;
      return next;
    });
  };

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage("");

    const clientErrors = validate(form, features);
    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      const first = Object.keys(clientErrors)[0];
      document.getElementById(`${uid}-${first}`)?.focus();
      return;
    }

    setStatus("submitting");
    setErrors({});

    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          ...form,
          features: features.join(", "),
        }),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok || !data?.ok) {
        setStatus("error");
        setMessage(
          data?.message ||
            "Something went wrong while sending your inquiry. Please try again or message us on WhatsApp.",
        );
        if (data?.errors) setErrors(data.errors);
        return;
      }

      setReference(String(data.id));
      setNotified(Boolean(data.notified));
      setStatus("success");
      setForm(initialForm);
      setFeatures([]);
    } catch {
      setStatus("error");
      setMessage(
        "We could not reach the server. Check your connection and try again — or send us a WhatsApp message.",
      );
    }
  };

  if (status === "success") {
    return (
      <div
        ref={successRef}
        className="rounded-[22px] border border-line bg-cream p-7 md:p-9"
        role="status"
        aria-live="polite"
      >
        <span className="grid h-12 w-12 place-items-center rounded-full bg-lime text-ink">
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="m5 12.5 4.5 4.5L19 7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <h3 className="mt-5 font-display text-[22px] font-extrabold text-ink">
          Your inquiry has been received.
        </h3>
        <p className="mt-2 max-w-md text-[13.5px] leading-relaxed text-slate">
          Thank you. We will get back to you within one working day on the phone
          number and email you shared. Your reference number is{" "}
          <span className="font-mono text-[13px] font-bold text-ink">{reference}</span>.
        </p>
        <div className="mt-5 rounded-xl border border-line bg-paper p-4 text-[12.5px] leading-relaxed text-slate">
          <p className="font-semibold text-ink">What happens next</p>
          <ol className="mt-2 list-decimal space-y-1 pl-4">
            <li>We review your requirements and reply within one working day.</li>
            <li>You get a clear recommendation, scope and fixed price.</li>
            <li>If it fits, we share a start date and begin the design.</li>
          </ol>
          {!notified ? (
            <p className="mt-3 text-[11.5px] text-slate/70">
              Your inquiry is saved in our dashboard. If you need a faster
              reply, message us on WhatsApp with your reference number.
            </p>
          ) : null}
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={whatsappLink(
              `Hi WEB GROW INDIA, I just submitted inquiry ${reference}. Here is a bit more about my business:`,
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-dark"
          >
            Continue on WhatsApp
          </a>
          <button
            type="button"
            onClick={() => {
              setStatus("idle");
              setReference("");
            }}
            className="btn btn-outline"
          >
            Send another inquiry
          </button>
        </div>
      </div>
    );
  }

  const fieldError = (key: string) =>
    errors[key] ? (
      <p id={`${uid}-${key}-error`} className="error-text">
        {errors[key]}
      </p>
    ) : null;

  const invalid = (key: string) => (errors[key] ? true : undefined);
  const describedBy = (key: string) =>
    errors[key] ? `${uid}-${key}-error` : undefined;

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="rounded-[22px] border border-line bg-cream p-6 md:p-8"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="font-display text-[19px] font-extrabold text-ink">
            Tell us about your business
          </h3>
          <p className="mt-1 text-[12.5px] text-slate">
            Fields marked <span className="text-electric">*</span> are required.
          </p>
        </div>
        <span className="hidden rounded-full bg-paper px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-slate/70 ring-1 ring-line sm:block">
          Reply in 1 working day
        </span>
      </div>

      {status === "error" && message ? (
        <div
          role="alert"
          className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-[12.5px] leading-relaxed text-red-800"
        >
          {message}
        </div>
      ) : null}
      {errors.form ? (
        <div
          role="alert"
          className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-[12.5px] text-red-800"
        >
          {errors.form}
        </div>
      ) : null}

      <div className={`mt-6 grid gap-4 ${compact ? "" : "sm:grid-cols-2"}`}>
        <div>
          <label htmlFor={`${uid}-name`} className="label">
            Full name <span className="text-electric">*</span>
          </label>
          <input
            id={`${uid}-name`}
            name="name"
            type="text"
            autoComplete="name"
            className="field"
            placeholder="Your name"
            value={form.name}
            onChange={update("name")}
            aria-invalid={invalid("name")}
            aria-describedby={describedBy("name")}
            required
          />
          {fieldError("name")}
        </div>

        <div>
          <label htmlFor={`${uid}-business`} className="label">
            Business name <span className="text-electric">*</span>
          </label>
          <input
            id={`${uid}-business`}
            name="businessName"
            type="text"
            autoComplete="organization"
            className="field"
            placeholder="Your business or brand"
            value={form.businessName}
            onChange={update("businessName")}
            aria-invalid={invalid("businessName")}
            aria-describedby={describedBy("businessName")}
            required
          />
          {fieldError("businessName")}
        </div>

        <div>
          <label htmlFor={`${uid}-phone`} className="label">
            Mobile number <span className="text-electric">*</span>
          </label>
          <input
            id={`${uid}-phone`}
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            className="field"
            placeholder="+91 98765 43210"
            value={form.phone}
            onChange={update("phone")}
            aria-invalid={invalid("phone")}
            aria-describedby={describedBy("phone")}
            required
          />
          {fieldError("phone")}
        </div>

        <div>
          <label htmlFor={`${uid}-email`} className="label">
            Email address <span className="text-electric">*</span>
          </label>
          <input
            id={`${uid}-email`}
            name="email"
            type="email"
            autoComplete="email"
            className="field"
            placeholder="you@business.com"
            value={form.email}
            onChange={update("email")}
            aria-invalid={invalid("email")}
            aria-describedby={describedBy("email")}
            required
          />
          {fieldError("email")}
        </div>

        <div>
          <label htmlFor={`${uid}-category`} className="label">
            Business category <span className="text-electric">*</span>
          </label>
          <select
            id={`${uid}-category`}
            name="category"
            className="field"
            value={form.category}
            onChange={update("category")}
            aria-invalid={invalid("category")}
            aria-describedby={describedBy("category")}
            required
          >
            <option value="">Select your category</option>
            {industriesList.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
          {fieldError("category")}
        </div>

        <div>
          <label htmlFor={`${uid}-websiteType`} className="label">
            Website type <span className="text-electric">*</span>
          </label>
          <select
            id={`${uid}-websiteType`}
            name="websiteType"
            className="field"
            value={form.websiteType}
            onChange={update("websiteType")}
            aria-invalid={invalid("websiteType")}
            aria-describedby={describedBy("websiteType")}
            required
          >
            <option value="">Select website type</option>
            {websiteTypes.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
          {fieldError("websiteType")}
        </div>

        <div className={compact ? "" : "sm:col-span-2"}>
          <label htmlFor={`${uid}-packageInterest`} className="label">
            Preferred package <span className="text-electric">*</span>
          </label>
          <select
            id={`${uid}-packageInterest`}
            name="packageInterest"
            className="field"
            value={form.packageInterest}
            onChange={update("packageInterest")}
            aria-invalid={invalid("packageInterest")}
            aria-describedby={describedBy("packageInterest")}
            required
          >
            <option value="">Select a package</option>
            {inquiryPackages.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
          {fieldError("packageInterest")}
          {form.packageInterest === "" ? (
            <p className="mt-1.5 text-[11px] text-slate/70">
              Not sure? Choose &ldquo;Not sure yet&rdquo; — we will recommend one.
            </p>
          ) : null}
        </div>
      </div>

      <fieldset className="mt-5">
        <legend className="label">Required features</legend>
        <div className="flex flex-wrap gap-2">
          {featureOptions.map((feature) => {
            const selected = features.includes(feature);
            return (
              <button
                key={feature}
                type="button"
                onClick={() => toggleFeature(feature)}
                aria-pressed={selected}
                className={`rounded-full border px-3 py-1.5 text-[11.5px] font-semibold transition-colors ${
                  selected
                    ? "border-ink bg-ink text-white"
                    : "border-line bg-white text-charcoal/70 hover:border-ink/30"
                }`}
              >
                {selected ? "✓ " : ""}
                {feature}
              </button>
            );
          })}
        </div>
        {fieldError("features")}
      </fieldset>

      <div className="mt-5">
        <label htmlFor={`${uid}-message`} className="label">
          Additional message
        </label>
        <textarea
          id={`${uid}-message`}
          name="message"
          rows={compact ? 4 : 5}
          className="field resize-y"
          placeholder="Tell us about your business, the pages you need, reference websites you like, and your timeline."
          value={form.message}
          onChange={update("message")}
          maxLength={2000}
        />
        <div className="mt-1 flex justify-between text-[10.5px] text-slate/60">
          <span>Optional, but helps us quote accurately.</span>
          <span className="tabular">{form.message.length}/2000</span>
        </div>
      </div>

      <div aria-hidden="true" className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden">
        <label htmlFor={`${uid}-website`}>Leave this field empty</label>
        <input
          id={`${uid}-website`}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={update("website")}
        />
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="btn btn-primary w-full sm:w-auto disabled:cursor-not-allowed disabled:opacity-70"
        >
          {status === "submitting" ? (
            <>
              <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-ink/25 border-t-ink" />
              Sending inquiry…
            </>
          ) : (
            <>
              Send my inquiry
              <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
                <path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </>
          )}
        </button>
        <a
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-outline w-full sm:w-auto"
        >
          WhatsApp instead
        </a>
      </div>

      <p className="mt-4 text-[11px] leading-relaxed text-slate/70">
        Your inquiry is saved securely and used only to respond to you. Read our{" "}
        <Link href="/privacy" className="underline underline-offset-2 hover:text-ink">
          privacy policy
        </Link>
        .
      </p>
    </form>
  );
}
