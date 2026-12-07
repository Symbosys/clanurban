import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import {
  ArrowRight,
  ChevronDown,
  Smartphone,
  Store,
  Truck,
  LayoutDashboard,
  ClipboardList,
  CreditCard,
  BarChart3,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
  Compass,
  Target,
  HeartHandshake,
  Cpu,
  Scale,
  Lock,
  Award,
  MapPin,
  Mail,
  Globe,
  Calendar,
} from "lucide-react";

export const metadata = {
  title: "About Us",
  description:
    "Clan Urban (OPC) Private Limited is an India-based technology-driven company building digital platforms and business solutions for food and digital commerce, including Clan Fresh and Tanggy.",
  keywords: [
    "About Clan Urban",
    "Clan Urban (OPC) Private Limited",
    "Clan Fresh",
    "Tanggy",
    "food technology India",
    "digital commerce ecosystem",
    "Ranchi",
  ],
  openGraph: {
    title: "About Us | Clan Urban (OPC) Private Limited",
    description:
      "Building Better Food and Digital Commerce Experiences across India through Clan Fresh and Tanggy.",
    type: "website",
  },
};

const highlights = [
  { value: "2 Verticals", label: "Clan Fresh & Tanggy" },
  { value: "Oct 19, 2026", label: "Established" },
  { value: "Ranchi, India", label: "Registered Office" },
  { value: "Tech-Driven", label: "Connected Commerce Ecosystem" },
];

const missionPoints = [
  "Develop accessible and user-friendly digital platforms.",
  "Connect consumers with local vendors and food businesses.",
  "Support local businesses through technology and digital reach.",
  "Improve service coordination and operational efficiency.",
  "Build reliable customer experiences.",
  "Encourage innovation and responsible business practices.",
  "Expand our business ecosystem across emerging Indian markets.",
];

const techPillars = [
  {
    Icon: Smartphone,
    title: "Customer Applications",
    description: "Customer applications and digital interfaces.",
  },
  {
    Icon: Store,
    title: "Partner Platforms",
    description: "Vendor and restaurant partner platforms.",
  },
  {
    Icon: Truck,
    title: "Delivery Applications",
    description: "Delivery partner applications.",
  },
  {
    Icon: LayoutDashboard,
    title: "Business Administration",
    description: "Business administration and management systems.",
  },
  {
    Icon: ClipboardList,
    title: "Order & Service Systems",
    description: "Order and service management.",
  },
  {
    Icon: CreditCard,
    title: "Payment Coordination",
    description: "Payment and transaction coordination.",
  },
  {
    Icon: BarChart3,
    title: "Reporting & Analytics",
    description: "Operational reporting and analytics.",
  },
  {
    Icon: ShieldCheck,
    title: "Security & Privacy",
    description: "Data protection and information security.",
  },
];

const commitments = [
  {
    Icon: Sparkles,
    title: "Customer Experience",
    description:
      "Creating simple, accessible and convenient digital experiences.",
  },
  {
    Icon: HeartHandshake,
    title: "Business Partnerships",
    description:
      "Building meaningful relationships with vendors, restaurants and service partners.",
  },
  {
    Icon: Cpu,
    title: "Technology and Innovation",
    description:
      "Continuously improving our digital infrastructure and operational capabilities.",
  },
  {
    Icon: Scale,
    title: "Trust and Transparency",
    description:
      "Maintaining clear business practices and responsible communication.",
  },
  {
    Icon: Lock,
    title: "Data Protection",
    description:
      "Respecting user privacy and implementing appropriate information security safeguards.",
  },
  {
    Icon: Award,
    title: "Quality and Responsibility",
    description:
      "Encouraging responsible food handling, service standards and operational practices across our business ecosystem.",
  },
];

export default function AboutPage() {
  return (
    <>
      <Navbar />

      <main className="bg-white text-[#13231e]">
        {/* 1. HERO SECTION — Compact Above-the-Fold Editorial Bento Header */}
        <section className="relative overflow-hidden border-b border-neutral-200/80 bg-[#fcfdfc]">
          {/* Subtle architectural dot matrix */}
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(#dfe3e0_1px,transparent_1px)] [background-size:26px_26px] opacity-55"
            aria-hidden="true"
          />

          <div className="relative mx-auto max-w-[1240px] px-5 pb-7 pt-8 lg:pb-8 lg:pt-10">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.12fr_0.88fr] lg:gap-12">
              {/* Left Editorial Copy */}
              <div>
                <h1 className="mb-4 font-[var(--font-heading)] text-[32px] font-extrabold leading-[1.06] tracking-[-1.2px] text-[#13231e] sm:text-[40px] lg:text-[46px]">
                  Building Better{" "}
                  <span className="relative z-10 inline-block">
                    Food &amp; Digital
                    <span
                      className="absolute bottom-1 left-0 -z-10 h-2.5 w-full rounded-xs bg-[#b8f34b]/75 sm:bottom-1.5 sm:h-3"
                      aria-hidden="true"
                    />
                  </span>{" "}
                  Commerce Experiences
                </h1>

                <p className="mb-3 text-[14.5px] leading-[1.68] text-[#4e5a56] sm:text-[15px]">
                  <strong className="font-semibold text-[#13231e]">
                    Clan Urban (OPC) Private Limited
                  </strong>{" "}
                  is an India-based technology-driven company focused on
                  building digital platforms and business solutions that
                  simplify how people discover, access and experience food and
                  related services.
                </p>

                <p className="mb-5 text-[14.5px] leading-[1.68] text-[#4e5a56] sm:text-[15px]">
                  We believe technology can make everyday services more
                  accessible, convenient and organised by connecting consumers,
                  businesses and service partners through efficient digital
                  ecosystems. Through our operating brands, including{" "}
                  <strong className="font-semibold text-[#13231e]">
                    Clan Fresh
                  </strong>{" "}
                  and{" "}
                  <strong className="font-semibold text-[#13231e]">
                    Tanggy
                  </strong>
                  , we aim to develop customer-focused food and commerce
                  experiences supported by technology, operational efficiency
                  and reliable service delivery.
                </p>

                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    href="/#businesses"
                    className="inline-flex items-center gap-2 rounded-full bg-[#b8f34b] px-6 py-2.5 text-sm font-extrabold text-[#13231e] shadow-[0_8px_20px_-6px_rgba(184,243,75,0.7)] transition-all hover:-translate-y-0.5 hover:bg-[#a9e63a]"
                  >
                    Explore Our Brands
                    <ArrowRight size={15} />
                  </Link>

                  <a
                    href="#who-we-are"
                    className="inline-flex items-center gap-2 rounded-full border border-[#13231e]/20 bg-white px-5 py-2.5 text-sm font-semibold text-[#13231e] transition-all hover:border-[#13231e] hover:bg-neutral-50"
                  >
                    Who We Are
                    <ChevronDown size={15} />
                  </a>
                </div>
              </div>

              {/* Right Layered Editorial Collage */}
              <div className="relative pb-4 sm:pb-6 lg:pl-4">
                {/* Main Frame */}
                <div className="relative overflow-hidden rounded-3xl border border-neutral-200 bg-neutral-100 shadow-[0_24px_55px_-16px_rgba(19,35,30,0.16)]">
                  <img
                    src="/images/home/clan-urban-hq.jpg"
                    alt="Clan Urban (OPC) Private Limited"
                    className="h-[260px] w-full object-cover object-center sm:h-[320px] lg:h-[340px]"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#13231e]/45 via-transparent to-transparent"
                    aria-hidden="true"
                  />
                </div>

                {/* Top-Right Floating Brand Pill */}
                <div className="mt-3 flex items-center gap-3 rounded-2xl bg-[#13231e] px-3.5 py-2.5 text-white shadow-xl sm:absolute sm:-right-2 sm:top-4 sm:mt-0">
                  <span className="inline-flex items-end gap-[3px]" aria-hidden="true">
                    <span className="h-2 w-1 rounded-full bg-[#b8f34b]" />
                    <span className="h-3.5 w-1 rounded-full bg-[#b8f34b]" />
                    <span className="h-4.5 w-1 rounded-full bg-[#b8f34b]" />
                  </span>
                  <div>
                    <span className="block text-[9px] font-bold uppercase tracking-[1.5px] text-[#b8f34b]">
                      Operating Brands
                    </span>
                    <span className="text-xs font-semibold text-white">
                      Clan Fresh &amp; Tanggy
                    </span>
                  </div>
                </div>

                {/* Bottom-Left Overlapping Food/Dining Inset */}
                <div className="hidden overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-2xl ring-6 ring-[#fcfdfc] sm:absolute sm:bottom-0 sm:left-0 sm:block sm:h-28 sm:w-44">
                  <img
                    src="/images/about/hero-family-dining.jpg"
                    alt="Food and digital commerce experiences"
                    className="h-full w-full object-cover"
                  />
                </div>

                {/* Bottom-Right Tagline Card */}
                <div className="mt-3 rounded-2xl border border-neutral-200/90 bg-white/95 px-3.5 py-2.5 shadow-lg backdrop-blur-md sm:absolute sm:bottom-2 sm:right-3 sm:mt-0 sm:max-w-[235px]">
                  <span className="block text-[9px] font-bold uppercase tracking-[1.5px] text-[#4e7c10]">
                    Our Purpose
                  </span>
                  <p className="mt-0.5 text-[11.5px] font-bold leading-snug text-[#13231e]">
                    Connecting Businesses. Empowering Communities.
                  </p>
                </div>
              </div>
            </div>

            {/* Compact Architectural Highlights Strip */}
            <div className="mt-7 grid grid-cols-2 gap-4 border-t border-neutral-200/90 pt-5 sm:grid-cols-4 sm:gap-6">
              {highlights.map((item) => (
                <div
                  key={item.label}
                  className="border-neutral-200/80 sm:border-r sm:pr-4 sm:last:border-r-0"
                >
                  <div className="flex items-center gap-2">
                    <span
                      className="h-2 w-2 shrink-0 rounded-xs bg-[#b8f34b]"
                      aria-hidden="true"
                    />
                    <strong className="font-[var(--font-heading)] text-base font-extrabold text-[#13231e] sm:text-lg">
                      {item.value}
                    </strong>
                  </div>
                  <span className="mt-0.5 block pl-4 text-[11px] font-medium text-[#4e5a56]">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 2. WHO WE ARE */}
        <section id="who-we-are" className="bg-white py-16 lg:py-24">
          <div className="mx-auto grid max-w-[1240px] grid-cols-1 items-center gap-12 px-5 lg:grid-cols-[0.95fr_1.05fr]">
            <div className="overflow-hidden rounded-3xl border border-neutral-200 bg-neutral-50 shadow-[0_20px_45px_-15px_rgba(19,35,30,0.08)]">
              <img
                src="/images/pages/about-kitchen.jpg"
                alt="Traditional food businesses and modern technology"
                className="h-[340px] w-full object-cover sm:h-[400px]"
              />
            </div>

            <div>
              <div className="mb-3 inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[2px] text-[#4e7c10] before:h-[2.5px] before:w-6 before:rounded-full before:bg-[#b8f34b] before:content-['']">
                Who We Are
              </div>
              <h2 className="mb-5 font-[var(--font-heading)] text-[30px] font-extrabold leading-[1.15] tracking-[-0.8px] text-[#13231e] sm:text-[38px]">
                Bringing Traditional Businesses and Modern Technology Together.
              </h2>
              <p className="mb-4 text-[16px] leading-[1.8] text-[#4e5a56]">
                Clan Urban is built around the idea of bringing traditional
                businesses and modern technology together. We focus on
                developing digital platforms that connect customers with food
                businesses, vendors, restaurants and service partners.
              </p>
              <p className="mb-6 text-[16px] leading-[1.8] text-[#4e5a56]">
                Our approach combines technology, business operations and
                customer experience to create practical solutions for the
                evolving needs of India&apos;s food and digital commerce
                markets. We aim to build scalable business models that support
                local businesses while making products and services easier for
                customers to discover and access.
              </p>

              <div className="flex flex-wrap gap-2.5">
                {[
                  "Digital Platforms",
                  "Vendor & Partner Network",
                  "Scalable Operations",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#d8f1a8] bg-[#f4fce7] px-3.5 py-1.5 text-xs font-semibold text-[#13231e]"
                  >
                    <CheckCircle2 size={14} className="text-[#4e7c10]" />
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 3. OUR BUSINESS VERTICALS */}
        <section className="border-y border-neutral-200/80 bg-[#f9faf9] py-16 lg:py-24">
          <div className="mx-auto max-w-[1240px] px-5">
            <div className="mb-12 max-w-[680px]">
              <div className="mb-2.5 inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[2px] text-[#4e7c10] before:h-[2.5px] before:w-6 before:rounded-full before:bg-[#b8f34b] before:content-['']">
                Our Business Verticals
              </div>
              <h2 className="font-[var(--font-heading)] text-[28px] font-extrabold leading-tight tracking-[-0.8px] text-[#13231e] sm:text-[38px]">
                Focused Brands Built for Everyday Discovery and Access.
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
              {/* Clan Fresh */}
              <article className="flex flex-col overflow-hidden rounded-3xl border border-neutral-200 bg-white shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#b8f34b] hover:shadow-md">
                <div className="h-56 overflow-hidden border-b border-neutral-100 bg-neutral-100">
                  <img
                    src="/images/home/clan-fresh-chicken.jpg"
                    alt="Clan Fresh - Fresh Food. Smarter Access."
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-7 sm:p-8">
                  <div>
                    <div className="mb-3 flex items-center justify-between gap-3">
                      <h3 className="font-[var(--font-heading)] text-2xl font-extrabold text-[#13231e]">
                        Clan Fresh
                      </h3>
                      <span className="rounded-full border border-[#d8f1a8] bg-[#f4fce7] px-3 py-1 text-xs font-bold text-[#3f6a0c]">
                        Fresh Food Platform
                      </span>
                    </div>
                    <p className="mb-3 text-sm font-semibold text-[#4e7c10]">
                      Fresh Food. Smarter Access.
                    </p>
                    <p className="text-[15px] leading-[1.75] text-[#4e5a56]">
                      Clan Fresh focuses on making fresh food products more
                      accessible through a technology-enabled platform
                      connecting customers with local food vendors and delivery
                      services. Our approach is centred on convenience, product
                      availability, vendor connectivity and organised delivery
                      operations.
                    </p>
                  </div>

                  <div className="mt-6 border-t border-neutral-100 pt-5">
                    <Link
                      href="/businesses/clan-fresh"
                      className="inline-flex items-center gap-2 text-sm font-bold text-[#13231e] transition-colors hover:text-[#4e7c10]"
                    >
                      Explore Clan Fresh
                      <ArrowRight size={15} />
                    </Link>
                  </div>
                </div>
              </article>

              {/* Tanggy */}
              <article className="flex flex-col overflow-hidden rounded-3xl border border-neutral-200 bg-white shadow-xs transition-all hover:-translate-y-0.5 hover:border-purple-300 hover:shadow-md">
                <div className="h-56 overflow-hidden border-b border-neutral-100 bg-neutral-100">
                  <img
                    src="/images/home/tanggy-biryani.jpg"
                    alt="Tanggy - Celebrating Food, Taste and Tradition."
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-7 sm:p-8">
                  <div>
                    <div className="mb-3 flex items-center justify-between gap-3">
                      <h3 className="font-[var(--font-heading)] text-2xl font-extrabold text-[#13231e]">
                        Tanggy
                      </h3>
                      <span className="rounded-full border border-purple-200 bg-purple-50 px-3 py-1 text-xs font-bold text-cu-tanggy-purple">
                        Consumer Food Brand
                      </span>
                    </div>
                    <p className="mb-3 text-sm font-semibold text-cu-tanggy-purple">
                      Celebrating Food, Taste and Tradition.
                    </p>
                    <p className="text-[15px] leading-[1.75] text-[#4e5a56]">
                      Tanggy is a consumer-focused food brand built around local
                      and traditional food experiences. The brand aims to bring
                      regional food choices, familiar flavours and popular food
                      offerings closer to consumers through a modern digital
                      presence.
                    </p>
                  </div>

                  <div className="mt-6 border-t border-neutral-100 pt-5">
                    <Link
                      href="/businesses/tanggy"
                      className="inline-flex items-center gap-2 text-sm font-bold text-[#13231e] transition-colors hover:text-cu-tanggy-purple"
                    >
                      Explore Tanggy
                      <ArrowRight size={15} />
                    </Link>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* 4. OUR VISION & MISSION */}
        <section className="bg-white py-16 lg:py-24">
          <div className="mx-auto max-w-[1240px] px-5">
            <div className="mb-12 max-w-[680px]">
              <div className="mb-2.5 inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[2px] text-[#4e7c10] before:h-[2.5px] before:w-6 before:rounded-full before:bg-[#b8f34b] before:content-['']">
                Our Vision &amp; Mission
              </div>
              <h2 className="font-[var(--font-heading)] text-[28px] font-extrabold leading-tight tracking-[-0.8px] text-[#13231e] sm:text-[38px]">
                A Trusted, Scalable Ecosystem for Everyday Commerce.
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-7 lg:grid-cols-[0.9fr_1.1fr]">
              {/* Vision */}
              <div className="flex flex-col justify-between rounded-3xl bg-[#13231e] p-8 text-white shadow-[0_20px_45px_-15px_rgba(19,35,30,0.25)] sm:p-10">
                <div>
                  <div className="mb-6 grid h-12 w-12 place-items-center rounded-2xl bg-[#b8f34b] text-[#13231e]">
                    <Compass size={24} />
                  </div>
                  <span className="mb-2 block text-xs font-bold uppercase tracking-[2px] text-[#b8f34b]">
                    Our Vision
                  </span>
                  <h3 className="mb-4 font-[var(--font-heading)] text-2xl font-bold leading-snug text-white">
                    To build a trusted and scalable technology-driven business
                    ecosystem that connects consumers, local businesses and
                    service partners across India.
                  </h3>
                  <p className="text-[15.5px] leading-[1.75] text-neutral-300">
                    We envision a future where technology simplifies access to
                    everyday products and services while creating opportunities
                    for local businesses to grow.
                  </p>
                </div>

                <div className="mt-8 border-t border-white/10 pt-5 text-xs font-medium text-neutral-400">
                  Connecting consumers, vendors, and delivery ecosystems across
                  India.
                </div>
              </div>

              {/* Mission */}
              <div className="rounded-3xl border border-neutral-200 bg-[#f9faf9] p-8 sm:p-10">
                <div className="mb-6 flex items-center gap-3.5">
                  <div className="grid h-12 w-12 place-items-center rounded-2xl border border-[#d8f1a8] bg-[#f4fce7] text-[#3f6a0c]">
                    <Target size={22} />
                  </div>
                  <div>
                    <span className="block text-xs font-bold uppercase tracking-[2px] text-[#4e7c10]">
                      Our Mission
                    </span>
                    <h3 className="font-[var(--font-heading)] text-xl font-extrabold text-[#13231e]">
                      Our mission is to:
                    </h3>
                  </div>
                </div>

                <ul className="space-y-3.5">
                  {missionPoints.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 rounded-xl border border-neutral-200/80 bg-white px-4 py-3 text-[14.5px] leading-relaxed text-[#22312c]"
                    >
                      <CheckCircle2
                        size={18}
                        className="mt-0.5 shrink-0 text-[#4e7c10]"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 5. OUR TECHNOLOGY APPROACH */}
        <section className="border-y border-neutral-200/80 bg-[#f9faf9] py-16 lg:py-24">
          <div className="mx-auto max-w-[1240px] px-5">
            <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-[680px]">
                <div className="mb-2.5 inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[2px] text-[#4e7c10] before:h-[2.5px] before:w-6 before:rounded-full before:bg-[#b8f34b] before:content-['']">
                  Our Technology Approach
                </div>
                <h2 className="mb-3 font-[var(--font-heading)] text-[28px] font-extrabold leading-tight tracking-[-0.8px] text-[#13231e] sm:text-[38px]">
                  A Foundation for Efficient and Scalable Operations.
                </h2>
                <p className="text-[15.5px] leading-[1.75] text-[#4e5a56]">
                  Technology is central to how we build and operate our business
                  ecosystem. We focus on developing and improving digital
                  systems that support:
                </p>
              </div>
              <Link
                href="/technology"
                className="inline-flex items-center gap-2 self-start rounded-full border border-neutral-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#13231e] transition-colors hover:border-[#13231e]"
              >
                Explore Technology
                <ArrowRight size={15} />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {techPillars.map(({ Icon, title, description }) => (
                <div
                  key={title}
                  className="rounded-2xl border border-neutral-200 bg-white p-6 transition-all hover:-translate-y-0.5 hover:border-[#b8f34b] hover:shadow-sm"
                >
                  <div className="mb-4 grid h-11 w-11 place-items-center rounded-xl bg-[#f4fce7] text-[#3f6a0c]">
                    <Icon size={20} />
                  </div>
                  <h3 className="mb-1.5 font-[var(--font-heading)] text-base font-bold text-[#13231e]">
                    {title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#4e5a56]">
                    {description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 rounded-2xl border border-neutral-200 bg-white px-6 py-5 text-center">
              <p className="text-[15px] font-medium text-[#22312c]">
                Our objective is to use technology not merely as a digital
                interface, but as a foundation for efficient and scalable
                business operations.
              </p>
            </div>
          </div>
        </section>

        {/* 6. OUR COMMITMENT */}
        <section className="bg-white py-16 lg:py-24">
          <div className="mx-auto max-w-[1240px] px-5">
            <div className="mb-12 max-w-[700px]">
              <div className="mb-2.5 inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[2px] text-[#4e7c10] before:h-[2.5px] before:w-6 before:rounded-full before:bg-[#b8f34b] before:content-['']">
                Our Commitment
              </div>
              <h2 className="mb-3 font-[var(--font-heading)] text-[28px] font-extrabold leading-tight tracking-[-0.8px] text-[#13231e] sm:text-[38px]">
                Responsible Operations, Transparency &amp; Continuous
                Improvement.
              </h2>
              <p className="text-[15.5px] leading-[1.75] text-[#4e5a56]">
                At Clan Urban, we believe sustainable growth comes from
                responsible operations, transparency and continuous improvement.
                We are committed to:
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {commitments.map(({ Icon, title, description }) => (
                <div
                  key={title}
                  className="rounded-2xl border border-neutral-200 bg-[#fafbfa] p-6 transition-all hover:border-[#b8f34b] hover:bg-white hover:shadow-sm"
                >
                  <div className="mb-4 grid h-11 w-11 place-items-center rounded-xl border border-[#d8f1a8] bg-[#f4fce7] text-[#3f6a0c]">
                    <Icon size={20} />
                  </div>
                  <h3 className="mb-2 font-[var(--font-heading)] text-lg font-bold text-[#13231e]">
                    {title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#4e5a56]">
                    {description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 7. BUILDING FOR INDIA & OUR JOURNEY */}
        <section className="border-t border-neutral-200/80 bg-[#f9faf9] py-16 lg:py-24">
          <div className="mx-auto grid max-w-[1240px] grid-cols-1 gap-7 px-5 lg:grid-cols-2">
            {/* Building for India */}
            <div className="rounded-3xl border border-neutral-200 bg-white p-8 sm:p-10">
              <div className="mb-2.5 inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[2px] text-[#4e7c10] before:h-[2.5px] before:w-6 before:rounded-full before:bg-[#b8f34b] before:content-['']">
                Building for India
              </div>
              <h2 className="mb-4 font-[var(--font-heading)] text-2xl font-extrabold leading-snug text-[#13231e] sm:text-3xl">
                Connecting Local Supply with Consumer Demand.
              </h2>
              <p className="mb-4 text-[15.5px] leading-[1.8] text-[#4e5a56]">
                India&apos;s food and commerce sectors are evolving rapidly.
                Local businesses, regional food providers and consumers
                increasingly need accessible digital solutions.
              </p>
              <p className="text-[15.5px] leading-[1.8] text-[#4e5a56]">
                Clan Urban aims to contribute to this transformation by building
                technology-enabled business models that connect local supply
                with consumer demand. Our focus is on developing scalable
                solutions, strengthening business partnerships and creating
                meaningful digital experiences across emerging markets.
              </p>
            </div>

            {/* Our Journey */}
            <div className="rounded-3xl border border-neutral-200 bg-white p-8 sm:p-10">
              <div className="mb-4 flex items-center justify-between gap-3">
                <div className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[2px] text-[#4e7c10] before:h-[2.5px] before:w-6 before:rounded-full before:bg-[#b8f34b] before:content-['']">
                  Our Journey
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#d8f1a8] bg-[#f4fce7] px-3 py-1 text-xs font-semibold text-[#13231e]">
                  <Calendar size={13} className="text-[#4e7c10]" />
                  19 October 2026
                </span>
              </div>
              <h2 className="mb-4 font-[var(--font-heading)] text-2xl font-extrabold leading-snug text-[#13231e] sm:text-3xl">
                Growing Through Execution and Long-Term Partnerships.
              </h2>
              <p className="mb-4 text-[15.5px] leading-[1.8] text-[#4e5a56]">
                Clan Urban was established on 19 October&apos; 2026 with the
                objective of developing technology-driven business opportunities
                and building a connected digital commerce ecosystem.
              </p>
              <p className="text-[15.5px] leading-[1.8] text-[#4e5a56]">
                Since its inception, the Company&apos;s focus has been on
                developing its business platforms, operational capabilities and
                consumer-facing brands. We believe in growing through continuous
                learning, innovation, execution and long-term business
                relationships.
              </p>
            </div>
          </div>
        </section>

        {/* 8. LET'S BUILD TOGETHER & CORPORATE DETAILS */}
        <section className="bg-white py-16 lg:py-20">
          <div className="mx-auto max-w-[1240px] px-5">
            <div className="grid grid-cols-1 gap-8 overflow-hidden rounded-3xl bg-[#13231e] p-8 text-white shadow-[0_24px_60px_-15px_rgba(19,35,30,0.28)] lg:grid-cols-[1.15fr_0.85fr] lg:p-12">
              {/* Left CTA */}
              <div className="flex flex-col justify-between">
                <div>
                  <span className="mb-2.5 block text-xs font-bold uppercase tracking-[2px] text-[#b8f34b]">
                    Let&apos;s Build Together
                  </span>
                  <h2 className="mb-4 font-[var(--font-heading)] text-[28px] font-extrabold leading-tight sm:text-[36px]">
                    Partner With Us to Shape Digital Commerce.
                  </h2>
                  <p className="mb-8 max-w-[560px] text-[15.5px] leading-[1.75] text-neutral-300">
                    We welcome customers, vendors, restaurants, delivery
                    partners, technology providers and business collaborators who
                    share our vision of building better digital commerce
                    experiences. Whether you are looking to explore our
                    services, become a business partner or collaborate with us,
                    we would be glad to connect.
                  </p>
                </div>

                <div className="flex flex-wrap gap-3.5">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-full bg-[#b8f34b] px-6 py-3.5 text-sm font-extrabold text-[#13231e] transition-all hover:-translate-y-0.5 hover:bg-[#a9e63a]"
                  >
                    Contact Us
                    <ArrowRight size={16} />
                  </Link>
                  <Link
                    href="/partner"
                    className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition-all hover:border-[#b8f34b] hover:bg-white/10"
                  >
                    Partner With Us
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </div>

              {/* Right Corporate Details Card */}
              <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm sm:p-7">
                <h3 className="mb-5 font-[var(--font-heading)] text-sm font-extrabold uppercase tracking-[1.5px] text-white">
                  Clan Urban (OPC) Private Limited
                </h3>

                <div className="space-y-4 text-sm text-neutral-300">
                  <div className="flex items-start gap-3">
                    <Globe
                      size={17}
                      className="mt-0.5 shrink-0 text-[#b8f34b]"
                    />
                    <div>
                      <span className="block text-[11px] font-semibold uppercase tracking-wider text-neutral-400">
                        Website
                      </span>
                      <a
                        href="https://www.clanurban.in"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-white hover:underline"
                      >
                        www.clanurban.in
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail
                      size={17}
                      className="mt-0.5 shrink-0 text-[#b8f34b]"
                    />
                    <div>
                      <span className="block text-[11px] font-semibold uppercase tracking-wider text-neutral-400">
                        Email
                      </span>
                      <a
                        href="mailto:talktous@clanurban.in"
                        className="font-medium text-white hover:underline"
                      >
                        talktous@clanurban.in
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin
                      size={17}
                      className="mt-0.5 shrink-0 text-[#b8f34b]"
                    />
                    <div>
                      <span className="block text-[11px] font-semibold uppercase tracking-wider text-neutral-400">
                        Registered Office
                      </span>
                      <p className="leading-relaxed text-neutral-200">
                        Road No-1b, Basant Vihar, Harmu Housing Colony, Ranchi,
                        Jharkhand 834002, India
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 border-t border-white/10 pt-4 text-xs font-medium text-neutral-300">
                  Connecting Businesses. Empowering Communities. Building
                  Digital Experiences.
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
