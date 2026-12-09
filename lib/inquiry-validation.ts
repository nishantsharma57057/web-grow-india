import { industriesList, inquiryPackages, websiteTypes } from "./site";

export type InquiryInput = {
  name: string;
  businessName: string;
  phone: string;
  email: string;
  category: string;
  websiteType: string;
  packageInterest: string;
  features: string;
  message: string;
};

export type ValidationResult =
  | { ok: true; data: InquiryInput }
  | { ok: false; errors: Record<string, string> };

const clean = (value: unknown, max = 2000): string => {
  if (typeof value !== "string") return "";
  return value
    .replace(/[\u0000-\u001f\u007f]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function normalizePhone(value: string): string {
  const digits = value.replace(/[^\d]/g, "");
  if (digits.length === 12 && digits.startsWith("91")) return digits.slice(2);
  if (digits.length === 11 && digits.startsWith("0")) return digits.slice(1);
  return digits;
}

export function validateInquiry(payload: unknown): ValidationResult {
  const body = (payload ?? {}) as Record<string, unknown>;
  const errors: Record<string, string> = {};

  const name = clean(body.name, 80);
  const businessName = clean(body.businessName, 100);
  const phoneRaw = clean(body.phone, 24);
  const email = clean(body.email, 160).toLowerCase();
  const category = clean(body.category, 80);
  const websiteType = clean(body.websiteType, 80);
  const packageInterest = clean(body.packageInterest, 80);
  const features = clean(body.features, 800);
  const message = clean(body.message, 2000);

  if (name.length < 2) errors.name = "Please enter your full name.";
  if (businessName.length > 0 && businessName.length < 2)
    errors.businessName = "Please check your business name.";

  const phone = normalizePhone(phoneRaw);
  if (!/^[6-9]\d{9}$/.test(phone))
    errors.phone = "Enter a valid 10-digit Indian mobile number.";

  if (!EMAIL_RE.test(email)) errors.email = "Enter a valid email address.";

  // The quick-enquiry form asks for the essentials only: name, phone and
  // email are required, the rest is optional and can be collected later.
  if (category.length > 0 && !industriesList.includes(category))
    errors.category = "Select your business category.";
  if (websiteType.length > 0 && !websiteTypes.includes(websiteType))
    errors.websiteType = "Select the type of website you need.";
  if (packageInterest.length > 0 && !inquiryPackages.includes(packageInterest))
    errors.packageInterest = "Select a package of interest.";

  if (clean(body.website, 50).length > 0) {
    // Honeypot field — bots fill it in.
    errors.form = "Your submission could not be processed.";
  }

  if (Object.keys(errors).length > 0) return { ok: false, errors };

  return {
    ok: true,
    data: {
      name,
      businessName,
      phone,
      email,
      category,
      websiteType,
      packageInterest,
      features,
      message,
    },
  };
}
