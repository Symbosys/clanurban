import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export const metadata = {
  title: "Terms & Conditions | Clan Urban (OPC) Private Limited",
  description:
    "Terms & Conditions governing access to and use of the website, mobile applications, digital platforms and related services operated by Clan Urban (OPC) Private Limited.",
  openGraph: {
    title: "Terms & Conditions | Clan Urban (OPC) Private Limited",
    description:
      "Terms & Conditions effective 27 November 2026 for Clan Urban (OPC) Private Limited.",
    type: "website",
  },
};

const tocItems = [
  { id: "sec-1", label: "1. Introduction & Acceptance" },
  { id: "sec-2", label: "2. About the Company" },
  { id: "sec-3", label: "3. Definitions" },
  { id: "sec-4", label: "4. Eligibility & User Account" },
  { id: "sec-5", label: "5. Services & Availability" },
  { id: "sec-6", label: "6. Product Listings & Menu" },
  { id: "sec-7", label: "7. Pricing & Taxes" },
  { id: "sec-8", label: "8. Order Placement" },
  { id: "sec-9", label: "9. Payment Terms" },
  { id: "sec-10", label: "10. Cancellation Policy" },
  { id: "sec-11", label: "11. Refund & Replacement" },
  { id: "sec-12", label: "12. Shipping & Delivery" },
  { id: "sec-13", label: "13. Food Safety & Quality" },
  { id: "sec-14", label: "14. Vendor Partner Terms" },
  { id: "sec-15", label: "15. Delivery Partner Terms" },
  { id: "sec-16", label: "16. Promotions & Offers" },
  { id: "sec-17", label: "17. Support & Grievance" },
  { id: "sec-18", label: "18. Privacy & Personal Data" },
  { id: "sec-19", label: "19. Intellectual Property" },
  { id: "sec-20", label: "20. Prohibited Activities" },
  { id: "sec-21", label: "21. Security & Availability" },
  { id: "sec-22", label: "22. Third-Party Services" },
  { id: "sec-23", label: "23. Limitation of Liability" },
  { id: "sec-24", label: "24. Indemnity" },
  { id: "sec-25", label: "25. Suspension & Termination" },
  { id: "sec-26", label: "26. Force Majeure" },
  { id: "sec-27", label: "27. Changes to Terms" },
  { id: "sec-28", label: "28. Governing Law" },
  { id: "sec-29", label: "29. Severability" },
  { id: "sec-30", label: "30. Entire Agreement" },
  { id: "sec-31", label: "31. Contact Information" },
];

export default function TermsAndConditionsPage() {
  return (
    <>
      <Navbar />

      <main className="bg-white text-[#13231e]">
        {/* Clean Document Header */}
        <header className="border-b border-neutral-200 bg-[#fafbfa]">
          <div className="mx-auto max-w-[1160px] px-5 py-10 sm:py-12">
            <div className="mb-3 h-1 w-10 rounded-full bg-[#b8f34b]" />
            <h1 className="font-[var(--font-heading)] text-3xl font-extrabold tracking-tight text-[#13231e] sm:text-4xl">
              Terms &amp; Conditions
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
              <nav aria-label="Terms and Conditions sections">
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
                1. Introduction and Acceptance
              </h2>
              <p>
                These Terms &amp; Conditions (&ldquo;Terms&rdquo;) govern access
                to and use of the website, mobile applications, digital
                platforms and related services operated by Clan Urban (OPC)
                Private Limited (&ldquo;Company&rdquo;, &ldquo;we&rdquo;,
                &ldquo;our&rdquo; or &ldquo;us&rdquo;). The Company&apos;s
                digital platforms may include:
              </p>
              <ol className="list-decimal space-y-1 pl-5">
                <li>Company Website.</li>
                <li>Customer Mobile Application.</li>
                <li>Vendor / Restaurant Partner Application.</li>
                <li>Delivery Partner Application.</li>
                <li>Admin Panel and related digital systems.</li>
                <li>Other digital services or interfaces operated by the Company.</li>
              </ol>
              <p>
                By accessing, registering on or using the Company&apos;s
                platforms, users agree to comply with these Terms and applicable
                laws. Where a separate agreement, order-specific condition or
                additional service term applies, it shall be read together with
                these Terms. In case of inconsistency, the specific agreement or
                condition shall prevail for the subject it expressly governs, to
                the extent legally permissible.
              </p>
              <p>
                If a user does not agree with these Terms, the user should
                discontinue use of the relevant platform or service. Where
                affirmative acceptance is required, the Company may obtain
                acceptance through a checkbox, button, electronic confirmation
                or another appropriate mechanism.
              </p>
            </section>

            {/* 2 */}
            <section id="sec-2" className="space-y-3 border-t border-neutral-200 pt-8">
              <h2 className="font-[var(--font-heading)] text-xl font-bold text-[#13231e]">
                2. About the Company and Its Platform
              </h2>
              <p>
                The Company operates a technology-enabled platform that may
                facilitate interactions between customers, restaurants, food
                vendors and delivery partners. Depending on the particular
                service and transaction, the platform may support:
              </p>
              <ul className="list-disc space-y-1 pl-5">
                <li>Discovery of restaurants and food vendors.</li>
                <li>Display of food products, menus and prices.</li>
                <li>Online order placement.</li>
                <li>Order confirmation and processing.</li>
                <li>Payment facilitation through approved payment providers.</li>
                <li>Coordination of order preparation.</li>
                <li>
                  Delivery coordination through delivery partners or authorised
                  logistics providers.
                </li>
                <li>Order tracking and customer support.</li>
                <li>Refund, cancellation and complaint management.</li>
              </ul>
              <p>
                The exact role of the Company and the relevant seller may vary
                depending on the transaction. The applicable seller, order
                details and relevant transaction information shall be disclosed
                through the platform or order confirmation wherever applicable.
              </p>
            </section>

            {/* 3 */}
            <section id="sec-3" className="space-y-3 border-t border-neutral-200 pt-8">
              <h2 className="font-[var(--font-heading)] text-xl font-bold text-[#13231e]">
                3. Definitions
              </h2>
              <p>For these Terms:</p>
              <dl className="space-y-2.5">
                <div>
                  <dt className="inline font-semibold text-[#13231e]">
                    Platform:{" "}
                  </dt>
                  <dd className="inline">
                    The Company&apos;s website, mobile applications, software,
                    interfaces and related digital services.
                  </dd>
                </div>
                <div>
                  <dt className="inline font-semibold text-[#13231e]">
                    Customer / User:{" "}
                  </dt>
                  <dd className="inline">
                    Any individual accessing or using the Company&apos;s
                    platform or services.
                  </dd>
                </div>
                <div>
                  <dt className="inline font-semibold text-[#13231e]">
                    Vendor:{" "}
                  </dt>
                  <dd className="inline">
                    A food seller, raw food supplier or other approved business
                    listed on the platform.
                  </dd>
                </div>
                <div>
                  <dt className="inline font-semibold text-[#13231e]">
                    Restaurant Partner:{" "}
                  </dt>
                  <dd className="inline">
                    A restaurant or food business offering prepared food through
                    the platform.
                  </dd>
                </div>
                <div>
                  <dt className="inline font-semibold text-[#13231e]">
                    Delivery Partner:{" "}
                  </dt>
                  <dd className="inline">
                    An individual or authorised delivery service engaged or
                    coordinated for delivery services.
                  </dd>
                </div>
                <div>
                  <dt className="inline font-semibold text-[#13231e]">Order: </dt>
                  <dd className="inline">
                    A request placed by a customer for food products, prepared
                    food or related services through the platform.
                  </dd>
                </div>
                <div>
                  <dt className="inline font-semibold text-[#13231e]">
                    Seller:{" "}
                  </dt>
                  <dd className="inline">
                    The entity identified as the seller for a particular
                    transaction.
                  </dd>
                </div>
                <div>
                  <dt className="inline font-semibold text-[#13231e]">
                    Order Value:{" "}
                  </dt>
                  <dd className="inline">
                    The amount payable for the products or services included in
                    an order, excluding or including additional charges as
                    expressly shown during checkout.
                  </dd>
                </div>
                <div>
                  <dt className="inline font-semibold text-[#13231e]">
                    Delivery Charge:{" "}
                  </dt>
                  <dd className="inline">
                    A charge, if applicable, displayed for delivery services.
                  </dd>
                </div>
                <div>
                  <dt className="inline font-semibold text-[#13231e]">
                    Business Day:{" "}
                  </dt>
                  <dd className="inline">
                    A day on which the relevant banks and payment service
                    providers are ordinarily operational, excluding applicable
                    holidays.
                  </dd>
                </div>
                <div>
                  <dt className="inline font-semibold text-[#13231e]">
                    Personal Data:{" "}
                  </dt>
                  <dd className="inline">
                    Personal data as defined under applicable data protection
                    law.
                  </dd>
                </div>
              </dl>
            </section>

            {/* 4 */}
            <section id="sec-4" className="space-y-4 border-t border-neutral-200 pt-8">
              <h2 className="font-[var(--font-heading)] text-xl font-bold text-[#13231e]">
                4. Eligibility and User Account
              </h2>

              <div className="space-y-1.5">
                <h3 className="font-[var(--font-heading)] text-base font-bold text-[#13231e]">
                  4.1 Eligibility
                </h3>
                <p>
                  Users must have the legal capacity to enter into a binding
                  agreement under applicable Indian law. Where a person uses the
                  platform on behalf of a business, that person confirms that
                  they are authorised to represent that business.
                </p>
              </div>

              <div className="space-y-1.5">
                <h3 className="font-[var(--font-heading)] text-base font-bold text-[#13231e]">
                  4.2 Account Registration
                </h3>
                <p>
                  Certain services may require account registration. Users may
                  be required to provide:
                </p>
                <ul className="list-disc space-y-1 pl-5">
                  <li>Name.</li>
                  <li>Mobile number.</li>
                  <li>Email address.</li>
                  <li>Delivery address.</li>
                  <li>
                    Other information reasonably required for the relevant
                    service.
                  </li>
                </ul>
                <p>
                  Users must provide accurate, complete and updated information.
                </p>
              </div>

              <div className="space-y-1.5">
                <h3 className="font-[var(--font-heading)] text-base font-bold text-[#13231e]">
                  4.3 Account Security
                </h3>
                <p>
                  Users are responsible for maintaining the confidentiality of
                  their login credentials and for activities performed through
                  their accounts, subject to applicable law. Users must promptly
                  notify the Company of suspected unauthorised access.
                </p>
              </div>

              <div className="space-y-1.5">
                <h3 className="font-[var(--font-heading)] text-base font-bold text-[#13231e]">
                  4.4 Account Suspension
                </h3>
                <p>
                  The Company may restrict, suspend or terminate access where
                  there is reasonable evidence of:
                </p>
                <ul className="list-disc space-y-1 pl-5">
                  <li>Fraudulent activity.</li>
                  <li>Identity misuse.</li>
                  <li>Payment abuse.</li>
                  <li>Violation of these Terms.</li>
                  <li>Unlawful conduct.</li>
                  <li>Security threats.</li>
                  <li>Repeated misuse of the platform.</li>
                </ul>
                <p>
                  Any action shall be proportionate to the circumstances and
                  subject to applicable law and the user&apos;s statutory
                  rights.
                </p>
              </div>
            </section>

            {/* 5 */}
            <section id="sec-5" className="space-y-3 border-t border-neutral-200 pt-8">
              <h2 className="font-[var(--font-heading)] text-xl font-bold text-[#13231e]">
                5. Platform Services and Availability
              </h2>
              <p>
                The platform may display products, menus, services and offers
                from approved vendors or restaurants. Availability may depend
                on:
              </p>
              <ul className="list-disc space-y-1 pl-5">
                <li>Customer location.</li>
                <li>Vendor or restaurant operating hours.</li>
                <li>Product availability.</li>
                <li>Delivery partner availability.</li>
                <li>Serviceable delivery area.</li>
                <li>Weather, traffic or operational conditions.</li>
                <li>Technical availability of the platform.</li>
              </ul>
              <p>
                The Company does not guarantee that every product, vendor,
                restaurant or service will be available at all times or in every
                location. The Company may modify, suspend or discontinue a
                platform feature for maintenance, security, operational or legal
                reasons.
              </p>
            </section>

            {/* 6 */}
            <section id="sec-6" className="space-y-3 border-t border-neutral-200 pt-8">
              <h2 className="font-[var(--font-heading)] text-xl font-bold text-[#13231e]">
                6. Product Listings, Menu and Information
              </h2>
              <p>
                Products and services displayed on the platform may include:
              </p>
              <ul className="list-disc space-y-1 pl-5">
                <li>Raw chicken.</li>
                <li>Fish and seafood.</li>
                <li>Mutton and goat meat.</li>
                <li>Other raw food products.</li>
                <li>Prepared meals.</li>
                <li>Restaurant food.</li>
                <li>Other food-related products offered by approved sellers.</li>
              </ul>
              <p>Product information may include:</p>
              <ul className="list-disc space-y-1 pl-5">
                <li>Product name.</li>
                <li>Description.</li>
                <li>Quantity or weight.</li>
                <li>Price.</li>
                <li>Ingredients, where applicable.</li>
                <li>Product images.</li>
                <li>Preparation or handling information.</li>
                <li>Availability.</li>
                <li>
                  Relevant food safety or allergen information, where
                  applicable.
                </li>
              </ul>
              <p>
                The relevant seller is responsible for the accuracy of product,
                menu, ingredient, allergen, pricing and availability information
                supplied by that seller. The Company may review, correct,
                suspend or remove listings where information appears inaccurate,
                misleading, unlawful or unsafe. Product images are illustrative
                unless expressly stated otherwise. Actual appearance, colour,
                size or presentation may vary.
              </p>
            </section>

            {/* 7 */}
            <section id="sec-7" className="space-y-3 border-t border-neutral-200 pt-8">
              <h2 className="font-[var(--font-heading)] text-xl font-bold text-[#13231e]">
                7. Pricing, Taxes and Additional Charges
              </h2>
              <p>
                Prices displayed on the platform shall be those applicable at
                the time of checkout, subject to correction of manifest errors
                and applicable law. The amount payable may include:
              </p>
              <ol className="list-decimal space-y-1 pl-5">
                <li>Product or food price.</li>
                <li>Applicable taxes.</li>
                <li>Delivery charges.</li>
                <li>Other expressly disclosed charges, if applicable.</li>
                <li>
                  Discounts, promotional benefits or credits applied to the
                  order.
                </li>
              </ol>
              <p>
                The checkout page shall display the applicable charges before
                the customer confirms the order. The Company shall not knowingly
                impose undisclosed charges. If a pricing or listing error is
                identified, the Company may contact the customer before
                processing the affected order. Where the order cannot be
                fulfilled at the displayed terms, the customer may be offered
                cancellation and an appropriate refund.
              </p>
            </section>

            {/* 8 */}
            <section id="sec-8" className="space-y-4 border-t border-neutral-200 pt-8">
              <h2 className="font-[var(--font-heading)] text-xl font-bold text-[#13231e]">
                8. Order Placement and Confirmation
              </h2>

              <div className="space-y-1.5">
                <h3 className="font-[var(--font-heading)] text-base font-bold text-[#13231e]">
                  8.1 Placing an Order
                </h3>
                <p>
                  Customers may place orders through the available platform
                  interface by selecting products or food items, providing
                  required information and completing the checkout process.
                </p>
              </div>

              <div className="space-y-1.5">
                <h3 className="font-[var(--font-heading)] text-base font-bold text-[#13231e]">
                  8.2 Order Confirmation
                </h3>
                <p>
                  An order submission does not necessarily mean that the order
                  has been accepted by the relevant seller. Order acceptance may
                  depend on:
                </p>
                <ul className="list-disc space-y-1 pl-5">
                  <li>Product availability.</li>
                  <li>Vendor or restaurant confirmation.</li>
                  <li>Pricing and order validation.</li>
                  <li>Serviceability.</li>
                  <li>Payment status.</li>
                  <li>Operational capacity.</li>
                </ul>
                <p>
                  The platform shall communicate the relevant order status
                  through available notifications or other communication
                  channels.
                </p>
              </div>

              <div className="space-y-1.5">
                <h3 className="font-[var(--font-heading)] text-base font-bold text-[#13231e]">
                  8.3 Order Modification
                </h3>
                <p>
                  A customer may request modification before the order is
                  accepted or preparation begins, where operationally possible.
                  After acceptance or preparation, modifications may not be
                  possible.
                </p>
              </div>

              <div className="space-y-1.5">
                <h3 className="font-[var(--font-heading)] text-base font-bold text-[#13231e]">
                  8.4 Order Rejection
                </h3>
                <p>An order may be rejected or cancelled where:</p>
                <ul className="list-disc space-y-1 pl-5">
                  <li>Products are unavailable.</li>
                  <li>The seller cannot fulfil the order.</li>
                  <li>The delivery location is not serviceable.</li>
                  <li>
                    The order contains incorrect or incomplete information.
                  </li>
                  <li>A payment or technical issue prevents processing.</li>
                  <li>Fraud or misuse is reasonably suspected.</li>
                  <li>An exceptional operational or safety issue arises.</li>
                </ul>
                <p>
                  Where payment has been collected for an order that cannot be
                  fulfilled, the Company shall initiate an appropriate refund in
                  accordance with these Terms and applicable law.
                </p>
              </div>
            </section>

            {/* 9 */}
            <section id="sec-9" className="space-y-4 border-t border-neutral-200 pt-8">
              <h2 className="font-[var(--font-heading)] text-xl font-bold text-[#13231e]">
                9. Payment Terms
              </h2>

              <div className="space-y-1.5">
                <h3 className="font-[var(--font-heading)] text-base font-bold text-[#13231e]">
                  9.1 Accepted Payment Methods
                </h3>
                <p>
                  Depending on availability, the platform may support:
                </p>
                <ul className="list-disc space-y-1 pl-5">
                  <li>UPI.</li>
                  <li>Debit cards.</li>
                  <li>Credit cards.</li>
                  <li>Net banking.</li>
                  <li>Wallets or other approved payment methods.</li>
                  <li>Cash on Delivery, where enabled.</li>
                  <li>Other payment methods displayed at checkout.</li>
                </ul>
              </div>

              <div className="space-y-1.5">
                <h3 className="font-[var(--font-heading)] text-base font-bold text-[#13231e]">
                  9.2 Payment Service Providers
                </h3>
                <p>
                  Electronic payments may be processed through authorised
                  payment gateways, banks or other approved payment service
                  providers. Users may be subject to the applicable terms of
                  those providers.
                </p>
              </div>

              <div className="space-y-1.5">
                <h3 className="font-[var(--font-heading)] text-base font-bold text-[#13231e]">
                  9.3 Payment Confirmation
                </h3>
                <p>
                  An order may be processed after successful payment
                  confirmation or under another payment arrangement displayed at
                  checkout. A payment deduction without successful order
                  confirmation shall be handled through the applicable payment
                  verification and refund process.
                </p>
              </div>

              <div className="space-y-1.5">
                <h3 className="font-[var(--font-heading)] text-base font-bold text-[#13231e]">
                  9.4 Failed, Pending or Duplicate Payments
                </h3>
                <p>
                  Where a payment is pending, failed or duplicated, the Company
                  may verify the transaction with the relevant payment provider
                  or bank. The Company shall take appropriate steps to resolve
                  verified duplicate or erroneous charges.
                </p>
              </div>

              <div className="space-y-1.5">
                <h3 className="font-[var(--font-heading)] text-base font-bold text-[#13231e]">
                  9.5 Cash on Delivery
                </h3>
                <p>Where Cash on Delivery is available:</p>
                <ul className="list-disc space-y-1 pl-5">
                  <li>The customer must pay the amount displayed at checkout.</li>
                  <li>
                    The delivery partner or authorised collection person may
                    collect the amount.
                  </li>
                  <li>
                    The customer should obtain or retain the available order
                    payment confirmation.
                  </li>
                  <li>
                    Cash collection must be recorded through the applicable
                    system.
                  </li>
                </ul>
              </div>

              <div className="space-y-1.5">
                <h3 className="font-[var(--font-heading)] text-base font-bold text-[#13231e]">
                  9.6 Payment Security
                </h3>
                <p>
                  Customers must use their own authorised payment credentials
                  and must not share OTPs, passwords or authentication codes
                  with unauthorised persons. The Company shall not ask customers
                  to disclose card CVV values or banking passwords through
                  ordinary customer support communications.
                </p>
              </div>
            </section>

            {/* 10 */}
            <section id="sec-10" className="space-y-4 border-t border-neutral-200 pt-8">
              <h2 className="font-[var(--font-heading)] text-xl font-bold text-[#13231e]">
                10. Cancellation Policy
              </h2>

              <div className="space-y-1.5">
                <h3 className="font-[var(--font-heading)] text-base font-bold text-[#13231e]">
                  10.1 Customer-Initiated Cancellation
                </h3>
                <p>
                  Customers may request cancellation through the platform or
                  customer support.
                </p>
                <p>
                  <strong className="font-semibold text-[#13231e]">
                    Before vendor acceptance:{" "}
                  </strong>
                  A customer may cancel an order before it is accepted by the
                  relevant vendor or restaurant. Where payment has already been
                  collected, the Company shall initiate the applicable refund.
                </p>
                <p>
                  <strong className="font-semibold text-[#13231e]">
                    After vendor acceptance:{" "}
                  </strong>
                  Cancellation may be restricted once the seller has accepted
                  the order or preparation has started, particularly for
                  perishable food products. Any cancellation charge or
                  restriction must be disclosed before the order is confirmed
                  and must be consistent with applicable law.
                </p>
              </div>

              <div className="space-y-1.5">
                <h3 className="font-[var(--font-heading)] text-base font-bold text-[#13231e]">
                  10.2 Company or Seller-Initiated Cancellation
                </h3>
                <p>An order may be cancelled where:</p>
                <ul className="list-disc space-y-1 pl-5">
                  <li>The product is unavailable.</li>
                  <li>The seller cannot fulfil the order.</li>
                  <li>The delivery service becomes unavailable.</li>
                  <li>A material listing or pricing error occurs.</li>
                  <li>A food safety or operational concern arises.</li>
                  <li>A payment or technical failure prevents fulfilment.</li>
                  <li>An exceptional event prevents delivery.</li>
                </ul>
                <p>
                  Where payment has been collected, the Company shall initiate
                  an appropriate refund.
                </p>
              </div>

              <div className="space-y-1.5">
                <h3 className="font-[var(--font-heading)] text-base font-bold text-[#13231e]">
                  10.3 Cancellation Confirmation
                </h3>
                <p>
                  The customer shall receive cancellation confirmation through
                  the available communication channel.
                </p>
              </div>
            </section>

            {/* 11 */}
            <section id="sec-11" className="space-y-4 border-t border-neutral-200 pt-8">
              <h2 className="font-[var(--font-heading)] text-xl font-bold text-[#13231e]">
                11. Refund and Replacement Policy
              </h2>
              <p>
                The Company shall handle refunds, replacements and order-related
                complaints fairly and in accordance with applicable consumer
                protection laws.
              </p>

              <div className="space-y-1.5">
                <h3 className="font-[var(--font-heading)] text-base font-bold text-[#13231e]">
                  11.1 Eligible Refund Situations
                </h3>
                <p>
                  A customer may request a refund or other appropriate
                  resolution in cases such as:
                </p>
                <ul className="list-disc space-y-1 pl-5">
                  <li>Order cancellation before seller acceptance.</li>
                  <li>Order not delivered.</li>
                  <li>Wrong product delivered.</li>
                  <li>Missing product or item.</li>
                  <li>Duplicate payment.</li>
                  <li>Payment deducted but order not confirmed.</li>
                  <li>Damaged or materially defective product.</li>
                  <li>Food quality or safety concern.</li>
                  <li>Order cancelled by the Company or seller.</li>
                  <li>
                    Other circumstances where a refund is required under
                    applicable law.
                  </li>
                </ul>
              </div>

              <div className="space-y-1.5">
                <h3 className="font-[var(--font-heading)] text-base font-bold text-[#13231e]">
                  11.2 Food Quality and Delivery Complaints
                </h3>
                <p>
                  Customers should report visible quality, wrong-item,
                  missing-item or damage concerns as soon as reasonably
                  possible, preferably within hours of delivery, to assist
                  verification. An hour reporting guidance is not an absolute
                  restriction on statutory rights or complaints concerning
                  latent defects, food safety issues or problems that could not
                  reasonably be discovered immediately.
                </p>
              </div>

              <div className="space-y-1.5">
                <h3 className="font-[var(--font-heading)] text-base font-bold text-[#13231e]">
                  11.3 Refund Assessment
                </h3>
                <p>
                  The Company may request reasonable supporting information,
                  such as:
                </p>
                <ul className="list-disc space-y-1 pl-5">
                  <li>Order ID.</li>
                  <li>Payment reference.</li>
                  <li>Photographs or videos of the affected product.</li>
                  <li>Description of the issue.</li>
                  <li>Delivery details.</li>
                  <li>
                    Other information reasonably necessary to investigate the
                    complaint.
                  </li>
                </ul>
                <p>
                  The Company may coordinate with the relevant seller or
                  delivery partner to verify the complaint.
                </p>
              </div>

              <div className="space-y-1.5">
                <h3 className="font-[var(--font-heading)] text-base font-bold text-[#13231e]">
                  11.4 Refund Method
                </h3>
                <p>
                  Approved refunds shall ordinarily be made to the original
                  payment method wherever technically supported and legally
                  permissible. Where this is not possible, the Company may use
                  another lawful and appropriately disclosed refund method.
                </p>
              </div>

              <div className="space-y-1.5">
                <h3 className="font-[var(--font-heading)] text-base font-bold text-[#13231e]">
                  11.5 Refund Timelines
                </h3>
                <p>The Company&apos;s internal target timelines are:</p>
                <ul className="list-disc space-y-1 pl-5">
                  <li>
                    Cancellation before seller acceptance or Company-initiated
                    cancellation: refund initiation generally within 1–2
                    business days after confirmation.
                  </li>
                  <li>
                    Other verified refund requests: refund initiation generally
                    within 3–5 business days after approval.
                  </li>
                </ul>
                <p>
                  Actual credit to the customer&apos;s account may depend on the
                  bank, payment gateway or other payment service provider. These
                  are internal operational targets, not a restriction on any
                  shorter statutory deadline or other legal entitlement.
                </p>
              </div>

              <div className="space-y-1.5">
                <h3 className="font-[var(--font-heading)] text-base font-bold text-[#13231e]">
                  11.6 Partial Refunds
                </h3>
                <p>
                  Where only part of an order is affected, an appropriate partial
                  refund or other resolution may be offered, subject to the
                  circumstances and applicable law.
                </p>
              </div>

              <div className="space-y-1.5">
                <h3 className="font-[var(--font-heading)] text-base font-bold text-[#13231e]">
                  11.7 Replacement
                </h3>
                <p>
                  Where feasible and appropriate, the Company may coordinate a
                  replacement instead of a refund. A replacement shall not be
                  imposed where the customer is legally entitled to another
                  remedy.
                </p>
              </div>

              <div className="space-y-1.5">
                <h3 className="font-[var(--font-heading)] text-base font-bold text-[#13231e]">
                  11.8 Promotional Benefits
                </h3>
                <p>
                  Refunds involving discounts, coupons, promotional credits or
                  wallet benefits shall be calculated according to the disclosed
                  offer terms and applicable law. The Company shall not use
                  promotional conditions to defeat statutory refund rights.
                </p>
              </div>

              <div className="space-y-1.5">
                <h3 className="font-[var(--font-heading)] text-base font-bold text-[#13231e]">
                  11.9 Fraudulent or Abusive Claims
                </h3>
                <p>
                  The Company may investigate repeated or apparently fraudulent
                  claims. Any restriction or rejection must be based on
                  reasonable evidence and shall not prevent genuine consumer
                  complaints or statutory remedies.
                </p>
              </div>
            </section>

            {/* 12 */}
            <section id="sec-12" className="space-y-4 border-t border-neutral-200 pt-8">
              <h2 className="font-[var(--font-heading)] text-xl font-bold text-[#13231e]">
                12. Shipping and Delivery Policy
              </h2>

              <div className="space-y-1.5">
                <h3 className="font-[var(--font-heading)] text-base font-bold text-[#13231e]">
                  12.1 Serviceable Areas
                </h3>
                <p>
                  Delivery availability depends on the customer&apos;s address,
                  vendor location, operational capacity and service coverage.
                  The platform shall indicate serviceability wherever the
                  feature is available. The Company does not guarantee delivery
                  to every location.
                </p>
              </div>

              <div className="space-y-1.5">
                <h3 className="font-[var(--font-heading)] text-base font-bold text-[#13231e]">
                  12.2 Delivery Arrangement
                </h3>
                <p>
                  Depending on the transaction, delivery may be arranged by the
                  Company through its delivery partners or authorised logistics
                  providers. The relevant seller remains responsible for
                  preparing and handing over the correct order in accordance
                  with applicable food safety requirements and the agreed
                  operational process.
                </p>
              </div>

              <div className="space-y-1.5">
                <h3 className="font-[var(--font-heading)] text-base font-bold text-[#13231e]">
                  12.3 Estimated Delivery Time
                </h3>
                <p>
                  Estimated delivery times are indicative and may change due to:
                </p>
                <ul className="list-disc space-y-1 pl-5">
                  <li>Order volume.</li>
                  <li>Preparation time.</li>
                  <li>Distance.</li>
                  <li>Traffic conditions.</li>
                  <li>Weather.</li>
                  <li>Delivery partner availability.</li>
                  <li>Operational or technical issues.</li>
                </ul>
                <p>
                  An estimated delivery time is not an unconditional guarantee
                  unless expressly stated as a guaranteed service.
                </p>
              </div>

              <div className="space-y-1.5">
                <h3 className="font-[var(--font-heading)] text-base font-bold text-[#13231e]">
                  12.4 Order Tracking
                </h3>
                <p>
                  Where available, customers may view order status or delivery
                  progress through the platform. Location information may be
                  displayed or processed for delivery coordination, subject to
                  the Privacy Policy and applicable permissions.
                </p>
              </div>

              <div className="space-y-1.5">
                <h3 className="font-[var(--font-heading)] text-base font-bold text-[#13231e]">
                  12.5 Delivery Charges
                </h3>
                <p>
                  Any applicable delivery charge shall be displayed during
                  checkout before order confirmation. Delivery charges may vary
                  depending on distance, location, order value, demand or other
                  disclosed pricing factors.
                </p>
              </div>

              <div className="space-y-1.5">
                <h3 className="font-[var(--font-heading)] text-base font-bold text-[#13231e]">
                  12.6 Customer Responsibilities
                </h3>
                <p>Customers must:</p>
                <ul className="list-disc space-y-1 pl-5">
                  <li>Provide an accurate delivery address.</li>
                  <li>Provide a reachable contact number.</li>
                  <li>Be available to receive the order.</li>
                  <li>Provide reasonable access instructions.</li>
                  <li>Respond to delivery-related communication.</li>
                  <li>
                    Provide an OTP or other confirmation where required by the
                    platform.
                  </li>
                </ul>
              </div>

              <div className="space-y-1.5">
                <h3 className="font-[var(--font-heading)] text-base font-bold text-[#13231e]">
                  12.7 Order Handover
                </h3>
                <p>
                  Orders may be handed over through OTP, PIN, electronic
                  confirmation or another approved delivery verification method.
                  Customers should verify the order at handover where
                  reasonably possible.
                </p>
              </div>

              <div className="space-y-1.5">
                <h3 className="font-[var(--font-heading)] text-base font-bold text-[#13231e]">
                  12.8 Failed Delivery
                </h3>
                <p>Delivery may fail if:</p>
                <ul className="list-disc space-y-1 pl-5">
                  <li>The customer is unavailable.</li>
                  <li>The address is incorrect or incomplete.</li>
                  <li>The customer cannot be contacted.</li>
                  <li>The delivery location is inaccessible.</li>
                  <li>The customer refuses the order.</li>
                  <li>
                    Other circumstances prevent safe or lawful delivery.
                  </li>
                </ul>
                <p>
                  The Company shall make reasonable efforts to contact the
                  customer and resolve the delivery issue. Any additional
                  charge, cancellation or refund consequence must be consistent
                  with the disclosed order terms and applicable law.
                </p>
              </div>

              <div className="space-y-1.5">
                <h3 className="font-[var(--font-heading)] text-base font-bold text-[#13231e]">
                  12.9 Delivery Delays
                </h3>
                <p>
                  If delivery is delayed, the Company may communicate an
                  updated estimated delivery time or available resolution. Where
                  an order cannot reasonably be delivered, the Company shall
                  assess cancellation and refund as appropriate.
                </p>
              </div>

              <div className="space-y-1.5">
                <h3 className="font-[var(--font-heading)] text-base font-bold text-[#13231e]">
                  12.10 Perishable Products
                </h3>
                <p>
                  Customers should receive and handle perishable products
                  promptly and follow the handling or storage instructions
                  provided. The Company or seller shall not avoid
                  responsibility for a product defect, unsafe handling or other
                  issue for which it is legally responsible merely because a
                  product is perishable.
                </p>
              </div>
            </section>

            {/* 13 */}
            <section id="sec-13" className="space-y-4 border-t border-neutral-200 pt-8">
              <h2 className="font-[var(--font-heading)] text-xl font-bold text-[#13231e]">
                13. Food Safety and Quality
              </h2>
              <p>
                The Company recognises the importance of food safety and expects
                sellers and relevant service providers to follow applicable food
                safety laws and standards.
              </p>

              <div className="space-y-1.5">
                <h3 className="font-[var(--font-heading)] text-base font-bold text-[#13231e]">
                  13.1 Vendor and Restaurant Responsibilities
                </h3>
                <p>Vendors and restaurants are responsible for:</p>
                <ul className="list-disc space-y-1 pl-5">
                  <li>Maintaining applicable FSSAI licences or registrations.</li>
                  <li>Complying with applicable food safety laws.</li>
                  <li>Sourcing food products from lawful sources.</li>
                  <li>Maintaining hygiene and sanitation.</li>
                  <li>Using suitable preparation and handling practices.</li>
                  <li>Providing accurate product and ingredient information.</li>
                  <li>Using appropriate packaging.</li>
                  <li>
                    Maintaining applicable storage and temperature conditions.
                  </li>
                  <li>Ensuring products are fit for human consumption.</li>
                  <li>Responding to food safety complaints and recalls.</li>
                </ul>
              </div>

              <div className="space-y-1.5">
                <h3 className="font-[var(--font-heading)] text-base font-bold text-[#13231e]">
                  13.2 Raw Food Products
                </h3>
                <p>
                  Raw chicken, fish, seafood, mutton and other raw food products
                  may require appropriate cleaning, handling, refrigeration or
                  cooking before consumption. Unless the listing expressly
                  states otherwise, raw products are supplied in their described
                  raw or cut condition and should be handled and prepared
                  appropriately before cooking.
                </p>
                <p>Customers should:</p>
                <ul className="list-disc space-y-1 pl-5">
                  <li>
                    Wash and handle raw food products in accordance with safe
                    food handling guidance.
                  </li>
                  <li>
                    Avoid cross-contamination with ready-to-eat food.
                  </li>
                  <li>
                    Follow appropriate refrigeration and storage instructions.
                  </li>
                  <li>
                    Cook products thoroughly before consumption, where required.
                  </li>
                  <li>Follow any product-specific safety instructions.</li>
                </ul>
              </div>

              <div className="space-y-1.5">
                <h3 className="font-[var(--font-heading)] text-base font-bold text-[#13231e]">
                  13.3 Prepared Food
                </h3>
                <p>
                  Restaurants and prepared-food sellers must follow applicable
                  food hygiene, preparation, storage, packaging and transport
                  requirements.
                </p>
              </div>

              <div className="space-y-1.5">
                <h3 className="font-[var(--font-heading)] text-base font-bold text-[#13231e]">
                  13.4 Packaging and Labelling
                </h3>
                <p>
                  Food products should be packed in suitable, clean and
                  food-grade packaging, as applicable. Required labelling,
                  ingredient, allergen, date, weight, storage or other
                  declarations shall be provided by the responsible seller in
                  accordance with applicable law.
                </p>
              </div>

              <div className="space-y-1.5">
                <h3 className="font-[var(--font-heading)] text-base font-bold text-[#13231e]">
                  13.5 Delivery Partner Responsibilities
                </h3>
                <p>Delivery partners must:</p>
                <ul className="list-disc space-y-1 pl-5">
                  <li>Handle food packages responsibly.</li>
                  <li>Avoid tampering with food packages.</li>
                  <li>
                    Use suitable delivery bags or containers where required.
                  </li>
                  <li>Maintain cleanliness of food transport equipment.</li>
                  <li>Avoid contamination.</li>
                  <li>Follow applicable delivery and hygiene instructions.</li>
                  <li>Report damaged, leaking or compromised packages.</li>
                </ul>
              </div>

              <div className="space-y-1.5">
                <h3 className="font-[var(--font-heading)] text-base font-bold text-[#13231e]">
                  13.7 Food Safety Incidents and Recalls
                </h3>
                <p>
                  Where a food safety risk or recall is identified, the Company
                  may take appropriate action, including:
                </p>
                <ul className="list-disc space-y-1 pl-5">
                  <li>Suspending or removing the affected listing.</li>
                  <li>Notifying relevant sellers.</li>
                  <li>Communicating with affected customers where required.</li>
                  <li>Cooperating with competent authorities.</li>
                  <li>Supporting corrective and preventive measures.</li>
                </ul>
                <p>
                  Nothing in these Terms limits any statutory food safety or
                  consumer protection right.
                </p>
              </div>
            </section>

            {/* 14 */}
            <section id="sec-14" className="space-y-3 border-t border-neutral-200 pt-8">
              <h2 className="font-[var(--font-heading)] text-xl font-bold text-[#13231e]">
                14. Vendor and Restaurant Partner Terms
              </h2>
              <p>
                Vendors and restaurants using the platform must comply with
                applicable laws, platform requirements and their separate
                partner agreements. They are responsible for:
              </p>
              <ol className="list-decimal space-y-1 pl-5">
                <li>Maintaining accurate business information.</li>
                <li>Maintaining applicable FSSAI licences or registrations.</li>
                <li>Providing accurate product and menu descriptions.</li>
                <li>Maintaining correct prices and availability.</li>
                <li>Accepting or rejecting orders promptly.</li>
                <li>Preparing and packaging orders appropriately.</li>
                <li>Maintaining food hygiene and safety.</li>
                <li>Providing required product and allergen disclosures.</li>
                <li>Cooperating with genuine customer complaints.</li>
                <li>Complying with applicable tax and commercial obligations.</li>
              </ol>
              <p>
                Commercial matters such as commission, settlement, payment
                cycles, delivery charge allocation and other financial terms
                shall be governed by the relevant Vendor / Restaurant Partner
                Agreement or other written commercial arrangement. These public
                Terms do not replace a separate signed vendor agreement.
              </p>
            </section>

            {/* 15 */}
            <section id="sec-15" className="space-y-3 border-t border-neutral-200 pt-8">
              <h2 className="font-[var(--font-heading)] text-xl font-bold text-[#13231e]">
                15. Delivery Partner Terms
              </h2>
              <p>
                Delivery partners accessing the Company&apos;s platform must
                comply with applicable laws, delivery instructions and their
                separate engagement terms. They are expected to:
              </p>
              <ul className="list-disc space-y-1 pl-5">
                <li>Maintain accurate onboarding information.</li>
                <li>Use the application responsibly.</li>
                <li>Follow assigned delivery instructions.</li>
                <li>Handle food packages safely.</li>
                <li>Protect customer information.</li>
                <li>Maintain professional conduct.</li>
                <li>Follow traffic and road safety laws.</li>
                <li>
                  Avoid unauthorised disclosure of order or customer
                  information.
                </li>
                <li>Report accidents, safety incidents and delivery problems.</li>
                <li>
                  Follow applicable payment collection and reconciliation
                  procedures.
                </li>
              </ul>
              <p>
                Payment rates, incentives, payout frequency, insurance, deposits
                and other engagement conditions shall be governed by the
                applicable Delivery Partner Agreement or separately communicated
                written terms. Nothing in these Terms independently determines
                the legal employment or contractor classification of a delivery
                partner; that status shall depend on applicable law and the
                actual working arrangement.
              </p>
            </section>

            {/* 16 */}
            <section id="sec-16" className="space-y-3 border-t border-neutral-200 pt-8">
              <h2 className="font-[var(--font-heading)] text-xl font-bold text-[#13231e]">
                16. Promotions, Discounts and Offers
              </h2>
              <p>
                The Company may offer promotional campaigns, discounts, coupons,
                referral benefits or other incentives. Each offer may have
                specific conditions, including:
              </p>
              <ul className="list-disc space-y-1 pl-5">
                <li>Validity period.</li>
                <li>Eligible users.</li>
                <li>Minimum order value.</li>
                <li>Product or location restrictions.</li>
                <li>Redemption limits.</li>
                <li>Usage frequency.</li>
                <li>Payment conditions.</li>
                <li>Other clearly disclosed eligibility criteria.</li>
              </ul>
              <p>
                Offer conditions shall be displayed through the relevant
                campaign or platform interface. The Company may modify or
                discontinue an offer subject to applicable law and any rights
                already accrued to users. Promotional offers must not be used to
                mislead customers or defeat statutory consumer rights.
              </p>
            </section>

            {/* 17 */}
            <section id="sec-17" className="space-y-4 border-t border-neutral-200 pt-8">
              <h2 className="font-[var(--font-heading)] text-xl font-bold text-[#13231e]">
                17. Customer Support and Grievance Redressal
              </h2>
              <p>
                The Company shall maintain a mechanism for customers to submit
                complaints and seek assistance. Complaints may relate to:
              </p>
              <ul className="list-disc space-y-1 pl-5">
                <li>Order cancellation.</li>
                <li>Refunds.</li>
                <li>Delayed or failed delivery.</li>
                <li>Wrong or missing products.</li>
                <li>Product quality and food safety.</li>
                <li>Payment issues.</li>
                <li>Vendor or delivery partner conduct.</li>
                <li>Account access.</li>
                <li>Privacy and personal data.</li>
                <li>Other platform-related concerns.</li>
              </ul>

              <div className="space-y-1.5">
                <h3 className="font-[var(--font-heading)] text-base font-bold text-[#13231e]">
                  17.1 How to Submit a Complaint
                </h3>
                <p>Customers may contact the Company through:</p>
                <ul className="list-disc space-y-1 pl-5">
                  <li>In-app support, where available.</li>
                  <li>Website contact form.</li>
                  <li>Official customer support email.</li>
                  <li>Official customer support phone number.</li>
                  <li>Designated grievance channel.</li>
                </ul>
                <p>
                  Customers should provide the order ID, relevant transaction
                  information and a description of the issue.
                </p>
              </div>

              <div className="space-y-1.5">
                <h3 className="font-[var(--font-heading)] text-base font-bold text-[#13231e]">
                  17.2 Acknowledgement and Resolution
                </h3>
                <p>
                  The Company shall acknowledge consumer complaints within 48
                  hours of receipt and endeavour to redress them within one
                  month, subject to the applicable requirements of the Consumer
                  Protection (E-Commerce) Rules and other applicable law. Where
                  a complaint requires additional investigation, the Company may
                  communicate the status and expected next steps.
                </p>
              </div>

              <div className="space-y-1.5">
                <h3 className="font-[var(--font-heading)] text-base font-bold text-[#13231e]">
                  17.3 Grievance Officer
                </h3>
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
                  <br />
                  <strong className="font-semibold text-[#13231e]">
                    Registered Office:{" "}
                  </strong>
                  Road No-1B, Basant Vihar, Harmu Housing Colony, Ranchi,
                  Jharkhand, 834002
                </p>
              </div>

              <div className="space-y-1.5">
                <h3 className="font-[var(--font-heading)] text-base font-bold text-[#13231e]">
                  17.4 External Consumer Remedies
                </h3>
                <p>
                  Nothing in these Terms prevents a consumer from approaching
                  the National Consumer Helpline, an appropriate Consumer
                  Commission or another competent authority under applicable
                  law.
                </p>
              </div>
            </section>

            {/* 18 */}
            <section id="sec-18" className="space-y-3 border-t border-neutral-200 pt-8">
              <h2 className="font-[var(--font-heading)] text-xl font-bold text-[#13231e]">
                18. Privacy and Personal Data
              </h2>
              <p>
                The Company&apos;s collection and processing of personal data are
                governed by the separate{" "}
                <Link
                  href="/privacy-policy"
                  className="font-medium text-[#13231e] underline"
                >
                  Privacy Policy &amp; Data Protection Notice
                </Link>{" "}
                published on the Company&apos;s website. Users should review
                that policy to understand:
              </p>
              <ul className="list-disc space-y-1 pl-5">
                <li>What personal data is collected.</li>
                <li>Why personal data is processed.</li>
                <li>How information is shared.</li>
                <li>How cookies and tracking technologies operate.</li>
                <li>How consent may be withdrawn.</li>
                <li>How privacy rights may be exercised.</li>
                <li>How personal data is protected and retained.</li>
              </ul>
              <p>
                Users must not misuse, disclose or access another person&apos;s
                personal data without lawful authority.
              </p>
            </section>

            {/* 19 */}
            <section id="sec-19" className="space-y-3 border-t border-neutral-200 pt-8">
              <h2 className="font-[var(--font-heading)] text-xl font-bold text-[#13231e]">
                19. Intellectual Property
              </h2>
              <p>
                Unless otherwise stated, the Company&apos;s website design,
                branding, logos, software, source code, text, graphics, layout,
                content and other intellectual property are owned by or licensed
                to the Company. Users may access the platform for permitted
                personal or business purposes, subject to these Terms.
              </p>
              <p>Users must not, without prior written authorisation:</p>
              <ul className="list-disc space-y-1 pl-5">
                <li>
                  Copy or reproduce protected platform content for commercial
                  use.
                </li>
                <li>
                  Reverse engineer or attempt to extract source code, except
                  where permitted by law.
                </li>
                <li>
                  Modify, distribute or commercially exploit the platform.
                </li>
                <li>Use Company trademarks without authorisation.</li>
                <li>Remove copyright or proprietary notices.</li>
                <li>
                  Use the platform in a way that infringes third-party rights.
                </li>
              </ul>
              <p>
                Third-party trademarks and content remain the property of their
                respective owners.
              </p>
            </section>

            {/* 20 */}
            <section id="sec-20" className="space-y-3 border-t border-neutral-200 pt-8">
              <h2 className="font-[var(--font-heading)] text-xl font-bold text-[#13231e]">
                20. Prohibited Activities
              </h2>
              <p>Users must not:</p>
              <ol className="list-decimal space-y-1 pl-5">
                <li>Use the platform for unlawful purposes.</li>
                <li>Create fraudulent accounts.</li>
                <li>Submit false identity or contact information.</li>
                <li>Make fraudulent payment or refund claims.</li>
                <li>Attempt unauthorised access to accounts or systems.</li>
                <li>Introduce malware or malicious code.</li>
                <li>Interfere with platform security or availability.</li>
                <li>
                  Scrape or extract platform data through unauthorised means.
                </li>
                <li>Misuse promotional offers or referral benefits.</li>
                <li>
                  Harass, threaten or abuse customers, vendors, delivery
                  partners or employees.
                </li>
                <li>Submit false or misleading reviews.</li>
                <li>Use another person&apos;s account without authority.</li>
                <li>
                  Violate applicable food safety, consumer, payment or other
                  laws.
                </li>
                <li>
                  Attempt to manipulate order, delivery or payout systems.
                </li>
              </ol>
              <p>
                The Company may investigate suspected violations and take
                proportionate action.
              </p>
            </section>

            {/* 21 */}
            <section id="sec-21" className="space-y-3 border-t border-neutral-200 pt-8">
              <h2 className="font-[var(--font-heading)] text-xl font-bold text-[#13231e]">
                21. Platform Security and Technical Availability
              </h2>
              <p>
                The Company takes reasonable steps to maintain platform security
                and reliability. However, users acknowledge that digital
                services may occasionally be affected by:
              </p>
              <ul className="list-disc space-y-1 pl-5">
                <li>Scheduled maintenance.</li>
                <li>Network interruptions.</li>
                <li>Internet service failures.</li>
                <li>Software bugs.</li>
                <li>Cybersecurity incidents.</li>
                <li>Third-party service outages.</li>
                <li>Cloud or hosting failures.</li>
                <li>Events beyond the Company&apos;s reasonable control.</li>
              </ul>
              <p>
                The Company shall take appropriate steps to restore affected
                services and address material security or operational issues.
                Users must not attempt to bypass platform security or interfere
                with technical systems.
              </p>
            </section>

            {/* 22 */}
            <section id="sec-22" className="space-y-3 border-t border-neutral-200 pt-8">
              <h2 className="font-[var(--font-heading)] text-xl font-bold text-[#13231e]">
                22. Third-Party Services
              </h2>
              <p>
                The platform may integrate with or provide links to third-party
                services, including:
              </p>
              <ul className="list-disc space-y-1 pl-5">
                <li>Payment gateways.</li>
                <li>Banks and financial service providers.</li>
                <li>Maps and navigation services.</li>
                <li>Communication platforms.</li>
                <li>Analytics providers.</li>
                <li>Hosting and cloud services.</li>
                <li>Other authorised service providers.</li>
              </ul>
              <p>
                The use of third-party services may be subject to their own
                terms and privacy policies. The Company shall not be responsible
                for independent acts or omissions of third parties beyond the
                responsibility imposed on it by applicable law or its contractual
                obligations.
              </p>
            </section>

            {/* 23 */}
            <section id="sec-23" className="space-y-3 border-t border-neutral-200 pt-8">
              <h2 className="font-[var(--font-heading)] text-xl font-bold text-[#13231e]">
                23. Limitation of Liability
              </h2>
              <p>
                To the extent permitted by applicable law, the Company shall not
                be liable for indirect or consequential losses that are not
                reasonably foreseeable and arise from circumstances outside its
                legal responsibility. Nothing in these Terms shall:
              </p>
              <ul className="list-disc space-y-1 pl-5">
                <li>Exclude liability that cannot legally be excluded.</li>
                <li>Restrict statutory consumer rights.</li>
                <li>Remove any remedy available under applicable law.</li>
                <li>
                  Exclude liability for fraud, wilful misconduct or other
                  matters where exclusion is prohibited.
                </li>
                <li>
                  Relieve the Company of its own obligations as a platform
                  operator or other applicable legal role.
                </li>
              </ul>
              <p>
                The Company&apos;s responsibility for a particular transaction
                shall be assessed according to the actual transaction structure,
                applicable law and the Company&apos;s role in that transaction.
              </p>
            </section>

            {/* 24 */}
            <section id="sec-24" className="space-y-3 border-t border-neutral-200 pt-8">
              <h2 className="font-[var(--font-heading)] text-xl font-bold text-[#13231e]">
                24. Indemnity
              </h2>
              <p>
                To the extent permitted by applicable law, a user may be
                responsible for losses, claims or liabilities arising directly
                from that user&apos;s unlawful conduct, fraud, wilful misconduct
                or material breach of these Terms. Nothing in this clause
                requires a consumer to indemnify the Company for matters for
                which the Company is legally responsible.
              </p>
            </section>

            {/* 25 */}
            <section id="sec-25" className="space-y-3 border-t border-neutral-200 pt-8">
              <h2 className="font-[var(--font-heading)] text-xl font-bold text-[#13231e]">
                25. Suspension and Termination
              </h2>
              <p>
                The Company may suspend or restrict platform access where
                reasonably necessary due to:
              </p>
              <ul className="list-disc space-y-1 pl-5">
                <li>Fraud or suspected misuse.</li>
                <li>Security threats.</li>
                <li>Unlawful activity.</li>
                <li>Material violation of these Terms.</li>
                <li>Legal or regulatory directions.</li>
                <li>Repeated abuse of platform services.</li>
              </ul>
              <p>
                Where appropriate and legally permissible, the Company may
                provide notice and an opportunity to address the issue.
                Termination or suspension shall not remove any accrued payment,
                refund, consumer or statutory rights.
              </p>
            </section>

            {/* 26 */}
            <section id="sec-26" className="space-y-3 border-t border-neutral-200 pt-8">
              <h2 className="font-[var(--font-heading)] text-xl font-bold text-[#13231e]">
                26. Force Majeure
              </h2>
              <p>
                The Company shall not be responsible for delays or failures
                caused by events beyond its reasonable control, including:
              </p>
              <ul className="list-disc space-y-1 pl-5">
                <li>Natural disasters.</li>
                <li>Floods, storms or extreme weather.</li>
                <li>Epidemics or public health emergencies.</li>
                <li>Government restrictions.</li>
                <li>Civil disturbances.</li>
                <li>War or terrorism.</li>
                <li>Major telecommunications or infrastructure failures.</li>
                <li>Widespread power or network outages.</li>
                <li>Other comparable events.</li>
              </ul>
              <p>
                The Company shall take reasonable steps to minimise disruption
                and restore affected services. This clause does not remove
                obligations that cannot legally be excluded.
              </p>
            </section>

            {/* 27 */}
            <section id="sec-27" className="space-y-3 border-t border-neutral-200 pt-8">
              <h2 className="font-[var(--font-heading)] text-xl font-bold text-[#13231e]">
                27. Changes to These Terms
              </h2>
              <p>The Company may update these Terms to reflect:</p>
              <ul className="list-disc space-y-1 pl-5">
                <li>Changes in services or business operations.</li>
                <li>New platform features.</li>
                <li>Changes in transaction arrangements.</li>
                <li>Changes in applicable laws.</li>
                <li>Changes in operational or security requirements.</li>
              </ul>
              <p>
                The revised version shall be published on the Company&apos;s
                website with an updated version number and effective date. Where
                required by applicable law, the Company shall provide
                appropriate notice or obtain fresh acceptance. Users are
                encouraged to review these Terms periodically.
              </p>
            </section>

            {/* 28 */}
            <section id="sec-28" className="space-y-3 border-t border-neutral-200 pt-8">
              <h2 className="font-[var(--font-heading)] text-xl font-bold text-[#13231e]">
                28. Governing Law and Jurisdiction
              </h2>
              <p>
                These Terms shall be governed by the laws of India. Subject to
                applicable consumer protection laws and the jurisdiction of
                competent statutory authorities, disputes arising under these
                Terms shall be subject to the jurisdiction of competent courts
                in Ranchi, Jharkhand. Nothing in this clause shall restrict a
                consumer from exercising any statutory right to approach a
                competent Consumer Commission or other authority.
              </p>
            </section>

            {/* 29 */}
            <section id="sec-29" className="space-y-3 border-t border-neutral-200 pt-8">
              <h2 className="font-[var(--font-heading)] text-xl font-bold text-[#13231e]">
                29. Severability
              </h2>
              <p>
                If any provision of these Terms is held invalid, unlawful or
                unenforceable, the remaining provisions shall continue to apply
                to the extent legally permissible. The invalid provision shall
                be interpreted or modified only to the extent necessary to make
                it enforceable, where legally permitted.
              </p>
            </section>

            {/* 30 */}
            <section id="sec-30" className="space-y-3 border-t border-neutral-200 pt-8">
              <h2 className="font-[var(--font-heading)] text-xl font-bold text-[#13231e]">
                30. Entire Agreement and Additional Terms
              </h2>
              <p>
                These Terms, together with the Privacy Policy and any applicable
                order-specific conditions or separate written agreements, govern
                the relevant use of the platform. Specific agreements may apply
                to:
              </p>
              <ul className="list-disc space-y-1 pl-5">
                <li>Vendors and Restaurant Partners.</li>
                <li>Delivery Partners.</li>
                <li>Business customers.</li>
                <li>Other authorised service providers.</li>
              </ul>
              <p>
                Nothing in these public Terms replaces a separate written
                agreement governing specific commercial or operational
                obligations.
              </p>
            </section>

            {/* 31 */}
            <section id="sec-31" className="space-y-3 border-t border-neutral-200 pt-8">
              <h2 className="font-[var(--font-heading)] text-xl font-bold text-[#13231e]">
                31. Contact Information
              </h2>
              <p>
                For questions or concerns relating to these Terms, users may
                contact:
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
                For additional support channels, visit our{" "}
                <Link
                  href="/contact"
                  className="font-medium text-[#13231e] underline"
                >
                  Contact Us
                </Link>{" "}
                page.
              </p>
            </section>
          </article>
        </div>
      </main>

      <Footer />
    </>
  );
}
