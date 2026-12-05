import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ContactForm from "./ContactForm";
import {
  ArrowRight,
  Mail,
  Phone,
  MapPin,
  Clock,
  MessageCircle,
  Handshake,
  BriefcaseBusiness,
  HelpCircle,
} from "lucide-react";

export const metadata = {
  title: "Contact Us | Clan Urban Private Limited",
  description:
    "Contact Clan Urban Private Limited for information about fresh chicken, mutton, fish, seafood, partnerships, or careers.",
  keywords: [
    "Contact Clan Urban",
    "Clan Urban contact details",
    "fresh meat enquiries",
    "Clan Fresh",
    "Tanggy",
  ],
  openGraph: {
    title: "Contact Us | Clan Urban",
    description:
      "Get in touch with Clan Urban Private Limited for product, partnership, or career enquiries.",
    type: "website",
  },
};

const contactDetails = [
  {
    Icon: Mail,
    label: "Email Enquiries",
    value: "info@clanurban.com",
    sub: "For general questions and brand enquiries",
    href: "mailto:info@clanurban.com",
  },
  {
    Icon: Phone,
    label: "Phone Support",
    value: "+91 XXXXX XXXXX",
    sub: "Direct communication with the Clan Urban team",
    href: "tel:+910000000000",
  },
  {
    Icon: MapPin,
    label: "Business Location",
    value: "India",
    sub: "Clan Urban Private Limited",
    href: null,
  },
  {
    Icon: Clock,
    label: "Support Hours",
    value: "Mon – Sun, 9:00 AM – 8:00 PM",
    sub: "Responsive customer & partner assistance",
    href: null,
  },
];

const enquiryCards = [
  {
    Icon: HelpCircle,
    title: "Product & Brand Info",
    description:
      "Questions about Clan Fresh™, Tanggy™, or our product categories and quality standards.",
    cta: "Explore Products",
    href: "/products",
  },
  {
    Icon: Handshake,
    title: "Partner With Us",
    description:
      "Suppliers, local kitchens, and delivery partners looking to collaborate with Clan Urban.",
    cta: "Partnership Tracks",
    href: "/partner",
  },
  {
    Icon: BriefcaseBusiness,
    title: "Careers & Talent",
    description:
      "Interested in joining our operations, quality, marketing, or technology teams.",
    cta: "View Career Areas",
    href: "/careers",
  },
];

export default function ContactPage() {
  return (
    <>
      <Navbar />

      <main className="bg-white text-cu-ink">
        {/* 1. HERO SECTION */}
        <section className="relative overflow-hidden bg-cu-forest-dark py-16 text-white lg:py-20">
          <div
            className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-cu-lime/15 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative z-[2] mx-auto max-w-[1240px] px-5">
            <div className="max-w-[680px]">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-cu-lime/30 bg-white/10 px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-[2px] text-cu-lime">
                <MessageCircle size={13} />
                CONTACT US
              </div>

              <h1 className="mb-5 font-[var(--font-heading)] text-[38px] font-extrabold leading-[1.08] tracking-[-1.5px] sm:text-[52px] lg:text-[60px]">
                We Are Here to Help.{" "}
                <span className="text-cu-lime">Get in Touch.</span>
              </h1>

              <p className="max-w-[560px] text-[17px] leading-[1.65] text-white/85">
                Whether you have a question about our food brands, want to
                partner with us, or are exploring career opportunities, our team
                is ready to connect.
              </p>
            </div>
          </div>
        </section>

        {/* 2. CONTACT DETAILS + FORM */}
        <section className="bg-cu-surface py-16">
          <div className="mx-auto grid max-w-[1240px] grid-cols-1 gap-8 px-5 lg:grid-cols-[0.9fr_1.1fr]">
            {/* Left Info Cards */}
            <div className="flex flex-col gap-4">
              <div className="mb-2">
                <div className="mb-2 inline-flex items-center gap-2.5 text-xs font-extrabold uppercase tracking-[1.8px] text-cu-forest-mid before:h-[2px] before:w-7 before:bg-cu-lime before:content-['']">
                  DIRECT CHANNELS
                </div>
                <h2 className="font-[var(--font-heading)] text-[28px] font-extrabold leading-tight text-cu-ink">
                  Reach the Clan Urban Team
                </h2>
              </div>

              {contactDetails.map(({ Icon, label, value, sub, href }) => {
                const content = (
                  <div className="flex items-start gap-4 rounded-2xl border border-cu-border bg-white p-5 shadow-[0_6px_18px_rgba(5,51,32,0.04)] transition-colors hover:border-cu-lime">
                    <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-cu-lime-soft text-cu-forest">
                      <Icon size={20} />
                    </div>
                    <div>
                      <span className="block text-[11px] font-extrabold uppercase tracking-wider text-cu-muted">
                        {label}
                      </span>
                      <strong className="mt-0.5 block font-[var(--font-heading)] text-base font-extrabold text-cu-ink">
                        {value}
                      </strong>
                      <span className="mt-0.5 block text-xs text-cu-muted">
                        {sub}
                      </span>
                    </div>
                  </div>
                );

                return href ? (
                  <a key={label} href={href}>
                    {content}
                  </a>
                ) : (
                  <div key={label}>{content}</div>
                );
              })}
            </div>

            {/* Right Interactive Form */}
            <ContactForm />
          </div>
        </section>

        {/* 3. ENQUIRY AREAS */}
        <section className="bg-white py-16">
          <div className="mx-auto max-w-[1240px] px-5">
            <div className="mb-10 text-center">
              <div className="mb-2.5 flex items-center justify-center gap-3.5 text-xs font-extrabold uppercase tracking-[2px] text-cu-forest-mid before:h-[1.5px] before:w-14 before:bg-cu-lime-border before:content-[''] after:h-[1.5px] after:w-14 after:bg-cu-lime-border after:content-['']">
                HOW CAN WE HELP
              </div>
              <h2 className="font-[var(--font-heading)] text-[28px] font-extrabold tracking-[-0.8px] text-cu-ink sm:text-[36px]">
                Explore Dedicated Channels
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {enquiryCards.map(({ Icon, title, description, cta, href }) => (
                <div
                  key={title}
                  className="flex flex-col justify-between rounded-[18px] border border-cu-border bg-cu-surface p-7 transition-all hover:-translate-y-0.5 hover:border-cu-lime hover:bg-white hover:shadow-lg"
                >
                  <div>
                    <div className="mb-4 grid h-12 w-12 place-items-center rounded-xl bg-cu-lime-soft text-cu-forest">
                      <Icon size={22} />
                    </div>
                    <h3 className="mb-2 font-[var(--font-heading)] text-xl font-extrabold text-cu-ink">
                      {title}
                    </h3>
                    <p className="mb-6 text-sm leading-relaxed text-cu-muted">
                      {description}
                    </p>
                  </div>

                  <Link
                    href={href}
                    className="inline-flex items-center gap-2 text-sm font-bold text-cu-forest hover:text-cu-forest-dark"
                  >
                    {cta}
                    <ArrowRight size={15} />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
