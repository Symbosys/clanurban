import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export const metadata = {
  title: "Privacy Policy | Clan Urban (OPC) Private Limited",
  description:
    "Privacy Policy and Data Protection Notice of Clan Urban (OPC) Private Limited, explaining how personal data is collected, used, stored, shared, protected, and deleted.",
  openGraph: {
    title: "Privacy Policy | Clan Urban (OPC) Private Limited",
    description:
      "Privacy Policy and Data Protection Notice effective 27 November 2026.",
    type: "website",
  },
};

const tocItems = [
  { id: "sec-1", label: "1. Introduction" },
  { id: "sec-2", label: "2. About the Company" },
  { id: "sec-3", label: "3. Definitions" },
  { id: "sec-4", label: "4. Role of the Company" },
  { id: "sec-5", label: "5. Categories of Personal Data" },
  { id: "sec-6", label: "6. Purposes of Processing" },
  { id: "sec-7", label: "7. Lawful Basis & Consent" },
  { id: "sec-8", label: "8. Consent Management" },
  { id: "sec-9", label: "9. Cookies & Technologies" },
  { id: "sec-10", label: "10. Tracking Technologies" },
  { id: "sec-11", label: "11. GPS & Location" },
  { id: "sec-12", label: "12. Third-Party Sharing" },
  { id: "sec-13", label: "13. Data Processors" },
  { id: "sec-14", label: "14. International Transfers" },
  { id: "sec-15", label: "15. Data Retention" },
  { id: "sec-16", label: "16. Deletion & Anonymisation" },
  { id: "sec-17", label: "17. Data Principal Rights" },
  { id: "sec-18", label: "18. Children's Personal Data" },
  { id: "sec-19", label: "19. Data Security Measures" },
  { id: "sec-20", label: "20. Breach & Incident Management" },
  { id: "sec-21", label: "21. Marketing Communications" },
  { id: "sec-22", label: "22. Automated Processing" },
  { id: "sec-23", label: "23. User Responsibilities" },
  { id: "sec-24", label: "24. External Links" },
  { id: "sec-25", label: "25. Privacy Responsibilities" },
  { id: "sec-26", label: "26. Grievance Redressal" },
  { id: "sec-27", label: "27. Changes to This Policy" },
  { id: "sec-28", label: "28. Applicable Law" },
  { id: "sec-29", label: "29. Declaration" },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <Navbar />

      <main className="bg-white text-[#13231e]">
        {/* Clean Document Header */}
        <header className="border-b border-neutral-200 bg-[#fafbfa]">
          <div className="mx-auto max-w-[1160px] px-5 py-10 sm:py-12">
            <div className="mb-3 h-1 w-10 rounded-full bg-[#b8f34b]" />
            <h1 className="font-[var(--font-heading)] text-3xl font-extrabold tracking-tight text-[#13231e] sm:text-4xl">
              Privacy Policy &amp; Data Protection Notice
            </h1>
            <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-1 text-sm text-[#4e5a56]">
              <span>
                <strong className="font-semibold text-[#13231e]">
                  Entity:
                </strong>{" "}
                Clan Urban (OPC) Private Limited
              </span>
              <span>
                <strong className="font-semibold text-[#13231e]">
                  Effective Date:
                </strong>{" "}
                27 November 2026
              </span>
              <span>
                <strong className="font-semibold text-[#13231e]">
                  Grievance Email:
                </strong>{" "}
                <a
                  href="mailto:talktous@clanurban.in"
                  className="underline hover:text-[#13231e]"
                >
                  talktous@clanurban.in
                </a>
              </span>
            </div>
          </div>
        </header>

        {/* Document Body + Sticky TOC */}
        <div className="mx-auto grid max-w-[1160px] grid-cols-1 gap-10 px-5 py-12 lg:grid-cols-[250px_1fr] lg:gap-14">
          {/* Sticky Sidebar TOC */}
          <aside className="hidden lg:block">
            <div className="sticky top-24 max-h-[calc(100vh-120px)] overflow-y-auto pr-2">
              <p className="mb-3 text-xs font-bold uppercase tracking-wider text-[#4e5a56]">
                Contents
              </p>
              <nav aria-label="Privacy Policy sections">
                <ul className="space-y-1.5 border-l border-neutral-200 pl-3.5 text-[13px]">
                  {tocItems.map((item) => (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        className="block py-0.5 text-[#4e5a56] transition-colors hover:text-[#13231e]"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </aside>

          {/* Legal Content */}
          <article className="max-w-[780px] space-y-10 text-[15px] leading-[1.78] text-[#3a4642]">
            {/* 1 */}
            <section id="sec-1" className="space-y-3">
              <h2 className="font-[var(--font-heading)] text-xl font-bold text-[#13231e]">
                1. Introduction
              </h2>
              <p>
                Clan Urban (OPC) Private Limited (&ldquo;Company&rdquo;,
                &ldquo;we&rdquo;, &ldquo;our&rdquo; or &ldquo;us&rdquo;) is
                committed to protecting the privacy and personal data of
                individuals who visit our app/website, use our mobile
                applications, access our digital platforms or interact with our
                business services. This Privacy Policy and Data Protection
                Notice explains how the Company collects, receives, uses,
                processes, stores, shares, protects and deletes personal data
                and other relevant information in connection with its business
                operations and digital services.
              </p>
              <p>This policy applies to:</p>
              <ol className="list-decimal space-y-1 pl-5">
                <li>Website/App visitors.</li>
                <li>Customers and prospective customers.</li>
                <li>Vendors and restaurant partners.</li>
                <li>Delivery partners.</li>
                <li>Business representatives and authorised users.</li>
                <li>
                  Individuals who contact the Company through enquiry forms,
                  customer support or other communication channels.
                </li>
                <li>
                  Other individuals whose personal data is processed in
                  connection with the Company&apos;s business operations.
                </li>
              </ol>
              <p>
                This policy also explains the Company&apos;s use of cookies,
                pixels, analytics scripts, web beacons, server logs and other
                tracking technologies.
              </p>
              <p>
                By accessing the Company&apos;s website or app and using its
                services, individuals acknowledge that they have been provided
                access to this Privacy Policy. Where consent is required by
                applicable law, the Company shall obtain such consent through an
                appropriate mechanism. Accessing the website or app continuing
                to browse shall not, by itself, be treated as consent to optional
                personal data processing where affirmative consent is legally
                required.
              </p>
            </section>

            {/* 2 */}
            <section id="sec-2" className="space-y-3 border-t border-neutral-200 pt-8">
              <h2 className="font-[var(--font-heading)] text-xl font-bold text-[#13231e]">
                2. About the Company
              </h2>
              <p>
                The Company operates digital platforms and related services
                connecting customers with restaurants, food vendors and delivery
                partners, subject to the applicable business model and
                transaction terms. The Company&apos;s digital ecosystem may
                include:
              </p>
              <ul className="list-disc space-y-1 pl-5">
                <li>Customer Mobile Application.</li>
                <li>Vendor / Restaurant Partner Application.</li>
                <li>Delivery Partner Application.</li>
                <li>Admin Panel and Management Dashboard.</li>
                <li>Company Website.</li>
                <li>Backend systems and APIs.</li>
                <li>Customer support and communication systems.</li>
                <li>Payment and payout integrations.</li>
              </ul>
            </section>

            {/* 3 */}
            <section id="sec-3" className="space-y-3 border-t border-neutral-200 pt-8">
              <h2 className="font-[var(--font-heading)] text-xl font-bold text-[#13231e]">
                3. Definitions
              </h2>
              <p>For this policy:</p>
              <dl className="space-y-2.5">
                <div>
                  <dt className="inline font-semibold text-[#13231e]">
                    Personal Data:{" "}
                  </dt>
                  <dd className="inline">
                    Any data about an individual who is identifiable by or in
                    relation to such data, as defined under applicable law.
                  </dd>
                </div>
                <div>
                  <dt className="inline font-semibold text-[#13231e]">
                    Data Principal / Individual:{" "}
                  </dt>
                  <dd className="inline">
                    The individual to whom the personal data relates, as
                    applicable under the relevant legal framework.
                  </dd>
                </div>
                <div>
                  <dt className="inline font-semibold text-[#13231e]">
                    Data Fiduciary:{" "}
                  </dt>
                  <dd className="inline">
                    The entity that determines the purpose and means of
                    processing personal data under applicable data protection
                    law.
                  </dd>
                </div>
                <div>
                  <dt className="inline font-semibold text-[#13231e]">
                    Data Processor:{" "}
                  </dt>
                  <dd className="inline">
                    An entity that processes personal data on behalf of the
                    Company under its instructions or contractual arrangements.
                  </dd>
                </div>
                <div>
                  <dt className="inline font-semibold text-[#13231e]">
                    Processing:{" "}
                  </dt>
                  <dd className="inline">
                    Any operation performed on personal data, including
                    collection, recording, organisation, storage, use, disclosure,
                    sharing, updating, deletion or destruction.
                  </dd>
                </div>
                <div>
                  <dt className="inline font-semibold text-[#13231e]">
                    Cookies:{" "}
                  </dt>
                  <dd className="inline">
                    Small files or similar identifiers stored on a browser or
                    device to support website functionality, preferences,
                    analytics or other disclosed purposes.
                  </dd>
                </div>
                <div>
                  <dt className="inline font-semibold text-[#13231e]">
                    Tracking Technologies:{" "}
                  </dt>
                  <dd className="inline">
                    Technologies such as pixels, tags, web beacons, analytics
                    scripts, local storage and other mechanisms used to measure
                    or understand digital interactions.
                  </dd>
                </div>
                <div>
                  <dt className="inline font-semibold text-[#13231e]">
                    Consent:{" "}
                  </dt>
                  <dd className="inline">
                    A clear, informed, specific and affirmative indication of
                    agreement wherever consent is the applicable legal basis.
                  </dd>
                </div>
              </dl>
            </section>

            {/* 4 */}
            <section id="sec-4" className="space-y-3 border-t border-neutral-200 pt-8">
              <h2 className="font-[var(--font-heading)] text-xl font-bold text-[#13231e]">
                4. Role of the Company
              </h2>
              <p>
                Depending on the nature of a particular activity, the Company
                may act as:
              </p>
              <ol className="list-decimal space-y-1 pl-5">
                <li>
                  A Data Fiduciary for personal data processed for its own
                  business purposes.
                </li>
                <li>
                  A Data Processor where it processes personal data on behalf of
                  another entity under an applicable agreement.
                </li>
                <li>
                  A platform operator facilitating interactions between
                  customers, vendors, restaurants and delivery partners.
                </li>
              </ol>
              <p>
                The Company&apos;s actual legal role shall depend on the
                purpose, means and circumstances of the relevant processing
                activity. Where another entity independently determines the
                purpose and means of processing, that entity may have separate
                privacy responsibilities. The Company shall disclose relevant
                arrangements through appropriate notices and agreements wherever
                required.
              </p>
            </section>

            {/* 5 */}
            <section id="sec-5" className="space-y-5 border-t border-neutral-200 pt-8">
              <h2 className="font-[var(--font-heading)] text-xl font-bold text-[#13231e]">
                5. Categories of Personal Data We May Collect
              </h2>
              <p>
                The Company may collect or receive the following categories of
                personal data, depending on the services used and the
                individual&apos;s relationship with the Company.
              </p>

              <div className="space-y-2">
                <h3 className="font-[var(--font-heading)] text-base font-bold text-[#13231e]">
                  5.1 Customer Information
                </h3>
                <ul className="list-disc space-y-1 pl-5">
                  <li>Name.</li>
                  <li>Mobile number.</li>
                  <li>Email address.</li>
                  <li>Delivery address.</li>
                  <li>Billing address, where applicable.</li>
                  <li>Account and profile information.</li>
                  <li>Order history.</li>
                  <li>Customer support communications.</li>
                  <li>Preferences and saved settings.</li>
                  <li>Feedback, reviews and complaints.</li>
                </ul>
              </div>

              <div className="space-y-2">
                <h3 className="font-[var(--font-heading)] text-base font-bold text-[#13231e]">
                  5.2 Vendor / Restaurant Partner Information
                </h3>
                <ul className="list-disc space-y-1 pl-5">
                  <li>Business or proprietor name.</li>
                  <li>Contact person&apos;s name.</li>
                  <li>Mobile number and email address.</li>
                  <li>Business and outlet address.</li>
                  <li>Business registration information.</li>
                  <li>Applicable FSSAI licence or registration details.</li>
                  <li>GST and tax-related information, where applicable.</li>
                  <li>Bank account and settlement information.</li>
                  <li>Product, menu and pricing information.</li>
                  <li>Order fulfilment and business performance records.</li>
                  <li>Authorised representative information.</li>
                </ul>
              </div>

              <div className="space-y-2">
                <h3 className="font-[var(--font-heading)] text-base font-bold text-[#13231e]">
                  5.3 Delivery Partner Information
                </h3>
                <ul className="list-disc space-y-1 pl-5">
                  <li>Name.</li>
                  <li>Mobile number.</li>
                  <li>Email address, where provided.</li>
                  <li>Residential or communication address, where required.</li>
                  <li>
                    Identity and verification documents, where lawfully
                    required.
                  </li>
                  <li>Driving licence and vehicle information, where applicable.</li>
                  <li>Bank account or payout details.</li>
                  <li>Delivery assignment and completion records.</li>
                  <li>
                    Location and route information, where permission is granted
                    or another lawful basis applies.
                  </li>
                  <li>Support and grievance records.</li>
                </ul>
              </div>

              <div className="space-y-2">
                <h3 className="font-[var(--font-heading)] text-base font-bold text-[#13231e]">
                  5.4 Website Visitor Information
                </h3>
                <p>When individuals visit our website, we may collect:</p>
                <ul className="list-disc space-y-1 pl-5">
                  <li>IP address.</li>
                  <li>Browser type and version.</li>
                  <li>Device type.</li>
                  <li>Operating system.</li>
                  <li>Pages visited.</li>
                  <li>Date and time of access.</li>
                  <li>Referral website or campaign source.</li>
                  <li>Technical error information.</li>
                  <li>Cookie and tracking preference information.</li>
                  <li>Website interaction and performance information.</li>
                </ul>
              </div>

              <div className="space-y-2">
                <h3 className="font-[var(--font-heading)] text-base font-bold text-[#13231e]">
                  5.5 Payment and Transaction Information
                </h3>
                <p>
                  Depending on the payment method and service provider, we may
                  process or receive:
                </p>
                <ul className="list-disc space-y-1 pl-5">
                  <li>Order value.</li>
                  <li>Transaction reference number.</li>
                  <li>Payment status.</li>
                  <li>Refund status.</li>
                  <li>Payment method.</li>
                  <li>Settlement and payout status.</li>
                  <li>
                    Bank account details required for authorised settlements.
                  </li>
                  <li>Transaction reconciliation information.</li>
                </ul>
                <p>
                  Payment card information and other sensitive payment
                  credentials may be processed directly by an authorised payment
                  service provider. The Company shall not knowingly store
                  prohibited authentication information such as card CVV values.
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="font-[var(--font-heading)] text-base font-bold text-[#13231e]">
                  5.6 Communication and Support Information
                </h3>
                <p>We may collect information shared through:</p>
                <ul className="list-disc space-y-1 pl-5">
                  <li>Contact forms.</li>
                  <li>Customer support requests.</li>
                  <li>Email communications.</li>
                  <li>Telephone support.</li>
                  <li>Complaint and grievance submissions.</li>
                  <li>Feedback and reviews.</li>
                  <li>Business enquiries.</li>
                  <li>Other authorised communication channels.</li>
                </ul>
              </div>

              <div className="space-y-2">
                <h3 className="font-[var(--font-heading)] text-base font-bold text-[#13231e]">
                  5.7 Technical and Security Information
                </h3>
                <p>We may process:</p>
                <ul className="list-disc space-y-1 pl-5">
                  <li>Login and authentication records.</li>
                  <li>Session identifiers.</li>
                  <li>Device and browser information.</li>
                  <li>Application diagnostic information.</li>
                  <li>Security event logs.</li>
                  <li>API access logs.</li>
                  <li>Fraud prevention and abuse detection information.</li>
                </ul>
              </div>
            </section>

            {/* 6 */}
            <section id="sec-6" className="space-y-5 border-t border-neutral-200 pt-8">
              <h2 className="font-[var(--font-heading)] text-xl font-bold text-[#13231e]">
                6. Purposes of Personal Data Processing
              </h2>
              <p>
                The Company may process personal data for the following
                purposes, subject to applicable law and the relevant lawful
                basis.
              </p>

              <div className="space-y-2">
                <h3 className="font-[var(--font-heading)] text-base font-bold text-[#13231e]">
                  6.1 Account Creation and Management
                </h3>
                <ul className="list-disc space-y-1 pl-5">
                  <li>Creating and maintaining user accounts.</li>
                  <li>Verifying account details.</li>
                  <li>Managing user profiles.</li>
                  <li>Providing account access.</li>
                  <li>Maintaining account security.</li>
                </ul>
              </div>

              <div className="space-y-2">
                <h3 className="font-[var(--font-heading)] text-base font-bold text-[#13231e]">
                  6.2 Order and Service Management
                </h3>
                <ul className="list-disc space-y-1 pl-5">
                  <li>Receiving and processing orders.</li>
                  <li>
                    Connecting customers with relevant vendors or restaurants.
                  </li>
                  <li>Coordinating order preparation.</li>
                  <li>Arranging delivery.</li>
                  <li>Providing order status and updates.</li>
                  <li>Managing cancellations, refunds and replacements.</li>
                </ul>
              </div>

              <div className="space-y-2">
                <h3 className="font-[var(--font-heading)] text-base font-bold text-[#13231e]">
                  6.3 Vendor and Restaurant Operations
                </h3>
                <ul className="list-disc space-y-1 pl-5">
                  <li>Vendor onboarding and verification.</li>
                  <li>Maintaining business and product listings.</li>
                  <li>Processing vendor orders.</li>
                  <li>Managing settlements.</li>
                  <li>Communicating operational updates.</li>
                  <li>Maintaining compliance and transaction records.</li>
                </ul>
              </div>

              <div className="space-y-2">
                <h3 className="font-[var(--font-heading)] text-base font-bold text-[#13231e]">
                  6.4 Delivery Partner Operations
                </h3>
                <ul className="list-disc space-y-1 pl-5">
                  <li>Delivery partner onboarding.</li>
                  <li>Assignment of delivery requests.</li>
                  <li>Delivery coordination.</li>
                  <li>Route and order status management.</li>
                  <li>Payment and payout processing.</li>
                  <li>Operational support and safety management.</li>
                </ul>
              </div>

              <div className="space-y-2">
                <h3 className="font-[var(--font-heading)] text-base font-bold text-[#13231e]">
                  6.5 Payments and Financial Reconciliation
                </h3>
                <ul className="list-disc space-y-1 pl-5">
                  <li>
                    Processing payment instructions through approved providers.
                  </li>
                  <li>Recording transaction status.</li>
                  <li>Managing refunds.</li>
                  <li>Reconciling payments and settlements.</li>
                  <li>Processing authorised payouts.</li>
                  <li>Preventing payment fraud and misuse.</li>
                </ul>
              </div>

              <div className="space-y-2">
                <h3 className="font-[var(--font-heading)] text-base font-bold text-[#13231e]">
                  6.6 Customer Support and Grievance Handling
                </h3>
                <ul className="list-disc space-y-1 pl-5">
                  <li>Responding to enquiries.</li>
                  <li>Investigating complaints.</li>
                  <li>Resolving disputes.</li>
                  <li>Managing refund requests.</li>
                  <li>Handling privacy requests.</li>
                  <li>Maintaining complaint records.</li>
                </ul>
              </div>

              <div className="space-y-2">
                <h3 className="font-[var(--font-heading)] text-base font-bold text-[#13231e]">
                  6.7 Website Functionality and Improvement
                </h3>
                <ul className="list-disc space-y-1 pl-5">
                  <li>Operating the website.</li>
                  <li>Maintaining website security.</li>
                  <li>Improving website navigation.</li>
                  <li>Understanding visitor interaction.</li>
                  <li>Diagnosing technical issues.</li>
                  <li>Improving website performance.</li>
                </ul>
              </div>

              <div className="space-y-2">
                <h3 className="font-[var(--font-heading)] text-base font-bold text-[#13231e]">
                  6.8 Marketing and Communication
                </h3>
                <p>
                  Where permitted and subject to applicable consent
                  requirements:
                </p>
                <ul className="list-disc space-y-1 pl-5">
                  <li>Sending service-related notifications.</li>
                  <li>Communicating offers and promotions.</li>
                  <li>Providing relevant business updates.</li>
                  <li>Measuring campaign performance.</li>
                  <li>Sending newsletters or marketing communications.</li>
                </ul>
                <p>
                  Individuals may opt out of promotional communications through
                  the available unsubscribe or preference mechanism. Necessary
                  service and transaction communications may continue where
                  legally permitted.
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="font-[var(--font-heading)] text-base font-bold text-[#13231e]">
                  6.9 Legal and Regulatory Compliance
                </h3>
                <ul className="list-disc space-y-1 pl-5">
                  <li>Meeting applicable legal obligations.</li>
                  <li>Maintaining statutory and financial records.</li>
                  <li>Responding to lawful requests.</li>
                  <li>Investigating suspected fraud or misuse.</li>
                  <li>Exercising or defending legal claims.</li>
                </ul>
              </div>
            </section>

            {/* 7 */}
            <section id="sec-7" className="space-y-3 border-t border-neutral-200 pt-8">
              <h2 className="font-[var(--font-heading)] text-xl font-bold text-[#13231e]">
                7. Lawful Basis and Consent
              </h2>
              <p>
                The Company shall process personal data only where it has an
                appropriate legal basis under applicable law. Depending on the
                relevant activity, processing may be based on:
              </p>
              <ol className="list-decimal space-y-1 pl-5">
                <li>Consent of the individual, where required.</li>
                <li>
                  Certain legitimate or legally recognised grounds available
                  under applicable law.
                </li>
                <li>Compliance with legal or regulatory obligations.</li>
                <li>
                  Other grounds expressly permitted under applicable
                  legislation.
                </li>
              </ol>
              <p>
                Where consent is relied upon, the Company shall provide
                appropriate information about:
              </p>
              <ul className="list-disc space-y-1 pl-5">
                <li>The personal data being collected.</li>
                <li>The purpose of processing.</li>
                <li>The manner of processing.</li>
                <li>The relevant consent mechanism.</li>
                <li>How consent may be withdrawn.</li>
                <li>How privacy-related requests may be submitted.</li>
              </ul>
              <p>
                Consent shall be obtained through an appropriate affirmative
                action wherever required. The Company shall not treat silence,
                inactivity or mere continued browsing as consent where
                affirmative consent is legally required.
              </p>
            </section>

            {/* 8 */}
            <section id="sec-8" className="space-y-3 border-t border-neutral-200 pt-8">
              <h2 className="font-[var(--font-heading)] text-xl font-bold text-[#13231e]">
                8. Consent Management and Withdrawal
              </h2>
              <p>
                Where personal data processing is based on consent, individuals
                may withdraw their consent through the available mechanism or by
                contacting the Company. The Company shall provide a reasonable
                process for:
              </p>
              <ul className="list-disc space-y-1 pl-5">
                <li>Recording consent.</li>
                <li>
                  Recording the date and time of consent, where appropriate.
                </li>
                <li>Identifying the relevant notice or purpose.</li>
                <li>Recording withdrawal requests.</li>
                <li>Updating applicable processing preferences.</li>
                <li>Communicating the effect of withdrawal.</li>
              </ul>
              <p>
                Withdrawal of consent shall not invalidate processing lawfully
                undertaken before withdrawal. Where consent is withdrawn, the
                Company shall stop or restrict the relevant processing as
                required by applicable law, unless another lawful basis permits
                continued processing. Certain services or features may become
                unavailable where the withdrawn consent is necessary for their
                operation.
              </p>
            </section>

            {/* 9 */}
            <section id="sec-9" className="space-y-5 border-t border-neutral-200 pt-8">
              <h2 className="font-[var(--font-heading)] text-xl font-bold text-[#13231e]">
                9. Cookies and Similar Technologies
              </h2>
              <p>
                The Company&apos;s website may use cookies and similar browser
                technologies to support website operations, security,
                preferences, analytics and other disclosed purposes.
              </p>

              <div className="space-y-2">
                <h3 className="font-[var(--font-heading)] text-base font-bold text-[#13231e]">
                  9.1 What Are Cookies?
                </h3>
                <p>
                  Cookies are small text files or identifiers stored on a
                  user&apos;s browser or device when visiting a website. They
                  may be temporary or persistent.
                </p>
                <ul className="list-disc space-y-1 pl-5">
                  <li>
                    <strong className="font-semibold text-[#13231e]">
                      Session Cookies:
                    </strong>{" "}
                    Generally expire when the browser session ends.
                  </li>
                  <li>
                    <strong className="font-semibold text-[#13231e]">
                      Persistent Cookies:
                    </strong>{" "}
                    Remain stored for a specified period or until deleted by the
                    user or browser.
                  </li>
                </ul>
              </div>

              <div className="space-y-3">
                <h3 className="font-[var(--font-heading)] text-base font-bold text-[#13231e]">
                  9.2 Categories of Cookies
                </h3>
                <p>
                  Depending on the actual website configuration, the Company may
                  use the following categories:
                </p>

                <div>
                  <p className="font-semibold text-[#13231e]">
                    A. Strictly Necessary Cookies
                  </p>
                  <p className="mb-1">
                    These support essential website functions, including:
                  </p>
                  <ul className="list-disc space-y-1 pl-5">
                    <li>Website security.</li>
                    <li>Session management.</li>
                    <li>Network management.</li>
                    <li>Load balancing.</li>
                    <li>Essential navigation.</li>
                    <li>Fraud and abuse prevention.</li>
                    <li>Cookie preference storage.</li>
                  </ul>
                  <p className="mt-1">
                    These cookies may remain active where necessary for essential
                    website functionality.
                  </p>
                </div>

                <div>
                  <p className="font-semibold text-[#13231e]">
                    B. Functional Cookies
                  </p>
                  <p className="mb-1">These may remember:</p>
                  <ul className="list-disc space-y-1 pl-5">
                    <li>Language preferences.</li>
                    <li>Display settings.</li>
                    <li>Website preferences.</li>
                    <li>Previously selected settings.</li>
                  </ul>
                  <p className="mt-1">
                    Where required, these cookies shall be activated only after
                    appropriate consent.
                  </p>
                </div>

                <div>
                  <p className="font-semibold text-[#13231e]">
                    C. Analytics and Performance Cookies
                  </p>
                  <p className="mb-1">These may help understand:</p>
                  <ul className="list-disc space-y-1 pl-5">
                    <li>Pages visited.</li>
                    <li>Website traffic.</li>
                    <li>Time spent on pages.</li>
                    <li>Referral sources.</li>
                    <li>Browser and device information.</li>
                    <li>Navigation patterns.</li>
                    <li>Technical errors and performance.</li>
                  </ul>
                  <p className="mt-1">
                    Optional analytics cookies shall remain disabled until the
                    required consent is obtained.
                  </p>
                </div>

                <div>
                  <p className="font-semibold text-[#13231e]">
                    D. Marketing and Advertising Cookies
                  </p>
                  <p className="mb-1">Where enabled, these may support:</p>
                  <ul className="list-disc space-y-1 pl-5">
                    <li>Advertisement measurement.</li>
                    <li>Campaign performance.</li>
                    <li>Conversion tracking.</li>
                    <li>Marketing effectiveness.</li>
                    <li>Advertising frequency management.</li>
                  </ul>
                  <p className="mt-1">
                    Optional marketing cookies shall remain disabled until the
                    required consent is obtained.
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <h3 className="font-[var(--font-heading)] text-base font-bold text-[#13231e]">
                  9.3 First-Party and Third-Party Cookies
                </h3>
                <p>
                  First-party cookies are set by the Company&apos;s website.
                  Third-party cookies may be set by service providers integrated
                  into the website. The Company shall maintain an appropriate
                  record of the cookies actually used.
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="font-[var(--font-heading)] text-base font-bold text-[#13231e]">
                  9.4 Cookie Preference Management
                </h3>
                <p>
                  Where applicable, visitors shall be provided with an
                  appropriate cookie preference mechanism offering options such
                  as:
                </p>
                <ul className="list-disc space-y-1 pl-5">
                  <li>Accept All.</li>
                  <li>Reject Optional.</li>
                  <li>Manage Preferences.</li>
                </ul>
                <p>
                  Optional cookie categories shall be controlled according to
                  the visitor&apos;s choices and applicable legal requirements.
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="font-[var(--font-heading)] text-base font-bold text-[#13231e]">
                  9.5 Changing or Withdrawing Cookie Preferences
                </h3>
                <p>
                  Visitors may change their cookie preferences through the
                  website&apos;s cookie settings mechanism, where implemented.
                  Withdrawing consent shall prevent future use of the affected
                  optional cookies and technologies as required. Previously
                  stored cookies may also need to be deleted through browser
                  settings.
                </p>
              </div>
            </section>

            {/* 10 */}
            <section id="sec-10" className="space-y-5 border-t border-neutral-200 pt-8">
              <h2 className="font-[var(--font-heading)] text-xl font-bold text-[#13231e]">
                10. Website Tracking Technologies
              </h2>
              <p>
                Apart from cookies, the Company may use other tracking
                technologies to understand website usage, improve performance,
                maintain security and measure authorised marketing activities.
              </p>

              <div className="space-y-2">
                <h3 className="font-[var(--font-heading)] text-base font-bold text-[#13231e]">
                  10.1 Tracking Pixels
                </h3>
                <p>Tracking pixels may help measure:</p>
                <ul className="list-disc space-y-1 pl-5">
                  <li>Website page visits.</li>
                  <li>Marketing campaign interactions.</li>
                  <li>Advertisement performance.</li>
                  <li>Website conversions.</li>
                </ul>
              </div>

              <div className="space-y-2">
                <h3 className="font-[var(--font-heading)] text-base font-bold text-[#13231e]">
                  10.2 Web Beacons
                </h3>
                <p>
                  Web beacons may help determine whether a webpage, email or
                  digital resource has been accessed.
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="font-[var(--font-heading)] text-base font-bold text-[#13231e]">
                  10.3 Analytics Scripts and Tags
                </h3>
                <p>Analytics scripts and tags may collect information about:</p>
                <ul className="list-disc space-y-1 pl-5">
                  <li>Website traffic.</li>
                  <li>Page navigation.</li>
                  <li>Visitor interactions.</li>
                  <li>Website errors.</li>
                  <li>Performance.</li>
                  <li>Referral sources.</li>
                </ul>
              </div>

              <div className="space-y-2">
                <h3 className="font-[var(--font-heading)] text-base font-bold text-[#13231e]">
                  10.4 Advertising and Conversion Tracking
                </h3>
                <p>
                  Where enabled, advertising technologies may help measure the
                  effectiveness of marketing campaigns and interactions with
                  advertising content.
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="font-[var(--font-heading)] text-base font-bold text-[#13231e]">
                  10.5 Session Tracking Technologies
                </h3>
                <p>
                  Session technologies may support website sessions, navigation,
                  form functionality, security and technical troubleshooting.
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="font-[var(--font-heading)] text-base font-bold text-[#13231e]">
                  10.6 Local Storage and Session Storage
                </h3>
                <p>
                  The website may use browser storage mechanisms to remember
                  settings, preferences and session-related information. Where
                  required, appropriate consent shall be obtained before
                  optional storage technologies are activated.
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="font-[var(--font-heading)] text-base font-bold text-[#13231e]">
                  10.7 Server Logs
                </h3>
                <p>
                  Website servers may automatically generate technical logs
                  containing:
                </p>
                <ul className="list-disc space-y-1 pl-5">
                  <li>IP address.</li>
                  <li>Date and time of access.</li>
                  <li>Requested page or resource.</li>
                  <li>Browser and operating system information.</li>
                  <li>Technical response status.</li>
                  <li>Referring webpage.</li>
                  <li>Security-related events.</li>
                </ul>
                <p>
                  These records may be used for website security,
                  troubleshooting and operational monitoring.
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="font-[var(--font-heading)] text-base font-bold text-[#13231e]">
                  10.8 Device and Browser Information
                </h3>
                <p>Technical information may include:</p>
                <ul className="list-disc space-y-1 pl-5">
                  <li>Browser type and version.</li>
                  <li>Operating system.</li>
                  <li>Device category.</li>
                  <li>Screen resolution.</li>
                  <li>Language settings.</li>
                  <li>Network-related information.</li>
                </ul>
                <p>
                  The Company shall avoid collecting unnecessary device
                  information.
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="font-[var(--font-heading)] text-base font-bold text-[#13231e]">
                  10.9 Tracking Technology Restrictions
                </h3>
                <p>
                  The Company shall not knowingly permit unauthorised or
                  undisclosed tracking scripts to collect personal data.
                  Optional tracking technologies shall respect applicable
                  consent requirements and user preferences.
                </p>
              </div>
            </section>

            {/* 11 */}
            <section id="sec-11" className="space-y-3 border-t border-neutral-200 pt-8">
              <h2 className="font-[var(--font-heading)] text-xl font-bold text-[#13231e]">
                11. GPS and Location Information
              </h2>
              <p>
                Certain Company services may require location information to
                support delivery and operational functionality. Depending on the
                service and permissions granted, location information may be
                used for:
              </p>
              <ul className="list-disc space-y-1 pl-5">
                <li>Identifying service availability.</li>
                <li>Confirming delivery addresses.</li>
                <li>Supporting delivery assignment.</li>
                <li>Route coordination.</li>
                <li>Providing delivery status.</li>
                <li>Improving operational efficiency.</li>
                <li>Preventing misuse or fraudulent activity.</li>
              </ul>
              <p>
                Location access shall be requested through an appropriate device
                or application permission mechanism where applicable. The
                Company shall explain the purpose of location access at the
                relevant point of collection. Location collection shall be
                limited to the purpose, duration and extent reasonably necessary
                and permitted by applicable law. Users may manage device-level
                location permissions through their device settings. Disabling
                location permissions may affect certain service features.
              </p>
            </section>

            {/* 12 */}
            <section id="sec-12" className="space-y-4 border-t border-neutral-200 pt-8">
              <h2 className="font-[var(--font-heading)] text-xl font-bold text-[#13231e]">
                12. Third-Party Service Providers and Data Sharing
              </h2>
              <p>
                The Company may engage authorised third-party service providers
                to support its business and digital operations. These may
                include:
              </p>
              <ul className="list-disc space-y-1 pl-5">
                <li>Cloud hosting providers.</li>
                <li>Payment gateway providers.</li>
                <li>Banking and payout service providers.</li>
                <li>SMS and OTP service providers.</li>
                <li>Email and communication providers.</li>
                <li>Analytics and performance providers.</li>
                <li>Security and anti-spam providers.</li>
                <li>Maps and location service providers.</li>
                <li>Customer support platforms.</li>
                <li>Software development and maintenance providers.</li>
              </ul>
              <p>
                Personal data may be shared with such providers only to the
                extent necessary for the relevant purpose and subject to
                appropriate contractual, technical and organisational safeguards.
                Where required, the Company shall enter into appropriate data
                processing or confidentiality agreements.
              </p>

              <div className="space-y-1">
                <h3 className="font-[var(--font-heading)] text-base font-bold text-[#13231e]">
                  12.1 Vendor and Restaurant Information
                </h3>
                <p>
                  Relevant information may be shared between customers and
                  vendors or restaurants to fulfil orders and provide associated
                  services.
                </p>
              </div>
              <div className="space-y-1">
                <h3 className="font-[var(--font-heading)] text-base font-bold text-[#13231e]">
                  12.2 Delivery Partner Information
                </h3>
                <p>
                  Relevant customer and order information may be shared with
                  assigned delivery partners to complete delivery.
                </p>
              </div>
              <div className="space-y-1">
                <h3 className="font-[var(--font-heading)] text-base font-bold text-[#13231e]">
                  12.3 Payment Providers
                </h3>
                <p>
                  Payment-related information may be processed by approved
                  payment providers in accordance with their applicable terms
                  and privacy practices.
                </p>
              </div>
              <div className="space-y-1">
                <h3 className="font-[var(--font-heading)] text-base font-bold text-[#13231e]">
                  12.4 Legal and Regulatory Authorities
                </h3>
                <p>
                  The Company may disclose information where required by
                  applicable law, a valid legal process or a lawful direction
                  from an authorised authority.
                </p>
              </div>
              <div className="space-y-1">
                <h3 className="font-[var(--font-heading)] text-base font-bold text-[#13231e]">
                  12.5 Corporate Transactions
                </h3>
                <p>
                  Information may be disclosed in connection with a merger,
                  restructuring, acquisition or transfer of business, subject to
                  applicable legal requirements and appropriate safeguards. The
                  Company shall not knowingly sell personal data to third
                  parties for their independent commercial use.
                </p>
              </div>
            </section>

            {/* 13 */}
            <section id="sec-13" className="space-y-3 border-t border-neutral-200 pt-8">
              <h2 className="font-[var(--font-heading)] text-xl font-bold text-[#13231e]">
                13. Data Processors and Service Provider Responsibilities
              </h2>
              <p>
                Where a third party processes personal data on behalf of the
                Company, the Company shall take appropriate steps to ensure that
                the service provider:
              </p>
              <ul className="list-disc space-y-1 pl-5">
                <li>Processes data only for authorised purposes.</li>
                <li>Maintains appropriate confidentiality.</li>
                <li>Implements suitable security safeguards.</li>
                <li>Restricts access to authorised personnel.</li>
                <li>
                  Reports relevant security incidents as contractually required.
                </li>
                <li>Does not misuse or independently disclose personal data.</li>
                <li>
                  Returns or deletes data when required under the applicable
                  arrangement, subject to legal obligations.
                </li>
              </ul>
              <p>
                The Company shall review service providers according to the
                nature and sensitivity of the data they process.
              </p>
            </section>

            {/* 14 */}
            <section id="sec-14" className="space-y-3 border-t border-neutral-200 pt-8">
              <h2 className="font-[var(--font-heading)] text-xl font-bold text-[#13231e]">
                14. International Data Transfers
              </h2>
              <p>
                Some service providers may process or store information outside
                India, depending on their infrastructure and service
                arrangements. Where personal data is transferred outside India,
                the Company shall follow applicable Indian legal requirements,
                including any restrictions, conditions or government
                notifications in force. The Company shall take appropriate
                contractual and security measures for such transfers where
                required.
              </p>
            </section>

            {/* 15 */}
            <section id="sec-15" className="space-y-3 border-t border-neutral-200 pt-8">
              <h2 className="font-[var(--font-heading)] text-xl font-bold text-[#13231e]">
                15. Data Retention and Storage
              </h2>
              <p>
                The Company shall retain personal data only for as long as
                reasonably necessary for the purpose for which it was collected,
                subject to applicable legal and regulatory retention
                requirements. Retention periods may depend on:
              </p>
              <ul className="list-disc space-y-1 pl-5">
                <li>The nature of the information.</li>
                <li>The purpose of processing.</li>
                <li>The relevant business relationship.</li>
                <li>Legal and tax requirements.</li>
                <li>Transaction and financial recordkeeping requirements.</li>
                <li>Security and dispute resolution requirements.</li>
                <li>Applicable limitation periods.</li>
              </ul>
              <p>
                The Company shall establish appropriate retention periods for
                different data categories.
              </p>
            </section>

            {/* 16 */}
            <section id="sec-16" className="space-y-3 border-t border-neutral-200 pt-8">
              <h2 className="font-[var(--font-heading)] text-xl font-bold text-[#13231e]">
                16. Data Deletion and Anonymisation
              </h2>
              <p>
                When personal data is no longer required for its lawful purpose,
                the Company shall take appropriate steps to delete, erase or
                anonymise it, subject to applicable legal retention
                requirements. Deletion may include:
              </p>
              <ul className="list-disc space-y-1 pl-5">
                <li>Removing information from active systems.</li>
                <li>Deleting or disabling unnecessary user accounts.</li>
                <li>Removing data from applicable operational databases.</li>
                <li>Deleting unnecessary documents.</li>
                <li>Applying deletion schedules to backup systems.</li>
                <li>Anonymising information where appropriate.</li>
              </ul>
              <p>
                Some records may need to be retained for statutory, financial,
                security or legal purposes even after an account is closed or a
                consent is withdrawn, where permitted or required by applicable
                law. The Company shall document applicable retention and
                deletion procedures.
              </p>
            </section>

            {/* 17 */}
            <section id="sec-17" className="space-y-4 border-t border-neutral-200 pt-8">
              <h2 className="font-[var(--font-heading)] text-xl font-bold text-[#13231e]">
                17. Data Principal / User Rights
              </h2>
              <p>
                Subject to applicable law and its commencement, individuals may
                have rights relating to their personal data. These may include:
              </p>

              <div className="space-y-1">
                <h3 className="font-[var(--font-heading)] text-base font-bold text-[#13231e]">
                  17.1 Right to Access Information
                </h3>
                <p>
                  To obtain information about personal data processed by the
                  Company and related processing activities, as provided by
                  applicable law.
                </p>
              </div>
              <div className="space-y-1">
                <h3 className="font-[var(--font-heading)] text-base font-bold text-[#13231e]">
                  17.2 Right to Correction
                </h3>
                <p>
                  To request correction of inaccurate or misleading personal
                  data.
                </p>
              </div>
              <div className="space-y-1">
                <h3 className="font-[var(--font-heading)] text-base font-bold text-[#13231e]">
                  17.3 Right to Completion
                </h3>
                <p>
                  To request completion of incomplete personal data, where
                  applicable.
                </p>
              </div>
              <div className="space-y-1">
                <h3 className="font-[var(--font-heading)] text-base font-bold text-[#13231e]">
                  17.4 Right to Erasure
                </h3>
                <p>
                  To request erasure of personal data where the applicable legal
                  conditions are satisfied and retention is not otherwise
                  legally required.
                </p>
              </div>
              <div className="space-y-1">
                <h3 className="font-[var(--font-heading)] text-base font-bold text-[#13231e]">
                  17.5 Right to Withdraw Consent
                </h3>
                <p>
                  To withdraw consent where processing is based on consent.
                </p>
              </div>
              <div className="space-y-1">
                <h3 className="font-[var(--font-heading)] text-base font-bold text-[#13231e]">
                  17.6 Right to Grievance Redressal
                </h3>
                <p>
                  To raise a privacy-related complaint through the
                  Company&apos;s designated grievance mechanism.
                </p>
              </div>
              <div className="space-y-1">
                <h3 className="font-[var(--font-heading)] text-base font-bold text-[#13231e]">
                  17.7 Right to Nominate
                </h3>
                <p>
                  Where recognised under applicable law, an individual may
                  nominate another person to exercise specified rights in the
                  event of death or incapacity.
                </p>
              </div>
              <div className="space-y-1">
                <h3 className="font-[var(--font-heading)] text-base font-bold text-[#13231e]">
                  17.8 How to Exercise Rights
                </h3>
                <p>
                  Requests may be submitted through:{" "}
                  <strong className="font-semibold text-[#13231e]">
                    Grievance Email:{" "}
                  </strong>
                  <a
                    href="mailto:talktous@clanurban.in"
                    className="font-medium text-[#13231e] underline"
                  >
                    talktous@clanurban.in
                  </a>
                </p>
                <p>
                  The Company may request reasonable information to verify the
                  identity and authority of the person submitting the request.
                  Requests shall be handled within the timelines prescribed by
                  applicable law.
                </p>
              </div>
            </section>

            {/* 18 */}
            <section id="sec-18" className="space-y-3 border-t border-neutral-200 pt-8">
              <h2 className="font-[var(--font-heading)] text-xl font-bold text-[#13231e]">
                18. Children&apos;s Personal Data
              </h2>
              <p>
                The Company shall comply with applicable legal requirements
                relating to children&apos;s personal data. Where the law
                requires verifiable parental or lawful guardian consent, the
                Company shall implement an appropriate mechanism before
                processing such personal data. The Company shall not knowingly
                engage in prohibited tracking, behavioural monitoring or
                targeted advertising directed at children where restricted by
                applicable law.
              </p>
            </section>

            {/* 19 */}
            <section id="sec-19" className="space-y-3 border-t border-neutral-200 pt-8">
              <h2 className="font-[var(--font-heading)] text-xl font-bold text-[#13231e]">
                19. Data Security and Protection Measures
              </h2>
              <p>
                The Company shall implement reasonable technical and
                organisational safeguards to protect personal data and
                information systems against unauthorised access, use, alteration,
                disclosure, loss or destruction. Depending on the nature of the
                processing and associated risks, safeguards may include:
              </p>
              <ol className="list-decimal space-y-1 pl-5">
                <li>Role-based access control.</li>
                <li>Multi-factor authentication for privileged accounts.</li>
                <li>
                  Encryption of sensitive data in transit and at rest, where
                  appropriate.
                </li>
                <li>Secure password storage.</li>
                <li>API authentication and access restrictions.</li>
                <li>Cloud infrastructure security.</li>
                <li>Database access restrictions.</li>
                <li>Backup and restoration procedures.</li>
                <li>Security monitoring and logging.</li>
                <li>Vulnerability assessment and remediation.</li>
                <li>Employee and developer confidentiality obligations.</li>
                <li>Third-party security assessments.</li>
                <li>Secure software development practices.</li>
                <li>Periodic access reviews.</li>
                <li>Secure deletion and disposal procedures.</li>
              </ol>
              <p>
                Access to personal data shall be restricted to authorised
                persons who require it for legitimate business purposes.
              </p>
            </section>

            {/* 20 */}
            <section id="sec-20" className="space-y-3 border-t border-neutral-200 pt-8">
              <h2 className="font-[var(--font-heading)] text-xl font-bold text-[#13231e]">
                20. Data Breach and Security Incident Management
              </h2>
              <p>
                The Company shall maintain procedures for identifying,
                reporting, assessing, containing and responding to suspected or
                actual personal data breaches and other security incidents.
                Examples may include:
              </p>
              <ul className="list-disc space-y-1 pl-5">
                <li>Unauthorised access to customer information.</li>
                <li>Loss or theft of a device containing personal data.</li>
                <li>Accidental disclosure of personal data.</li>
                <li>Database compromise.</li>
                <li>Unauthorised access to application accounts.</li>
                <li>Malware or ransomware incidents.</li>
                <li>Exposure of API credentials.</li>
                <li>Unauthorised alteration or deletion of information.</li>
              </ul>
              <p>The Company shall:</p>
              <ol className="list-decimal space-y-1 pl-5">
                <li>Receive and record incident reports.</li>
                <li>Assess the nature and extent of the incident.</li>
                <li>Take appropriate containment measures.</li>
                <li>Preserve relevant evidence.</li>
                <li>Assess affected individuals and information.</li>
                <li>Determine applicable notification obligations.</li>
                <li>
                  Notify affected individuals and authorities where required by
                  applicable law.
                </li>
                <li>Implement corrective and preventive measures.</li>
                <li>Maintain incident records.</li>
              </ol>
              <p>
                The Company&apos;s internal Data Breach &amp; Incident
                Management Policy shall govern the detailed operational
                response.
              </p>
            </section>

            {/* 21 */}
            <section id="sec-21" className="space-y-3 border-t border-neutral-200 pt-8">
              <h2 className="font-[var(--font-heading)] text-xl font-bold text-[#13231e]">
                21. Marketing and Commercial Communications
              </h2>
              <p>
                The Company may send service-related communications such as:
              </p>
              <ul className="list-disc space-y-1 pl-5">
                <li>Account verification messages.</li>
                <li>Order confirmations.</li>
                <li>Delivery updates.</li>
                <li>Payment and refund notifications.</li>
                <li>Security alerts.</li>
                <li>Customer support communications.</li>
              </ul>
              <p>
                Promotional messages, offers, advertisements and marketing
                communications shall be sent subject to applicable consent,
                communication and regulatory requirements. Individuals may opt
                out of promotional communications through the available
                unsubscribe or preference mechanism. Opting out of promotional
                messages shall not prevent the Company from sending essential
                service or transaction communications where legally permitted.
              </p>
            </section>

            {/* 22 */}
            <section id="sec-22" className="space-y-3 border-t border-neutral-200 pt-8">
              <h2 className="font-[var(--font-heading)] text-xl font-bold text-[#13231e]">
                22. Automated Processing and Analytics
              </h2>
              <p>
                The Company may use automated systems, analytics tools and
                software-based decision support for operational purposes,
                including:
              </p>
              <ul className="list-disc space-y-1 pl-5">
                <li>Order management.</li>
                <li>Delivery coordination.</li>
                <li>Fraud and misuse detection.</li>
                <li>Website performance analysis.</li>
                <li>Service improvement.</li>
                <li>Customer support operations.</li>
              </ul>
              <p>
                Where automated processing has legal or similarly significant
                effects on individuals, the Company shall assess and comply with
                applicable legal requirements. The Company shall not use
                automated systems to bypass applicable privacy rights or consent
                requirements.
              </p>
            </section>

            {/* 23 */}
            <section id="sec-23" className="space-y-3 border-t border-neutral-200 pt-8">
              <h2 className="font-[var(--font-heading)] text-xl font-bold text-[#13231e]">
                23. Information Accuracy and User Responsibilities
              </h2>
              <p>
                Users are responsible for providing accurate and updated
                information when using the Company&apos;s services. Users
                should:
              </p>
              <ul className="list-disc space-y-1 pl-5">
                <li>Keep their account details updated.</li>
                <li>Protect their login credentials.</li>
                <li>Avoid sharing account access.</li>
                <li>Report suspected unauthorised account activity.</li>
                <li>Provide accurate delivery and contact details.</li>
                <li>Use official channels for privacy and support requests.</li>
              </ul>
              <p>
                The Company shall take reasonable steps to maintain the accuracy
                of personal data used for its stated purposes.
              </p>
            </section>

            {/* 24 */}
            <section id="sec-24" className="space-y-3 border-t border-neutral-200 pt-8">
              <h2 className="font-[var(--font-heading)] text-xl font-bold text-[#13231e]">
                24. External Links and Third-Party Websites
              </h2>
              <p>
                The Company&apos;s website or applications may contain links to
                third-party websites, services or platforms. The privacy
                practices of those third parties are governed by their own
                policies. The Company does not control independent websites that
                it does not operate. Users should review the relevant privacy
                policies before sharing personal information with such third
                parties.
              </p>
            </section>

            {/* 25 */}
            <section id="sec-25" className="space-y-3 border-t border-neutral-200 pt-8">
              <h2 className="font-[var(--font-heading)] text-xl font-bold text-[#13231e]">
                25. Information Security and Privacy Responsibilities
              </h2>
              <p>
                The Company shall allocate appropriate responsibilities for
                privacy and data protection management. Relevant
                responsibilities may include:
              </p>
              <ul className="list-disc space-y-1 pl-5">
                <li>Management oversight.</li>
                <li>Privacy policy review.</li>
                <li>Consent management.</li>
                <li>User rights request handling.</li>
                <li>Vendor and processor due diligence.</li>
                <li>Data retention and deletion.</li>
                <li>Security implementation.</li>
                <li>Incident response.</li>
                <li>Compliance recordkeeping.</li>
              </ul>
              <p>
                Employees, developers, contractors and service providers with
                access to personal data must follow applicable Company policies,
                agreements and security procedures.
              </p>
            </section>

            {/* 26 */}
            <section id="sec-26" className="space-y-3 border-t border-neutral-200 pt-8">
              <h2 className="font-[var(--font-heading)] text-xl font-bold text-[#13231e]">
                26. Grievance Redressal
              </h2>
              <p>
                Individuals may contact the Company for privacy-related
                questions, complaints or concerns. The Company shall maintain an
                appropriate grievance redressal mechanism and address complaints
                within the timelines prescribed by applicable law.
              </p>
              <p>
                <strong className="font-semibold text-[#13231e]">
                  Grievance Email:{" "}
                </strong>
                <a
                  href="mailto:talktous@clanurban.in"
                  className="font-medium text-[#13231e] underline"
                >
                  talktous@clanurban.in
                </a>
              </p>
              <p>
                The Company shall communicate the outcome or further action on a
                complaint through the appropriate channel. For additional
                contact details, visit our{" "}
                <Link
                  href="/contact"
                  className="font-medium text-[#13231e] underline"
                >
                  Contact Us
                </Link>{" "}
                page.
              </p>
            </section>

            {/* 27 */}
            <section id="sec-27" className="space-y-3 border-t border-neutral-200 pt-8">
              <h2 className="font-[var(--font-heading)] text-xl font-bold text-[#13231e]">
                27. Changes to This Privacy Policy
              </h2>
              <p>
                The Company may update this policy from time to time to reflect:
              </p>
              <ul className="list-disc space-y-1 pl-5">
                <li>Changes in business operations.</li>
                <li>Changes in applications or website functionality.</li>
                <li>Introduction of new technologies.</li>
                <li>Changes in data collection or processing practices.</li>
                <li>Changes in third-party service providers.</li>
                <li>Changes in applicable laws or regulatory requirements.</li>
              </ul>
              <p>
                The revised policy shall be published on the Company&apos;s
                website with an updated version number and review or effective
                date. Where required by applicable law, the Company shall
                provide notice or obtain fresh consent for material changes to
                processing purposes. Individuals are encouraged to review this
                policy periodically.
              </p>
            </section>

            {/* 28 */}
            <section id="sec-28" className="space-y-3 border-t border-neutral-200 pt-8">
              <h2 className="font-[var(--font-heading)] text-xl font-bold text-[#13231e]">
                28. Applicable Law
              </h2>
              <p>
                This policy shall be interpreted in accordance with applicable
                laws of India, including, as relevant and to the extent in force
                and applicable:
              </p>
              <ol className="list-decimal space-y-1 pl-5">
                <li>Information Technology Act, 2000.</li>
                <li>
                  Information Technology (Reasonable Security Practices and
                  Procedures and Sensitive Personal Data or Information) Rules,
                  2011.
                </li>
                <li>Digital Personal Data Protection Act, 2023.</li>
                <li>
                  Applicable rules, commencement notifications and directions
                  issued under the above legislation.
                </li>
                <li>
                  Other applicable consumer, e-commerce, cybersecurity and
                  sector-specific requirements.
                </li>
              </ol>
              <p>
                The application of individual provisions shall depend on their
                commencement, applicability and the Company&apos;s actual
                activities. Nothing in this policy is intended to exclude or
                restrict any statutory right available to an individual.
              </p>
            </section>

            {/* 29 */}
            <section id="sec-29" className="space-y-3 border-t border-neutral-200 pt-8">
              <h2 className="font-[var(--font-heading)] text-xl font-bold text-[#13231e]">
                29. Declaration
              </h2>
              <p>
                Clan Urban (OPC) Private Limited publishes this Privacy Policy
                and Data Protection Notice to provide transparency regarding the
                collection, use, processing, storage, sharing and protection of
                personal data and related website information. The Company shall
                maintain appropriate privacy and security procedures, review its
                data processing activities periodically and implement safeguards
                in accordance with applicable legal requirements. This policy
                forms part of the Company&apos;s public privacy documentation
                and shall be read together with applicable service terms and
                notices.
              </p>
            </section>
          </article>
        </div>
      </main>

      <Footer />
    </>
  );
}
