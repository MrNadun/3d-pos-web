import {
  LegalCallout,
  LegalPageLayout,
  LegalSection,
  Placeholder,
  type LegalSectionMeta,
} from "@/components/legal/LegalPageLayout";
import { LEGAL } from "@/lib/legal-config";

const SECTIONS: LegalSectionMeta[] = [
  { id: "who-we-are", title: "1. Who we are" },
  { id: "scope", title: "2. Scope of this policy" },
  { id: "controller-processor", title: "3. Our role: controller and processor" },
  { id: "information-we-collect", title: "4. Information we collect" },
  { id: "how-we-use", title: "5. How we use information" },
  { id: "lawful-basis", title: "6. Lawful grounds for processing" },
  { id: "sharing", title: "7. Sharing and third-party providers" },
  { id: "international-transfers", title: "8. International transfers" },
  { id: "security", title: "9. Data storage and security" },
  { id: "retention", title: "10. Data retention and deletion" },
  { id: "your-rights", title: "11. Your rights" },
  { id: "ai-features", title: "12. AI features" },
  { id: "whatsapp-integrations", title: "13. WhatsApp and third-party integrations" },
  { id: "cookies", title: "14. Cookies and similar technologies" },
  { id: "children", title: "15. Children" },
  { id: "changes", title: "16. Changes to this policy" },
  { id: "contact", title: "17. Contact and complaints" },
];

export default function PrivacyPolicy() {
  return (
    <LegalPageLayout
      title="Privacy Policy"
      description="How ZyphraPOS collects, uses, stores, shares and protects personal data across our website, POS and business-management platform."
      path="/privacy-policy"
      summary={
        <>
          This policy explains how {LEGAL.legalEntityName} (&ldquo;
          {LEGAL.brandName}&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo; or
          &ldquo;our&rdquo;) handles personal data when you visit our website,
          use our point-of-sale and business-management platform, contact our
          team, or use an integration connected to the platform.
        </>
      }
      effectiveDate={LEGAL.effectiveDate}
      lastUpdated={LEGAL.lastUpdated}
      sections={SECTIONS}
    >
      <LegalSection id="who-we-are" title="1. Who we are">
        <p>
          {LEGAL.brandName} is a point-of-sale and business-management software
          service operated by {LEGAL.legalEntityName}, a business registered in{" "}
          {LEGAL.jurisdiction}. Our registered address is{" "}
          {LEGAL.businessAddress} and our company registration number is{" "}
          {LEGAL.companyRegistrationNumber}.
        </p>
        <p>
          For privacy questions, contact{" "}
          <a href={`mailto:${LEGAL.privacyEmail}`}>{LEGAL.privacyEmail}</a> or
          call {LEGAL.contactNumber}. Our Data Protection Officer contact is{" "}
          {LEGAL.dpoContact}.
        </p>
      </LegalSection>

      <LegalSection id="scope" title="2. Scope of this policy">
        <p>
          This policy applies to personal data we process through our website,
          sales and onboarding conversations, customer support, the{" "}
          {LEGAL.brandName} platform, and integrations we make available (such
          as WhatsApp messaging, reporting and AI features).
        </p>
        <p>
          It does not apply to third-party websites, applications or services
          that we do not control, even if they are linked from our website or
          connected to the platform. Those services have their own privacy
          policies.
        </p>
      </LegalSection>

      <LegalSection id="controller-processor" title="3. Our role: controller and processor">
        <p>
          Under Sri Lankan data protection law, a business that decides why and
          how personal data is processed is a <strong>controller</strong>, and a
          party that processes data on the controller&rsquo;s behalf is a{" "}
          <strong>processor</strong>.
        </p>
        <ul>
          <li>
            <strong>We are the controller</strong> for data relating to our own
            website visitors, prospects, account holders, billing contacts and
            support conversations, and for our own marketing and business
            operations.
          </li>
          <li>
            <strong>We are a processor</strong> for the business records,
            customer details, employee details and transaction data that a
            business enters into or connects to the platform. The business using{" "}
            {LEGAL.brandName} is the controller of that data and is responsible
            for having a lawful basis and providing any required notices or
            consents.
          </li>
          <li>
            If you are an employee, customer or supplier of a business that uses{" "}
            {LEGAL.brandName}, please contact that business first about your
            personal data. We will assist the business in responding where
            required.
          </li>
        </ul>
      </LegalSection>

      <LegalSection id="information-we-collect" title="4. Information we collect">
        <p>Depending on how you interact with us, we may collect:</p>
        <h3>Account and registration information</h3>
        <ul>
          <li>
            Your name, email address, telephone number, role, login credentials
            and authentication metadata (such as sign-in times and device
            information).
          </li>
          <li>
            Business name, trading name, registered address, tax or VAT details,
            branch information, selected plan and billing contact details.
          </li>
        </ul>

        <h3>Employee and user information</h3>
        <ul>
          <li>
            Names, roles, permissions, staff logins, shift or attendance records
            where enabled, and records of actions taken inside the platform.
          </li>
          <li>
            Information you provide about personnel for account administration,
            support or training.
          </li>
        </ul>

        <h3>Customer and transaction information entered by a business</h3>
        <ul>
          <li>
            Customer names, telephone numbers, email addresses, loyalty details,
            credit balances, purchase history and communication preferences.
          </li>
          <li>
            Products, stock levels, suppliers, orders, invoices, bills, payment
            amounts, receipts, returns, discounts and related records.
          </li>
        </ul>

        <h3>Technical and usage information</h3>
        <ul>
          <li>
            IP address, browser type and version, device and operating system,
            referring pages, timestamps, error logs and approximate location
            derived from an IP address.
          </li>
          <li>
            Feature usage, navigation events and diagnostic information, where
            analytics or monitoring is enabled.
          </li>
        </ul>

        <h3>Support and communications</h3>
        <ul>
          <li>
            Messages, emails, call notes, attachments and WhatsApp conversations
            with our team, including the content and metadata needed to resolve
            your request.
          </li>
          <li>
            Information you provide in forms, surveys, demos, onboarding or
            training sessions.
          </li>
        </ul>

        <h3>AI interaction data</h3>
        <ul>
          <li>
            Questions or prompts you submit to AI features, the business context
            used to answer them, and the responses generated.
          </li>
        </ul>

        <p>
          We ask you not to submit sensitive personal data (for example health
          information, biometric data, or financial account numbers) into free
          text fields or AI prompts unless the platform specifically asks for it
          and you have a lawful basis to do so.
        </p>
      </LegalSection>

      <LegalSection id="how-we-use" title="5. How we use information">
        <p>We use personal data to:</p>
        <ul>
          <li>provide, operate, maintain and secure the platform;</li>
          <li>
            authenticate users, manage accounts, permissions and subscriptions;
          </li>
          <li>
            process billing, invoices and transactions, and maintain business
            records and reports;
          </li>
          <li>
            generate dashboards, analytics, forecasts, insights and other
            reporting;
          </li>
          <li>
            provide AI-powered insights and assistance where those features are
            enabled;
          </li>
          <li>
            provide customer support, training, onboarding and respond to
            requests;
          </li>
          <li>
            send service notifications, security alerts, billing notices and
            important product updates;
          </li>
          <li>
            detect, investigate and prevent fraud, abuse, unauthorised access and
            security incidents;
          </li>
          <li>
            monitor performance, troubleshoot, test and improve the platform;
          </li>
          <li>
            comply with legal, tax, accounting and regulatory obligations and
            enforce our agreements; and
          </li>
          <li>
            send marketing communications where we have a lawful basis, with an
            easy way to opt out.
          </li>
        </ul>
        <p>
          We do not sell personal data. We do not use a business&rsquo;s
          confidential transaction or customer data for third-party advertising.
        </p>
      </LegalSection>

      <LegalSection id="lawful-basis" title="6. Lawful grounds for processing">
        <p>
          We process personal data only where we have a lawful ground recognised
          by applicable law. Depending on the context, this may include:
        </p>
        <ul>
          <li>
            <strong>Performance of a contract</strong> — to provide the platform
            and related services you or your business have signed up for.
          </li>
          <li>
            <strong>Consent</strong> — for optional marketing, certain
            integrations, or other processing where consent is required. You may
            withdraw consent at any time, without affecting processing that
            already took place.
          </li>
          <li>
            <strong>Legal obligation</strong> — for tax, accounting,
            record-keeping, security and lawful requests from authorities.
          </li>
          <li>
            <strong>Legitimate interests</strong> — to operate, secure and
            improve our services, prevent fraud and communicate with business
            contacts, where those interests are not overridden by your rights.
          </li>
          <li>
            <strong>Vital or public interest grounds</strong> — in the limited
            circumstances permitted by law.
          </li>
        </ul>
        <p>
          Where a business uses {LEGAL.brandName} to process its customers&rsquo;
          or employees&rsquo; data, that business is responsible for identifying
          its own lawful ground and for providing any notices or consents
          required by law.
        </p>
      </LegalSection>

      <LegalSection id="sharing" title="7. Sharing and third-party providers">
        <p>
          We share personal data only where necessary to operate the service,
          comply with law, or as described in this policy. Recipients may
          include:
        </p>
        <ul>
          <li>
            <strong>Hosting, database, storage and backup providers</strong> that
            run the infrastructure for the platform. Current providers and data
            locations: {LEGAL.hostingProviders}; {LEGAL.dataLocations}.
          </li>
          <li>
            <strong>Communications providers</strong>, including WhatsApp/Meta
            where messaging features are enabled, and email or SMS providers used
            for service notifications and support.
          </li>
          <li>
            <strong>AI and machine-learning providers</strong>, where AI features
            are enabled, to generate the requested insight or response. We
            configure these providers using the data-use controls available to us
            and require appropriate contractual protections.
          </li>
          <li>
            <strong>Payment and banking providers</strong>, where payments are
            collected electronically. Payment providers process payment
            credentials directly; we do not store full card numbers.
          </li>
          <li>
            <strong>Analytics, monitoring, support and CRM providers</strong>{" "}
            used to understand usage, diagnose problems and manage customer
            relationships.
          </li>
          <li>
            <strong>Professional advisers</strong> such as accountants, auditors,
            insurers and lawyers, under confidentiality obligations.
          </li>
          <li>
            <strong>Authorities and third parties</strong> where required by law,
            court order, to protect rights and safety, or in connection with a
            merger, acquisition or sale of assets (subject to appropriate
            safeguards).
          </li>
        </ul>
        <p>
          Where we act as a processor, we share business data with
          sub-processors only as needed to provide the service and under
          contractual obligations consistent with this policy. The business
          remains responsible for its own disclosures to its customers and staff.
        </p>
        <p>
          Current sub-processors and their locations are recorded in{" "}
          {LEGAL.hostingProviders}. A current list can be requested from{" "}
          <a href={`mailto:${LEGAL.privacyEmail}`}>{LEGAL.privacyEmail}</a>.
        </p>
      </LegalSection>

      <LegalSection id="international-transfers" title="8. International transfers">
        <p>
          {LEGAL.brandName} and its providers may process personal data in
          countries other than Sri Lanka. Where personal data is transferred
          outside Sri Lanka, we will take the steps required by applicable law,
          including using appropriate safeguards and contractual protections and
          assessing the receiving jurisdiction.
        </p>
        <p>
          Our current storage and processing locations are{" "}
          {LEGAL.dataLocations}. If you need more detail for your own compliance
          review, contact us at{" "}
          <a href={`mailto:${LEGAL.privacyEmail}`}>{LEGAL.privacyEmail}</a>.
        </p>
      </LegalSection>

      <LegalSection id="security" title="9. Data storage and security">
        <p>
          We maintain administrative, technical and organisational safeguards
          designed to protect personal data against unauthorised access, loss,
          misuse, alteration or disclosure. These include, as appropriate:
        </p>
        <ul>
          <li>
            role-based access controls and the principle of least privilege for
            staff and systems;
          </li>
          <li>
            authentication controls, including strong credentials and, where
            available, multi-factor authentication;
          </li>
          <li>
            encryption in transit using industry-standard protocols, and
            encryption at rest where supported by our infrastructure providers;
          </li>
          <li>
            logging, monitoring, vulnerability management and incident-response
            procedures;
          </li>
          <li>
            regular backups and restore procedures, with access restricted to
            authorised personnel; and
          </li>
          <li>
            confidentiality and data-protection obligations for staff and
            sub-processors.
          </li>
        </ul>
        <p>
          No method of transmission or storage is completely secure, and we
          cannot guarantee that a security incident will never occur. You are
          responsible for keeping your credentials confidential, managing user
          permissions within your business, and securing the devices you use to
          access the platform.
        </p>
        <p>
          If we become aware of a personal-data breach that requires notification
          under applicable law, we will notify the relevant authority and
          affected parties within the required timeframe and take reasonable
          steps to contain and remediate it. Specific incident-response and
          notification procedures: {LEGAL.incidentResponse}.
        </p>
      </LegalSection>

      <LegalSection id="retention" title="10. Data retention and deletion">
        <p>
          We retain personal data only for as long as necessary for the purposes
          described in this policy, including to provide the service, maintain
          business records, resolve disputes, enforce agreements, and meet legal,
          tax and accounting requirements.
        </p>
        <ul>
          <li>
            Account and business records are generally retained while the
            account is active and for a reasonable period afterwards, as required
            for legal and business purposes.
          </li>
          <li>
            Where we act as a processor, we retain business data according to the
            business&rsquo;s instructions and our agreement, and return or delete
            it after termination subject to legal retention requirements and
            backup cycles.
          </li>
          <li>
            Support and communication records are retained for as long as needed
            to resolve the matter and for quality and legal purposes.
          </li>
          <li>
            When data is no longer required, we delete or anonymise it. Residual
            copies may remain in backups until those backups expire through the
            normal backup cycle.
          </li>
        </ul>
        <p>
          Specific retention periods: {LEGAL.retentionPeriods}. To request
          deletion, contact{" "}
          <a href={`mailto:${LEGAL.privacyEmail}`}>{LEGAL.privacyEmail}</a>.
          Deletion may be limited where we must retain data by law or to
          establish, exercise or defend legal claims.
        </p>
      </LegalSection>

      <LegalSection id="your-rights" title="11. Your rights">
        <p>
          Subject to applicable law, you may have the right to:
        </p>
        <ul>
          <li>access personal data we hold about you;</li>
          <li>request correction of inaccurate or incomplete data;</li>
          <li>
            request deletion of personal data where there is no lawful reason for
            us to keep it;
          </li>
          <li>
            request a copy of personal data you provided, in a structured,
            commonly used format where required;
          </li>
          <li>
            withdraw consent where processing is based on consent, and object to
            or request restriction of certain processing where provided by law;
          </li>
          <li>
            lodge a complaint with the Data Protection Authority of Sri Lanka
            once the relevant provisions of the Personal Data Protection Act are
            in force.
          </li>
        </ul>
        <p>
          To exercise a right, email{" "}
          <a href={`mailto:${LEGAL.privacyEmail}`}>{LEGAL.privacyEmail}</a> with
          enough information for us to verify your identity and locate the data.
          We may ask you to verify your identity before acting. If your request
          concerns data controlled by a business that uses {LEGAL.brandName},
          please contact that business first; we will assist it as required.
        </p>
        <p>
          The Personal Data Protection Act, No. 9 of 2022, as amended by the
          Personal Data Protection (Amendment) Act, No. 22 of 2025, sets out
          these rights. The core processing and controller/processor provisions
          commence on 1 January 2027 under Gazette Extraordinary No. 2498/16 of
          22 July 2026. The statutory data-subject-rights provisions (Part II)
          and the penalty provisions (Part VII) have not yet been brought into
          operation. Until the relevant rights are in force, we aim to honour
          reasonable requests on a best-efforts basis, subject to our legal and
          contractual obligations.
        </p>
      </LegalSection>

      <LegalSection id="ai-features" title="12. AI features">
        <p>
          Where AI features are enabled, the platform may process business
          records, transaction data, customer data and the prompts you submit in
          order to generate summaries, forecasts, recommendations or answers.
          AI outputs may be inaccurate, incomplete or out of date and are provided
          as decision support only. You should review them before relying on them
          for pricing, stock, staffing, tax, legal or other significant business
          decisions.
        </p>
        <p>
          We do not use a business&rsquo;s confidential data to train public AI
          models unless the business has agreed to that use. Our AI providers are
          configured using the data-use and retention controls available to us;
          the specific providers and their data-use terms are available on
          request. Do not submit sensitive personal data or information you are
          not authorised to share into AI prompts.
        </p>
      </LegalSection>

      <LegalSection id="whatsapp-integrations" title="13. WhatsApp and third-party integrations">
        <p>
          If you connect WhatsApp or another third-party service, messages,
          phone numbers, delivery status and related metadata may be processed by
          that provider under its own terms and privacy policy. For WhatsApp,
          that includes Meta Platforms and its WhatsApp Business services.
        </p>
        <p>
          A business using these integrations is responsible for obtaining any
          required consent, honouring opt-outs, and complying with WhatsApp
          Business messaging policies and applicable marketing laws. We act on
          the business&rsquo;s instructions when sending messages on its behalf.
        </p>
        <p>
          Other integrations (for example AI tools or data connectors) may
          receive only the data the business configures them to receive. Their
          use of that data is governed by their own terms.
        </p>
      </LegalSection>

      <LegalSection id="cookies" title="14. Cookies and similar technologies">
        <p>
          Our website currently uses only storage and technical mechanisms needed
          to deliver the site and its features (for example, remembering basic
          preferences and protecting forms). We do not currently run advertising
          or cross-site tracking cookies on the public website.
        </p>
        <p>
          If we introduce analytics, advertising or other non-essential cookies,
          we will update this policy and, where required, ask for consent before
          setting them. You can also control cookies through your browser
          settings, though disabling essential storage may affect how the site
          works.
        </p>
      </LegalSection>

      <LegalSection id="children" title="15. Children">
        <p>
          The platform is intended for businesses and their authorised personnel,
          not for children. We do not knowingly collect personal data from
          children. If you believe a child has provided personal data to us,
          contact us and we will take appropriate steps to delete it.
        </p>
      </LegalSection>

      <LegalSection id="changes" title="16. Changes to this policy">
        <p>
          We may update this policy to reflect changes in our services, technology
          or legal requirements. We will post the updated version on this page,
          update the effective and last-updated dates, and provide additional
          notice for material changes where required. Continued use of the
          platform after an update means you accept the revised policy to the
          extent permitted by law.
        </p>
      </LegalSection>

      <LegalSection id="contact" title="17. Contact and complaints">
        <p>
          Contact {LEGAL.legalEntityName} at{" "}
          <a href={`mailto:${LEGAL.privacyEmail}`}>{LEGAL.privacyEmail}</a>,{" "}
          {LEGAL.contactNumber}, or {LEGAL.businessAddress}, marking your message
          &ldquo;Privacy Request&rdquo;. Our Data Protection Officer contact is{" "}
          {LEGAL.dpoContact}.
        </p>
        <p>
          We will review and respond to complaints within a reasonable period and
          within any timeframe required by law. If you are not satisfied, you may
          complain to the Data Protection Authority of Sri Lanka:
        </p>
        <LegalCallout title="Data Protection Authority of Sri Lanka">
          <p>
            First Floor, Block 5, Bandaranaike Memorial International Conference
            Hall (BMICH), Bauddhaloka Mawatha, Colombo 07, Sri Lanka.
            <br />
            Email:{" "}
            <a href="mailto:info@dpa.gov.lk">info@dpa.gov.lk</a> · Telephone:
            +94 11 269 7241 · Website:{" "}
            <a href="https://www.dpa.gov.lk" target="_blank" rel="noopener noreferrer">
              www.dpa.gov.lk
            </a>
          </p>
          <p className="mt-2">
            The Authority&rsquo;s complaint-handling and enforcement powers apply
            as and when the relevant provisions of the Personal Data Protection
            Act are brought into operation.
          </p>
        </LegalCallout>
        <LegalCallout title="Document status">
          <p>
            This Privacy Policy is an implementation draft prepared for{" "}
            {LEGAL.legalEntityName}. Business details, provider names,
            retention periods, security controls and cross-border arrangements
            marked with <Placeholder>[PLACEHOLDERS]</Placeholder> must be
            confirmed by the business owner and reviewed by a qualified Sri
            Lankan legal professional before publication.
          </p>
        </LegalCallout>
      </LegalSection>
    </LegalPageLayout>
  );
}
