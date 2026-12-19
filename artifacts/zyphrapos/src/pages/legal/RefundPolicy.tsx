import {
  LegalCallout,
  LegalPageLayout,
  LegalSection,
  Placeholder,
  type LegalSectionMeta,
} from "@/components/legal/LegalPageLayout";
import { LEGAL } from "@/lib/legal-config";

const SECTIONS: LegalSectionMeta[] = [
  { id: "overview", title: "1. Overview" },
  { id: "before-subscribing", title: "2. Before you subscribe" },
  { id: "free-plan", title: "3. Free Startup plan" },
  { id: "installation-fees", title: "4. Installation and onboarding fees" },
  { id: "subscription-fees", title: "5. Subscription fees" },
  { id: "add-ons", title: "6. Add-ons and integrations" },
  { id: "incorrect-charges", title: "7. Duplicate or incorrect charges" },
  { id: "how-to-request", title: "8. How to request a refund or cancellation" },
  { id: "processing", title: "9. How we process refunds" },
  { id: "chargebacks", title: "10. Chargebacks" },
  { id: "service-failure", title: "11. Service failures" },
  { id: "statutory-rights", title: "12. Your statutory rights" },
  { id: "changes", title: "13. Changes to this policy" },
  { id: "contact", title: "14. Contact" },
];

export default function RefundPolicy() {
  return (
    <LegalPageLayout
      title="Refund & Cancellation Policy"
      description="How cancellations, refunds, installation fees, subscription fees and incorrect charges are handled for ZyphraPOS services."
      path="/refund-policy"
      summary={
        <>
          This policy explains when and how you can cancel a subscription or
          request a refund from {LEGAL.legalEntityName} (&ldquo;
          {LEGAL.brandName}&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo; or
          &ldquo;our&rdquo;). It applies to plans, installation services,
          add-ons and other paid services, and should be read with our Terms
          &amp; Conditions.
        </>
      }
      effectiveDate={LEGAL.effectiveDate}
      lastUpdated={LEGAL.lastUpdated}
      sections={SECTIONS}
    >
      <LegalSection id="overview" title="1. Overview">
        <p>
          We want you to be confident before you subscribe. Because the Service
          includes setup work, configuration and third-party costs, refunds are
          not automatic. This policy sets out clear rules so you know what to
          expect. Where the law gives you rights that are more generous than this
          policy, those rights apply.
        </p>
        <p>
          Key terms used here have the same meaning as in our Terms &amp;
          Conditions. Fees are stated in Sri Lankan Rupees and exclude applicable
          taxes unless stated otherwise.
        </p>
      </LegalSection>

      <LegalSection id="before-subscribing" title="2. Before you subscribe">
        <p>
          We encourage you to use a demo, ask questions and confirm that the
          plan, add-ons and integrations meet your needs before paying. Our team
          can explain what is included, what is not, and any setup requirements.
        </p>
        <p>
          You are responsible for checking that your hardware, internet
          connection, devices and third-party accounts meet the requirements we
          describe. Refunds are not available simply because you did not use a
          feature or because your business preferences changed, except where
          stated below or required by law.
        </p>
      </LegalSection>

      <LegalSection id="free-plan" title="3. Free Startup plan">
        <p>
          The Startup plan is free and does not require a paid subscription.
          There is nothing to refund for the plan itself. You remain responsible
          for any optional paid add-ons, third-party charges or services you
          separately purchase.
        </p>
      </LegalSection>

      <LegalSection id="installation-fees" title="4. Installation and onboarding fees">
        <p>
          Installation and onboarding are one-time services that involve staff
          time, configuration and, in some cases, third-party costs. Our rules
          are:
        </p>
        <ul>
          <li>
            <strong>Before work begins.</strong> If you cancel before we have
            started installation or onboarding, you are entitled to a refund of
            the installation fee, less any non-refundable third-party costs we
            have already incurred on your instruction.
          </li>
          <li>
            <strong>After work begins.</strong> Once installation or onboarding
            has started, the installation fee is non-refundable, except where the
            Service is not delivered as agreed or the law requires a refund.
          </li>
          <li>
            <strong>Delays caused by you.</strong> If installation cannot proceed
            because you do not provide required access, information or a
            responsible contact, the fee remains payable and any rescheduling may
            attract additional charges at our then-current rates.
          </li>
          <li>
            <strong>Our cancellation.</strong> If we cancel installation for
            reasons within our control and cannot deliver it, we will refund the
            unused portion of the installation fee or offer a reasonable
            alternative.
          </li>
        </ul>
      </LegalSection>

      <LegalSection id="subscription-fees" title="5. Subscription fees">
        <p>
          Subscription fees are charged in advance for the Subscription Term
          stated in your quotation or invoice. Unless your quotation says
          otherwise, our rules are:
        </p>
        <ul>
          <li>
            <strong>New paid subscriptions.</strong> If you cancel within{" "}
            {LEGAL.refund.cancellationWindowDays} days of your first paid invoice
            and before you have made substantial use of the Service, you may
            request a refund of prepaid subscription fees for the unused full
            months. Installation fees are governed by section 4.
          </li>
          <li>
            <strong>After the cancellation window.</strong> You may cancel before
            your next renewal. Cancellation stops future charges but does not
            refund fees already paid for the current Subscription Term. You will
            continue to have access until the end of the period you have paid for,
            unless we terminate earlier for breach.
          </li>
          <li>
            <strong>Partial months.</strong> We do not provide pro-rata refunds or
            credits for partial months, unused features, unused users or
            downgrades, except where required by law or expressly agreed in
            writing.
          </li>
          <li>
            <strong>Annual or multi-month terms.</strong> Where you purchase a
            discounted annual or multi-month term, the cancellation window applies
            to the initial purchase only. Refunds after that window are at our
            discretion unless required by law.
          </li>
        </ul>
      </LegalSection>

      <LegalSection id="add-ons" title="6. Add-ons and integrations">
        <p>
          Add-ons, setup services, integrations, training and custom work are
          generally non-refundable once they have been delivered, configured or
          activated, because the work and third-party costs have already been
          incurred.
        </p>
        <p>
          If an add-on has not been activated or delivered, you may request a
          refund within{" "}
          {LEGAL.refund.installationWindowDays} days of purchase, less any
          non-refundable third-party charges. Recurring add-ons (such as extra
          users) can be removed for future billing periods but are not refunded
          for the current period.
        </p>
      </LegalSection>

      <LegalSection id="incorrect-charges" title="7. Duplicate or incorrect charges">
        <p>
          If you believe you have been charged incorrectly, charged twice, or
          charged after a valid cancellation, contact us within 30 days of the
          charge with the invoice number, payment reference and details. We will
          investigate and, where we confirm an error, refund the incorrect amount
          to the original payment method or apply it as a credit at your choice.
        </p>
      </LegalSection>

      <LegalSection id="how-to-request" title="8. How to request a refund or cancellation">
        <p>To request a refund or cancel, contact us using the details below and include:</p>
        <ul>
          <li>your business name and account or invoice number;</li>
          <li>the plan, add-on or charge concerned;</li>
          <li>the reason for the request and the date of payment; and</li>
          <li>any supporting information, such as a receipt or screenshot.</li>
        </ul>
        <p>
          Email{" "}
          <a href={`mailto:${LEGAL.supportEmail}`}>{LEGAL.supportEmail}</a> or
          message {LEGAL.contactNumber} on WhatsApp. We may ask for additional
          information to verify your identity and authority to act for the
          business. A cancellation is effective when we confirm it in writing; it
          does not take effect merely because you stop using the Service.
        </p>
      </LegalSection>

      <LegalSection id="processing" title="9. How we process refunds">
        <p>
          We will review requests in good faith and respond within a reasonable
          period. Approved refunds are normally processed within{" "}
          {LEGAL.refund.refundProcessingDays} days of approval, to the original
          payment method where possible. Bank or payment-provider processing times
          and charges may apply and are outside our control.
        </p>
        <p>
          Where a refund is not possible to the original method, we may offer a
          credit or another reasonable method. Refunds are made in Sri Lankan
          Rupees, and we are not responsible for exchange-rate differences or
          fees charged by your bank.
        </p>
      </LegalSection>

      <LegalSection id="chargebacks" title="10. Chargebacks">
        <p>
          Please contact us before initiating a chargeback or payment dispute so
          we can try to resolve the issue quickly. If you initiate a chargeback,
          we may suspend the Service while the dispute is investigated. You remain
          responsible for charges that are valid under these Terms, and we may
          recover reasonable costs associated with a chargeback that is not upheld.
        </p>
      </LegalSection>

      <LegalSection id="service-failure" title="11. Service failures">
        <p>
          If the Service fails to materially conform to what we agreed and we
          cannot fix the failure within a reasonable time, you may be entitled to
          a refund of prepaid fees for the affected period or to terminate the
          affected subscription. We will act reasonably and may offer a repair,
          workaround, service credit or refund depending on the circumstances.
        </p>
        <p>
          This does not apply where the failure is caused by your equipment,
          network, configuration, third-party services, misuse, or events outside
          our reasonable control.
        </p>
      </LegalSection>

      <LegalSection id="statutory-rights" title="12. Your statutory rights">
        <p>
          Nothing in this policy excludes or limits rights you have under the
          Consumer Affairs Authority Act, No. 9 of 2003, the Electronic
          Transactions Act, No. 19 of 2006, or other applicable law. If a
          provision of this policy conflicts with a mandatory statutory right,
          the statutory right prevails.
        </p>
        <p>
          If you are a consumer and believe your rights have not been honoured,
          you may contact the Consumer Affairs Authority of Sri Lanka. Business
          customers may also have rights under the terms of their agreement.
        </p>
        <LegalCallout title="Consumer Affairs Authority of Sri Lanka">
          <p>
            Contact details: {LEGAL.consumerAuthorityContact}
          </p>
        </LegalCallout>
      </LegalSection>

      <LegalSection id="changes" title="13. Changes to this policy">
        <p>
          We may update this policy from time to time. The version in effect at
          the time of your purchase governs that purchase, unless a later version
          is required by law. We will post the updated policy on this page and
          update the effective and last-updated dates. Material changes will be
          notified where practicable.
        </p>
      </LegalSection>

      <LegalSection id="contact" title="14. Contact">
        <p>
          {LEGAL.legalEntityName}
          <br />
          {LEGAL.businessAddress}
          <br />
          Email: <a href={`mailto:${LEGAL.supportEmail}`}>{LEGAL.supportEmail}</a>
          <br />
          Telephone / WhatsApp: {LEGAL.contactNumber}
          <br />
          Company registration: {LEGAL.companyRegistrationNumber}
        </p>
        <LegalCallout title="Document status">
          <p>
            This Refund &amp; Cancellation Policy is an implementation draft
            prepared for {LEGAL.legalEntityName}. Cancellation windows, processing
            times and contact details marked with{" "}
            <Placeholder>[PLACEHOLDERS]</Placeholder> must be confirmed by the
            business owner and reviewed by a qualified Sri Lankan legal
            professional before publication.
          </p>
        </LegalCallout>
      </LegalSection>
    </LegalPageLayout>
  );
}
