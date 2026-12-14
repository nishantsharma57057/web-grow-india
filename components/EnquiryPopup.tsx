"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { whatsappLink } from "@/lib/site";

const WEBSITE_TYPE_OPTIONS = [
  { value: "basic", label: "Five-page website" },
  { value: "ecommerce", label: "E-commerce" },
  { value: "business", label: "Website with admin dashboard" },
  { value: "other", label: "Other" },
];

const TYPE_MAP: Record<string, string> = {
  basic: "Basic 5-page Website",
  ecommerce: "E-commerce Website",
  business: "Business Website with Admin Dashboard",
  other: "Custom Website",
};

export default function EnquiryPopup({
  className = "ag-btn ag-btn-violet ag-btn-sm",
  label = "Enquiry now",
  brief = "",
}: {
  className?: string;
  label?: string;
  brief?: string;
}) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    websiteType: "basic",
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
          businessName: "",
          phone: form.phone,
          email: form.email,
          category: "Other / Not sure yet",
          websiteType: TYPE_MAP[form.websiteType],
          packageInterest: "Not sure yet",
          features: "",
          message: brief,
        }),
      });
      const data = await response.json().catch(() => null);
      if (!response.ok || !data?.ok) {
        setStatus("error");
        setMessage(
          Object.values(data?.errors ?? {}).join(" ") || data?.message ||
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
    const previous = document.activeElement;
    const page = document.querySelector<HTMLElement>(".ag");
    if (page) page.inert = true;
    document.querySelector<HTMLElement>(".ag-modal-close")?.focus();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      if (page) page.inert = false;
      if (previous instanceof HTMLElement) previous.focus({ preventScroll: true });
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const reset = () => {
    setStatus("idle");
    setMessage("");
    setForm({ name: "", phone: "", email: "", websiteType: "basic" });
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
          role="dialog" aria-label="Website enquiry"
          aria-modal="true"
          onClick={() => setOpen(false)}
        >
          <div className="ag-modal" onClick={(e) => e.stopPropagation()}>
            <div className="ag-modal-head">
              <h3>{brief || "Enquiry now"}</h3>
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
                <p role="status" className="ag-modal-success">
                  Thank you! We will get back to you.
                </p>
                <div className="ag-modal-actions">
                  <a
                    href={whatsappLink(
                      "Hi Grow Online India, I just submitted an enquiry.",
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ag-btn ag-btn-whatsapp w-full"
                  >
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.52-8.413" />
                    </svg>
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
              <form className="ag-modal-body" onSubmit={submit}>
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
                    placeholder="10-digit mobile number"
                  />
                </div>
                <div className="ag-modal-field">
                  <label htmlFor="enq-email">Email (optional)</label>
                  <input
                    id="enq-email"
                    type="email" autoComplete="email"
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
                  <p role="alert" className="ag-modal-error">{message}</p>
                ) : null}

                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="ag-btn ag-btn-violet w-full disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {status === "submitting" ? "Sending…" : "Submit enquiry"}
                </button>

                <a
                  href={whatsappLink(brief ? `Hi Grow Online India, I am interested in ${brief}.` : undefined)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ag-btn ag-btn-whatsapp w-full"
                >
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.52-8.413" />
                  </svg>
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
