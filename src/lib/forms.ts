/**
 * Shared form definitions and validation used by both the client forms and
 * the API route, so rules are identical on both sides.
 */
export type EnquiryType = "contact" | "quote" | "service";

export type EnquiryPayload = {
  type: EnquiryType;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  website?: string;
  service?: string;
  package?: string;
  budget?: string;
  timeline?: string;
  message: string;
  consent: boolean;
  /** Honeypot — must be empty */
  company_url?: string;
  /** Page the form was submitted from */
  source?: string;
};

export type FieldErrors = Partial<Record<keyof EnquiryPayload, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function isValidEmail(email: string) {
  return EMAIL_RE.test(email.trim());
}

const MAX = { name: 100, email: 200, phone: 40, company: 150, website: 200, short: 120, message: 5000 };

export function validateEnquiry(input: Partial<EnquiryPayload>): {
  data?: EnquiryPayload;
  errors: FieldErrors;
} {
  const errors: FieldErrors = {};
  const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

  const type: EnquiryType =
    input.type === "quote" || input.type === "service" ? input.type : "contact";
  const name = str(input.name, MAX.name);
  const email = str(input.email, MAX.email);
  const message = str(input.message, MAX.message);

  if (name.length < 2) errors.name = "Please enter your name.";
  if (!email) errors.email = "Please enter your email address.";
  else if (!isValidEmail(email)) errors.email = "Please enter a valid email address.";
  if (message.length < 10)
    errors.message = "Please tell us a little more (at least 10 characters).";
  if (input.consent !== true)
    errors.consent = "Please confirm you agree to us contacting you about your enquiry.";
  if (type === "quote" && !str(input.service, MAX.short) && !str(input.package, MAX.short))
    errors.service = "Please choose a service or package.";

  if (Object.keys(errors).length) return { errors };

  return {
    errors,
    data: {
      type,
      name,
      email,
      message,
      consent: true,
      phone: str(input.phone, MAX.phone),
      company: str(input.company, MAX.company),
      website: str(input.website, MAX.website),
      service: str(input.service, MAX.short),
      package: str(input.package, MAX.short),
      budget: str(input.budget, MAX.short),
      timeline: str(input.timeline, MAX.short),
      source: str(input.source, MAX.short),
      company_url: str(input.company_url, MAX.short),
    },
  };
}

export const serviceOptions = [
  "Digital Marketing",
  "Social Media Management",
  "Paid Advertising / Google Ads",
  "SEO Services",
  "Local SEO",
  "SEO Audit",
  "Website Development",
  "Shopify / E-commerce",
  "Website Redesign",
  "Website Maintenance",
  "Not sure yet — I'd like advice",
];

export const budgetOptions = [
  "Under £250",
  "£250 – £500",
  "£500 – £1,000",
  "£1,000 – £2,500",
  "£2,500+",
  "Monthly: under £100",
  "Monthly: £100 – £300",
  "Monthly: £300+",
  "Not sure yet",
];

export const timelineOptions = [
  "As soon as possible",
  "Within 1 month",
  "1 – 3 months",
  "Just researching",
];
