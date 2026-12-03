/**
 * Client testimonials.
 *
 * Only add REAL testimonials here, with the client's written permission.
 * While this array is empty, the website shows clearly labelled placeholder
 * slots instead of invented reviews.
 *
 * Example:
 * {
 *   quote: "PASKX rebuilt our website and…",
 *   name: "Jane Smith",
 *   role: "Owner",
 *   company: "Smith & Co",
 *   service: "Professional Website",
 * }
 */
export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  company: string;
  service?: string;
};

export const testimonials: Testimonial[] = [];
