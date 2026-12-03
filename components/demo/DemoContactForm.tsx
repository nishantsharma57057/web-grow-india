"use client";

import { useState } from "react";

type Values = { name: string; phone: string; email: string; message: string };

export default function DemoContactForm({ serviceOptions }: { serviceOptions: string[] }) {
  const [values, setValues] = useState<Values>({
    name: "",
    phone: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [service, setService] = useState(serviceOptions[0] ?? "");

  const update =
    (key: keyof Values) =>
    (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setValues((current) => ({ ...current, [key]: event.target.value }));
      setErrors((current) => {
        if (!current[key]) return current;
        const next = { ...current };
        delete next[key];
        return next;
      });
    };

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const next: Record<string, string> = {};
    if (values.name.trim().length < 2) next.name = "Please enter your name.";
    if (!/^[6-9]\d{9}$/.test(values.phone.replace(/[^\d]/g, "").slice(-10)))
      next.phone = "Enter a valid 10-digit mobile number.";
    if (values.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email))
      next.email = "Enter a valid email address, or leave this blank.";
    if (Object.keys(next).length > 0) {
      setErrors(next);
      return;
    }
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div
        className="border p-6"
        style={{ borderColor: "var(--d-line)", background: "var(--d-surface)", borderRadius: "var(--d-radius)" }}
        role="status"
        aria-live="polite"
      >
        <span className="grid h-10 w-10 place-items-center rounded-full" style={{ background: "var(--d-accent)", color: "var(--d-accent-ink)" }}>
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="m5 12.5 4.5 4.5L19 7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <h3 className="mt-4 text-[18px]" style={{ fontFamily: "var(--d-display)", color: "var(--d-ink)" }}>
          Your details check out — nothing was sent.
        </h3>
        <p className="mt-2 text-[11.5px] leading-[1.8]" style={{ color: "var(--d-muted)" }}>
          This is a sample website, so the inquiry was not delivered. In the live
          version, {values.name.split(" ")[0] || "your"} inquiry would be saved in
          the admin dashboard and emailed to the business owner.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setValues({ name: "", phone: "", email: "", message: "" });
          }}
          className="mt-5 px-4 py-2 text-[10px] font-semibold"
          style={{ background: "var(--d-ink)", color: "var(--d-bg)", borderRadius: "var(--d-radius)" }}
        >
          Try the form again
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="border p-5 md:p-6"
      style={{ borderColor: "var(--d-line)", background: "var(--d-bg)", borderRadius: "var(--d-radius)" }}
    >
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-[16px]" style={{ fontFamily: "var(--d-display)", color: "var(--d-ink)" }}>
          Send an inquiry
        </h3>
        <span
          className="rounded-full px-2 py-1 text-[8.5px] font-bold uppercase tracking-[0.1em]"
          style={{ background: "var(--d-surface)", color: "var(--d-accent)" }}
        >
          Sample form
        </span>
      </div>

      <div className="mt-4 grid gap-3">
        <div>
          <label htmlFor="demo-name" className="mb-1 block text-[10px] font-semibold" style={{ color: "var(--d-ink)" }}>
            Your name
          </label>
          <input
            id="demo-name"
            className="demo-field"
            value={values.name}
            onChange={update("name")}
            aria-invalid={errors.name ? true : undefined}
            placeholder="Full name"
            autoComplete="name"
          />
          {errors.name ? <p className="mt-1 text-[10px]" style={{ color: "#b3402f" }}>{errors.name}</p> : null}
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label htmlFor="demo-phone" className="mb-1 block text-[10px] font-semibold" style={{ color: "var(--d-ink)" }}>
              Mobile
            </label>
            <input
              id="demo-phone"
              className="demo-field"
              value={values.phone}
              onChange={update("phone")}
              aria-invalid={errors.phone ? true : undefined}
              placeholder="98765 43210"
              inputMode="tel"
              autoComplete="tel"
            />
            {errors.phone ? <p className="mt-1 text-[10px]" style={{ color: "#b3402f" }}>{errors.phone}</p> : null}
          </div>
          <div>
            <label htmlFor="demo-email" className="mb-1 block text-[10px] font-semibold" style={{ color: "var(--d-ink)" }}>
              Email
            </label>
            <input
              id="demo-email"
              className="demo-field"
              value={values.email}
              onChange={update("email")}
              aria-invalid={errors.email ? true : undefined}
              placeholder="you@email.com"
              type="email"
              autoComplete="email"
            />
            {errors.email ? <p className="mt-1 text-[10px]" style={{ color: "#b3402f" }}>{errors.email}</p> : null}
          </div>
        </div>

        <div>
          <label htmlFor="demo-service" className="mb-1 block text-[10px] font-semibold" style={{ color: "var(--d-ink)" }}>
            Interested in
          </label>
          <select
            id="demo-service"
            className="demo-field"
            value={service}
            onChange={(event) => setService(event.target.value)}
          >
            {serviceOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="demo-message" className="mb-1 block text-[10px] font-semibold" style={{ color: "var(--d-ink)" }}>
            Message
          </label>
          <textarea
            id="demo-message"
            className="demo-field resize-y"
            rows={3}
            value={values.message}
            onChange={update("message")}
            placeholder="Tell us what you need and your preferred dates."
          />
        </div>
      </div>

      <button
        type="submit"
        className="mt-4 w-full py-3 text-[10.5px] font-semibold"
        style={{ background: "var(--d-accent)", color: "var(--d-accent-ink)", borderRadius: "var(--d-radius)" }}
      >
        Submit inquiry
      </button>
      <p className="mt-2.5 text-[9px] leading-relaxed" style={{ color: "var(--d-muted)" }}>
        Sample only — this form validates input but does not send or store
        anything. Live websites save every inquiry to the admin dashboard.
      </p>
    </form>
  );
}
