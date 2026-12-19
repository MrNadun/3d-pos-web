/**
 * Single source of truth for public contact and demo destinations.
 *
 * The number below is the one already used by the primary WhatsApp CTAs
 * (WhatsApp float, pricing and demo requests). Confirm it with the business
 * before publishing so the footer, legal pages and every CTA stay aligned.
 */
export const SITE = {
  brandName: "ZyphraPOS",
  supportEmail: "hello@zyphrapos.lk",
  phoneDisplay: "+94 76 040 5102",
  phoneE164: "+94760405102",
  whatsappNumber: "94760405102",
  demoUrl: "https://zyphra-pos-demo.vercel.app/",
  demoMessage: "Hi! I'd like to book a free demo of ZyphraPOS for my business.",
} as const;

export function whatsappHref(message: string = SITE.demoMessage) {
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
