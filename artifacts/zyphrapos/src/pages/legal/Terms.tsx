import {
  LegalCallout,
  LegalPageLayout,
  LegalSection,
  Placeholder,
  type LegalSectionMeta,
} from "@/components/legal/LegalPageLayout";
import { LEGAL } from "@/lib/legal-config";

const SECTIONS: LegalSectionMeta[] = [
  { id: "about", title: "1. About these terms" },
  { id: "definitions", title: "2. Definitions" },
  { id: "eligibility", title: "3. Eligibility and authority" },
  { id: "the-service", title: "4. The service" },
  { id: "accounts", title: "5. Accounts and security" },
  { id: "acceptable-use", title: "6. Acceptable use" },
  { id: "business-data", title: "7. Business data and your customers" },
  { id: "fees", title: "8. Plans, fees and billing" },
  { id: "payment", title: "9. Quotations, invoices and payment" },
  { id: "taxes", title: "10. Taxes" },
  { id: "installation", title: "11. Installation and onboarding" },
  { id: "integrations", title: "12. Third-party integrations" },
  { id: "ai", title: "13. AI features" },
  { id: "ip", title: "14. Intellectual property" },
  { id: "confidentiality", title: "15. Confidentiality" },
  { id: "availability", title: "16. Availability and support" },
  { id: "disclaimers", title: "17. Disclaimers" },
  { id: "liability", title: "18. Limitation of liability" },
  { id: "indemnity", title: "19. Indemnity" },
  { id: "termination", title: "20. Suspension and termination" },
  { id: "changes", title: "21. Changes to these terms" },
  { id: "law", title: "22. Governing law and disputes" },
  { id: "general", title: "23. General" },
  { id: "contact", title: "24. Contact" },
];

export default function Terms() {
  return (
    <LegalPageLayout
      title="Terms & Conditions"
      description="The agreement governing your use of ZyphraPOS point-of-sale and business-management services, including plans, fees, acceptable use and liability."
      path="/terms"
      summary={
        <>
          These Terms &amp; Conditions (the &ldquo;Terms&rdquo;) form a legal
          agreement between {LEGAL.legalEntityName} (&ldquo;
          {LEGAL.brandName}&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo; or
          &ldquo;our&rdquo;) and the business or person using our services
          (&ldquo;you&rdquo; or &ldquo;Customer&rdquo;). Please read them
          carefully before subscribing to or using the platform.
        </>
      }
      effectiveDate={LEGAL.effectiveDate}
      lastUpdated={LEGAL.lastUpdated}
      sections={SECTIONS}
    >
      <LegalSection id="about" title="1. About these terms">
        <p>
          These Terms govern your access to and use of the {LEGAL.brandName}{" "}
          website, point-of-sale and business-management platform, mobile or web
          applications, integrations, add-ons, support and related services
          (together, the &ldquo;Service&rdquo;).
        </p>
        <p>
          By requesting a quotation, placing an order, paying an invoice,
          creating an account, or using the Service, you agree to these Terms. If
          you do not agree, do not use the Service. If you are agreeing on behalf
          of a business, you confirm that you have authority to bind that
          business.
        </p>
        <p>
          These Terms are to be read together with our Privacy Policy and Refund
          &amp; Cancellation Policy, and with any quotation, order form, service
          agreement or add-on terms we provide. If there is a conflict, the
          specific document controls for the relevant subject matter, followed by
          these Terms.
        </p>
      </LegalSection>

      <LegalSection id="definitions" title="2. Definitions">
        <ul>
          <li>
            <strong>&ldquo;Account&rdquo;</strong> means the account created for
            a business to access the Service.
          </li>
          <li>
            <strong>&ldquo;Authorised User&rdquo;</strong> means an individual
            the Customer permits to use the Service under its Account.
          </li>
          <li>
            <strong>&ldquo;Business Data&rdquo;</strong> means data, records and
            content the Customer or its Authorised Users enter into, upload to,
            or connect to the Service, including customer, employee, product,
            transaction and billing data.
          </li>
          <li>
            <strong>&ldquo;Add-on&rdquo;</strong> means an optional feature,
            integration or service purchased in addition to a plan.
          </li>
          <li>
            <strong>&ldquo;Subscription Term&rdquo;</strong> means the period for
            which you have paid or agreed to pay for the Service, as stated in
            your quotation or invoice.
          </li>
        </ul>
      </LegalSection>

      <LegalSection id="eligibility" title="3. Eligibility and authority">
        <p>
          The Service is intended for businesses and their personnel. By using
          it, you confirm that you are at least 18 years old, have legal capacity
          to enter into a contract, and are authorised to act for the business you
          represent. You must provide accurate, current and complete information
          when registering and keep it up to date.
        </p>
      </LegalSection>

      <LegalSection id="the-service" title="4. The service">
        <p>
          {LEGAL.brandName} provides tools for point of sale, invoicing,
          inventory, customer and credit management, reporting, messaging
          integrations and related business operations, with optional AI-assisted
          insights. The exact features available depend on your plan, add-ons and
          configuration.
        </p>
        <p>
          We may add, modify, deprecate or withdraw features from time to time.
          We will use reasonable efforts to give notice of material changes that
          adversely affect paid features. We do not guarantee that any particular
          feature will remain available indefinitely, except where expressly
          agreed in writing.
        </p>
        <p>
          The Service is a business tool. You are responsible for your business
          decisions, records, pricing, stock, tax treatment and compliance. The
          Service does not replace professional accounting, tax, legal or
          financial advice.
        </p>
      </LegalSection>

      <LegalSection id="accounts" title="5. Accounts and security">
        <ul>
          <li>
            You must provide accurate account and business details and keep them
            current.
          </li>
          <li>
            You are responsible for all activity under your Account and for
            keeping credentials confidential.
          </li>
          <li>
            You must promptly notify us of unauthorised access, suspected
            compromise, or any security incident affecting your Account.
          </li>
          <li>
            You control which Authorised Users have access and what permissions
            they hold. You are responsible for their use of the Service and for
            removing access when it is no longer needed.
          </li>
          <li>
            We may suspend an Account where we reasonably believe there is a
            security risk, unlawful use, or a breach of these Terms.
          </li>
        </ul>
      </LegalSection>

      <LegalSection id="acceptable-use" title="6. Acceptable use">
        <p>You must not, and must not permit anyone to:</p>
        <ul>
          <li>
            use the Service for unlawful, fraudulent, deceptive or infringing
            purposes, or in breach of any applicable law or third-party terms;
          </li>
          <li>
            send spam, unsolicited marketing, or messages that breach WhatsApp,
            Meta or other provider policies, or applicable marketing and
            electronic-communications laws;
          </li>
          <li>
            upload or transmit malware, or attempt to gain unauthorised access to
            the Service, other accounts, networks or systems;
          </li>
          <li>
            probe, scan, penetrate, overload, disrupt or reverse engineer the
            Service, except as permitted by law;
          </li>
          <li>
            copy, resell, sublicense, rent, lease or provide the Service to third
            parties except as expressly permitted;
          </li>
          <li>
            remove or obscure proprietary notices, or use the Service to build a
            competing product;
          </li>
          <li>
            submit sensitive personal data, illegal content, or content you do
            not have the right to share;
          </li>
          <li>
            use the Service in a way that harms minors or violates the rights of
            others.
          </li>
        </ul>
      </LegalSection>

      <LegalSection id="business-data" title="7. Business data and your customers">
        <p>
          You own your Business Data. You grant us a limited, non-exclusive
          licence to host, store, process, transmit, back up and display Business
          Data solely to provide, secure, support and improve the Service, and as
          otherwise permitted by these Terms and our Privacy Policy.
        </p>
        <p>
          You are responsible for the accuracy, quality and legality of Business
          Data, for obtaining any necessary consents and permissions from your
          customers, employees and suppliers, and for providing required privacy
          notices. You must not instruct us to process data in a way that
          breaches applicable law.
        </p>
        <p>
          Where you process personal data through the Service, you are the
          controller and we act as your processor, as described in our Privacy
          Policy. You must ensure you have a lawful basis for the processing and
          comply with the Personal Data Protection Act, No. 9 of 2022 (as
          amended).
        </p>
      </LegalSection>

      <LegalSection id="fees" title="8. Plans, fees and billing">
        <p>
          Fees depend on the plan and add-ons you select, as quoted to you and as
          advertised on our pricing page at the time of purchase. Our current
          published plans are summarised below. Prices are in Sri Lankan Rupees
          and exclude applicable taxes unless stated otherwise.
        </p>

        <div className="overflow-x-auto">
          <table>
            <thead>
              <tr>
                <th>Plan</th>
                <th>Monthly fee</th>
                <th>One-time installation</th>
                <th>Users</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Startup (Free)</td>
                <td>LKR 0</td>
                <td>None</td>
                <td>1</td>
              </tr>
              <tr>
                <td>Basic</td>
                <td>LKR 2,500</td>
                <td>LKR 8,000</td>
                <td>1</td>
              </tr>
              <tr>
                <td>Professional</td>
                <td>LKR 4,500</td>
                <td>LKR 20,000</td>
                <td>Up to 5</td>
              </tr>
              <tr>
                <td>Enterprise</td>
                <td>LKR 10,000</td>
                <td>LKR 35,000</td>
                <td>Unlimited</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p>
          Optional add-ons include one-time setup services and recurring items,
          such as an extra user at LKR 500 per user per month. Current one-time
          add-ons range from LKR 2,400 to LKR 15,000 depending on the add-on. The
          prices, inclusions and billing frequency shown on our pricing page or in
          your quotation at the time of purchase apply.
        </p>
        <p>
          We may change our prices from time to time. We will give reasonable
          advance notice of price increases that affect your existing
          subscription, and the new price will apply from your next renewal unless
          you cancel before then. Promotional or discounted pricing applies only
          for the stated period and conditions.
        </p>
        <p>
          Unless your quotation or invoice states otherwise, subscriptions are
          billed in advance for the agreed Subscription Term. Add-on setup fees
          are generally charged once. Fees are non-refundable except as required
          by law or as stated in our Refund &amp; Cancellation Policy.
        </p>
      </LegalSection>

      <LegalSection id="payment" title="9. Quotations, invoices and payment">
        <p>
          {LEGAL.brandName} currently sells through direct quotations rather than
          an automated online checkout. A quotation is an offer valid for the
          period stated in it, or for 7 days if no period is stated, and is
          subject to availability and confirmation.
        </p>
        <p>
          A contract is formed when we confirm your order and either you pay the
          applicable invoice or we provide access to the Service, whichever
          happens first. We may decline or cancel an order where information is
          inaccurate, the order appears fraudulent, or we cannot provide the
          Service.
        </p>
        <p>
          Accepted payment methods and bank details are stated on the invoice or
          provided by our team. Unless stated otherwise, invoices are payable
          within {LEGAL.paymentTermDays} days of the invoice date. You are
          responsible for bank charges on your side.
        </p>
        <p>
          Overdue amounts may attract a late fee of{" "}
          {LEGAL.latePaymentFee} or the maximum permitted by law, and we may
          suspend the Service after giving notice. You remain liable for fees for
          the agreed Subscription Term. If you believe an invoice is incorrect,
          contact us within 7 days of the invoice date so we can review it.
        </p>
      </LegalSection>

      <LegalSection id="taxes" title="10. Taxes">
        <p>
          Fees are exclusive of applicable taxes, levies and duties, including
          VAT where applicable. You are responsible for paying any taxes
          associated with your purchase, other than taxes on our income. If you
          are required to withhold any tax, you must provide valid documentation
          and pay us the amount that ensures we receive the full invoiced amount,
          to the extent permitted by law.
        </p>
      </LegalSection>

      <LegalSection id="installation" title="11. Installation and onboarding">
        <p>
          Paid plans may include a one-time installation or onboarding service,
          as described in your quotation. Installation typically covers account
          setup, initial configuration, data import where agreed, and basic
          training. It does not include custom development, additional branches
          or users, or third-party fees unless expressly agreed.
        </p>
        <p>
          You must provide timely access, accurate information and a responsible
          contact person for installation. Delays caused by incomplete or
          inaccurate information may extend timelines and may attract additional
          charges at our then-current rates.
        </p>
        <p>
          Installation fees are generally non-refundable once installation work
          has begun, except as required by law or as stated in our Refund &amp;
          Cancellation Policy.
        </p>
      </LegalSection>

      <LegalSection id="integrations" title="12. Third-party integrations">
        <p>
          The Service may connect with third-party products and services, such as
          WhatsApp/Meta, AI providers, payment services, email and data tools.
          Those services are governed by their own terms and policies, and we do
          not control their availability, performance, security or data
          practices.
        </p>
        <p>
          You are responsible for maintaining valid third-party accounts,
          permissions and consents, and for complying with those providers&rsquo;
          terms. We are not liable for third-party services, for changes they
          make, or for any suspension or loss caused by them, except to the extent
          required by law.
        </p>
      </LegalSection>

      <LegalSection id="ai" title="13. AI features">
        <p>
          AI features generate outputs based on the data and prompts available to
          them. AI outputs are probabilistic and may be inaccurate, incomplete or
          unsuitable for your circumstances. They are provided as decision
          support only and do not constitute professional advice.
        </p>
        <p>
          You are responsible for reviewing AI outputs before relying on them and
          for all decisions you make. You must not use AI features to process
          sensitive personal data or content you are not authorised to share.
        </p>
      </LegalSection>

      <LegalSection id="ip" title="14. Intellectual property">
        <p>
          We and our licensors own all rights in the Service, including software,
          designs, text, graphics, logos, documentation, data models, analytics
          and improvements, and all related intellectual property. Subject to
          these Terms, we grant you a limited, non-exclusive, non-transferable,
          revocable right to use the Service during your Subscription Term for
          your internal business purposes.
        </p>
        <p>
          You retain ownership of your Business Data and any content you create.
          You grant us the rights described in section 7. If you provide feedback
          or suggestions, we may use them without restriction or obligation,
          provided we do not disclose your confidential information.
        </p>
        <p>
          You must not use our name, logo or trademarks without our prior written
          permission, except to accurately describe your use of the Service.
        </p>
      </LegalSection>

      <LegalSection id="confidentiality" title="15. Confidentiality">
        <p>
          Each party may receive confidential information from the other. The
          receiving party will use it only to perform obligations under these
          Terms, protect it with reasonable care, and not disclose it except to
          personnel and advisers who need to know and are bound by confidentiality
          obligations, or as required by law.
        </p>
        <p>
          Confidential information does not include information that is publicly
          available, already lawfully known, independently developed, or received
          from a third party without breach. If disclosure is legally required,
          the disclosing party will be given notice where lawful so it can seek
          protection.
        </p>
      </LegalSection>

      <LegalSection id="availability" title="16. Availability and support">
        <p>
          We aim to provide reliable access to the Service, but we do not
          guarantee uninterrupted or error-free operation. The Service may be
          unavailable during planned maintenance, emergency maintenance, network
          or hosting failures, third-party outages, or events outside our
          reasonable control.
        </p>
        <p>
          Support is provided through the channels we publish (such as WhatsApp,
          email or telephone) during our normal business hours, excluding public
          holidays in Sri Lanka. Support covers use of the Service and errors;
          it does not include custom development, hardware repair, or support for
          third-party services unless agreed.
        </p>
        <p>
          Any service-level commitments, uptime targets, response times or credits
          apply only if expressly stated in a written agreement with you. Current
          support hours and service commitments: {LEGAL.supportHours}.
        </p>
      </LegalSection>

      <LegalSection id="disclaimers" title="17. Disclaimers">
        <p>
          To the maximum extent permitted by law, the Service is provided
          &ldquo;as is&rdquo; and &ldquo;as available&rdquo;. We disclaim all
          implied warranties, conditions and representations not expressly stated
          in these Terms, including implied warranties of merchantability,
          fitness for a particular purpose and non-infringement.
        </p>
        <p>
          We do not warrant that the Service will meet every requirement, be
          compatible with all hardware or third-party services, or that all
          errors will be corrected. You are responsible for maintaining your own
          backups and records where required for your business and legal
          obligations.
        </p>
        <p>
          Nothing in these Terms excludes or limits liability that cannot be
          excluded or limited under the Consumer Affairs Authority Act, No. 9 of
          2003, the Electronic Transactions Act, No. 19 of 2006, or other
          applicable law.
        </p>
      </LegalSection>

      <LegalSection id="liability" title="18. Limitation of liability">
        <p>
          To the maximum extent permitted by law, and subject to the next
          paragraph, neither party is liable for indirect, incidental, special,
          consequential or punitive loss, or for loss of profit, revenue,
          goodwill, anticipated savings, business opportunity, or data, even if
          advised of the possibility of such loss.
        </p>
        <p>
          To the maximum extent permitted by law, our total aggregate liability
          arising out of or relating to the Service or these Terms is limited to
          the fees you paid to us for the Service giving rise to the claim in the
          12 months immediately before the event giving rise to the liability, or
          LKR 50,000, whichever is greater.
        </p>
        <p>
          These limitations do not apply to: (a) your payment obligations; (b)
          either party&rsquo;s fraud, wilful misconduct or gross negligence; (c)
          your indemnity obligations; (d) breach of the other party&rsquo;s
          intellectual property or confidentiality; or (e) liability that cannot
          be limited by law.
        </p>
      </LegalSection>

      <LegalSection id="indemnity" title="19. Indemnity">
        <p>
          You will indemnify and hold harmless {LEGAL.legalEntityName}, its
          directors, employees and contractors from claims, losses, liabilities,
          damages, costs and reasonable legal fees arising from: (a) your Business
          Data; (b) your use of the Service in breach of these Terms or applicable
          law; (c) your breach of third-party terms or privacy rights; or (d) any
          claim by your customers, employees or other third parties relating to
          your use of the Service. We will notify you of such claims and reasonably
          cooperate in the defence, at your cost.
        </p>
      </LegalSection>

      <LegalSection id="termination" title="20. Suspension and termination">
        <p>
          Either party may terminate these Terms on written notice if the other
          party materially breaches them and fails to remedy the breach within 14
          days after notice, or immediately if the breach cannot be remedied. You
          may cancel your subscription in accordance with your Subscription Term
          and our Refund &amp; Cancellation Policy.
        </p>
        <p>
          We may suspend or terminate access immediately where necessary to
          prevent harm, fraud, unlawful activity, security incidents, or
          non-payment, or where required by law or a third-party provider.
        </p>
        <p>
          On termination, your right to use the Service ends. We will make your
          Business Data available for export for{" "}
          {LEGAL.refund.exportWindowDays} days after termination, unless legally
          prohibited or otherwise agreed. After that period, we may delete it in
          accordance with our Privacy Policy and backup cycles. You remain liable
          for fees accrued before termination and any non-cancellable charges.
        </p>
      </LegalSection>

      <LegalSection id="changes" title="21. Changes to these terms">
        <p>
          We may update these Terms to reflect changes in the Service, law or our
          business. We will post the updated Terms on this page and update the
          effective and last-updated dates. For material changes, we will provide
          reasonable notice where practicable. Changes apply from the effective
          date; if you do not agree, you may stop using the Service. Continued use
          after the effective date means you accept the updated Terms to the
          extent permitted by law.
        </p>
      </LegalSection>

      <LegalSection id="law" title="22. Governing law and disputes">
        <p>
          These Terms are governed by the laws of Sri Lanka. The parties will
          first attempt to resolve any dispute amicably through good-faith
          discussion and, where appropriate, mediation. Subject to any mandatory
          consumer protections, the {LEGAL.governingCourts} have exclusive
          jurisdiction over disputes that cannot be resolved amicably.
        </p>
        <p>
          Nothing in this section prevents either party from seeking urgent
          injunctive relief or from complaining to a regulator or consumer
          authority with jurisdiction.
        </p>
      </LegalSection>

      <LegalSection id="general" title="23. General">
        <ul>
          <li>
            <strong>Entire agreement.</strong> These Terms, together with the
            documents referenced in them, are the entire agreement between the
            parties on their subject matter and supersede prior discussions.
          </li>
          <li>
            <strong>Severability.</strong> If a provision is found invalid or
            unenforceable, it will be modified to the minimum extent necessary,
            and the remaining provisions remain in effect.
          </li>
          <li>
            <strong>No waiver.</strong> A failure or delay in enforcing a right is
            not a waiver of that right.
          </li>
          <li>
            <strong>Assignment.</strong> You may not assign or transfer these
            Terms without our written consent. We may assign them in connection
            with a merger, acquisition or sale of assets.
          </li>
          <li>
            <strong>Force majeure.</strong> Neither party is liable for delay or
            failure caused by events beyond its reasonable control.
          </li>
          <li>
            <strong>Independent contractors.</strong> The parties are independent
            contractors; nothing creates a partnership, agency or employment
            relationship.
          </li>
          <li>
            <strong>Notices.</strong> Notices to us must be sent to{" "}
            {LEGAL.supportEmail}; notices to you may be sent to the email address
            on your Account or invoice.
          </li>
        </ul>
      </LegalSection>

      <LegalSection id="contact" title="24. Contact">
        <p>
          {LEGAL.legalEntityName}
          <br />
          {LEGAL.businessAddress}
          <br />
          Email: <a href={`mailto:${LEGAL.supportEmail}`}>{LEGAL.supportEmail}</a>
          <br />
          Telephone: {LEGAL.contactNumber}
          <br />
          Company registration: {LEGAL.companyRegistrationNumber}
        </p>
        <LegalCallout title="Document status">
          <p>
            These Terms are an implementation draft prepared for{" "}
            {LEGAL.legalEntityName}. Commercial terms, payment periods, late
            fees, support hours and liability figures marked with{" "}
            <Placeholder>[PLACEHOLDERS]</Placeholder> are proposals and must be
            confirmed by the business owner and reviewed by a qualified Sri
            Lankan legal professional before publication.
          </p>
        </LegalCallout>
      </LegalSection>
    </LegalPageLayout>
  );
}
