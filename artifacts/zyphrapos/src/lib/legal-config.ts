import { SITE } from "./site-config";

/**
 * Central place for all business, contact and policy metadata used by the
 * legal pages. Replace the bracketed placeholders with verified details
 * before publishing. Keeping them here means the policies can be updated
 * without touching the page copy.
 */
export const LEGAL = {
  brandName: SITE.brandName,
  productName: SITE.brandName,
  legalEntityName: "[LEGAL BUSINESS NAME]",
  businessAddress: "[BUSINESS ADDRESS]",
  companyRegistrationNumber: "[COMPANY REGISTRATION NUMBER]",
  supportEmail: SITE.supportEmail,
  privacyEmail: SITE.supportEmail,
  contactNumber: SITE.phoneDisplay,
  dpoContact: "[DATA PROTECTION OFFICER NAME AND CONTACT]",
  effectiveDate: "[POLICY EFFECTIVE DATE]",
  lastUpdated: "[POLICY LAST UPDATED DATE]",
  jurisdiction: "Sri Lanka",
  governingCourts: "courts of Colombo, Sri Lanka",
  hostingProviders: "[HOSTING AND INFRASTRUCTURE PROVIDERS]",
  dataLocations: "[DATA STORAGE LOCATION(S)]",
  retentionPeriods: "[DATA RETENTION PERIODS]",
  incidentResponse: "[INCIDENT RESPONSE AND BREACH NOTIFICATION PROCEDURES]",
  paymentTermDays: "[PAYMENT TERM IN DAYS]",
  latePaymentFee: "[LATE PAYMENT FEE]",
  supportHours: "[SUPPORT HOURS AND CHANNELS]",
  consumerAuthorityContact:
    "Consumer Affairs Authority, Colombo, Sri Lanka — [CONTACT DETAILS]",
  /** Commercial windows that must be confirmed by the business owner. */
  refund: {
    cancellationWindowDays: "[CANCELLATION WINDOW IN DAYS]",
    installationWindowDays: "[ADD-ON REQUEST WINDOW IN DAYS]",
    exportWindowDays: "[DATA EXPORT WINDOW IN DAYS]",
    refundProcessingDays: "[REFUND PROCESSING TIME IN DAYS]",
  },
  dataProtectionOfficerNote:
    "We will appoint or confirm a Data Protection Officer where the Personal Data Protection Act, No. 9 of 2022 (as amended) requires one.",
} as const;

export type LegalConfig = typeof LEGAL;

export interface LegalLink {
  label: string;
  href: string;
  description: string;
}

export const LEGAL_LINKS: LegalLink[] = [
  {
    label: "Privacy Policy",
    href: "/privacy-policy",
    description: "How we collect, use, store and protect personal data.",
  },
  {
    label: "Terms & Conditions",
    href: "/terms",
    description: "The rules that apply to your use of ZyphraPOS.",
  },
  {
    label: "Refund & Cancellation Policy",
    href: "/refund-policy",
    description: "Billing, cancellations, refunds and service issues.",
  },
];
