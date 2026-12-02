"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { whatsappLink } from "@/lib/site";

const WEBSITE_TYPE_OPTIONS = [
  { value: "ecommerce", label: "E-commerce" },
  { value: "business", label: "Business" },
  { value: "other", label: "Other" },
];

const TYPE_MAP: Record<string, string> = {
  ecommerce: "E-commerce Website",
  business: "Business Website with Admin Dashboard",
  other: "Custom Website",
};

export default function EnquiryPopup({
  className = "ag-btn ag-btn-violet ag-btn-sm",
  label = "Enquiry now",
}: {
  className?: string;
  label?: string;
}) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    websiteType: "business",
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">(
    "idle",
  );
  const [message, setMessage] = useState("");

  const update = (key: keyof typeof form) => (
    event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    setForm((current) => ({ ...current, [key]: event.target.value }));
  };

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage("");
    setStatus("submitting");
    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          businessName: form.name,
          phone: form.phone,
          email: form.email,
          category: "Other / Not sure yet",
          websiteType: TYPE_MAP[form.websiteType],
          packageInterest: "Not sure yet",
          features: "",
          message: "",
        }),
      });
      const data = await response.json().catch(() => null);
      if (!response.ok || !data?.ok) {
        setStatus("error");
        setMessage(
          data?.message ||
            "Something went wrong. Please try again or message us on WhatsApp.",
        );
        return;
      }
      setStatus("success");
    } catch {
      setStatus("error");
      setMessage(
        "We could not reach the server. Check your connection or message us on WhatsApp.",
      );
    }
  };

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const reset = () => {
    setStatus("idle");
    setMessage("");
    setForm({ name: "", phone: "", email: "", websiteType: "business" });
  };

  return (
    <>
      <button
        type="button"
        className={className}
        onClick={() => {
          reset();
          setOpen(true);
        }}
      >
        {label}
      </button>

      {open && mounted
        ? createPortal(
            <div
              className="ag-modal-overlay"
          role="dialog"
          aria-modal="true"
          onClick={() => setOpen(false)}
        >
          <div className="ag-modal" onClick={(e) => e.stopPropagation()}>
            <div className="ag-modal-head">
              <h3>Enquiry now</h3>
              <button
                type="button"
                className="ag-modal-close"
                aria-label="Close"
                onClick={() => setOpen(false)}
              >
                ×
              </button>
            </div>

            {status === "success" ? (
              <div className="ag-modal-body">
                <p className="ag-modal-success">
                  Thank you! We will get back to you within one working day.
                </p>
                <div className="ag-modal-actions">
                  <a
                    href={whatsappLink(
                      "Hi WEB GROW INDIA, I just submitted an enquiry.",
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ag-btn ag-btn-violet w-full"
                  >
                    Continue on WhatsApp
                  </a>
                  <button
                    type="button"
                    className="ag-btn ag-btn-outline w-full"
                    onClick={() => setOpen(false)}
                  >
                    Close
                  </button>
                </div>
              </div>
            ) : (
              <form className="ag-modal-body" onSubmit={submit} noValidate>
                <div className="ag-modal-field">
                  <label htmlFor="enq-name">Name *</label>
                  <input
                    id="enq-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={update("name")}
                    placeholder="Your name"
                  />
                </div>
                <div className="ag-modal-field">
                  <label htmlFor="enq-phone">Phone No. *</label>
                  <input
                    id="enq-phone"
                    type="tel"
                    required
                    value={form.phone}
                    onChange={update("phone")}
                    placeholder="+91 98765 43210"
                  />
                </div>
                <div className="ag-modal-field">
                  <label htmlFor="enq-email">Email *</label>
                  <input
                    id="enq-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={update("email")}
                    placeholder="you@business.com"
                  />
                </div>
                <div className="ag-modal-field">
                  <label htmlFor="enq-type">Website type *</label>
                  <select
                    id="enq-type"
                    required
                    value={form.websiteType}
                    onChange={update("websiteType")}
                  >
                    {WEBSITE_TYPE_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                {status === "error" && message ? (
                  <p className="ag-modal-error">{message}</p>
                ) : null}

                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="ag-btn ag-btn-violet w-full disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {status === "submitting" ? "Sending…" : "Submit enquiry"}
                </button>

                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ag-btn ag-btn-outline w-full"
                >
                  WhatsApp us
                </a>
              </form>
            )}
          </div>
        </div>,
        document.body,
      )
        : null}
    </>
  );
}
