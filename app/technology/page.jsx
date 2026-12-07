import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import {
  ArrowRight,
  ChevronDown,
  ShoppingCart,
  Network,
  BarChart3,
  Smartphone,
  Cloud,
  Database,
  Workflow,
  ShieldCheck,
  Code2,
  Cpu,
  Store,
  Bike,
  Layers,
  CheckCircle2,
} from "lucide-react";

export const metadata = {
  title: "Technology | Clan Urban Private Limited",
  description:
    "Explore Clan Urban's technology vision across digital food commerce, connected operations, and consumer experiences.",
};

const platformModules = [
  { label: "Customer Apps", sub: "Seamless iOS & Android ordering", Icon: Smartphone },
  { label: "Vendor Portal", sub: "Real-time inventory & order sync", Icon: Store },
  { label: "Delivery Management", sub: "Route-optimized dispatch", Icon: Bike },
  { label: "Admin Dashboard", sub: "Live operational visibility", Icon: BarChart3 },
  { label: "Scalable Cloud", sub: "High-availability infrastructure", Icon: Cloud },
  { label: "Secure Payments", sub: "Encrypted & reliable checkout", Icon: ShieldCheck },
];

const capabilities = [
  {
    icon: ShoppingCart,
    number: "01",
    title: "Digital Food Commerce",
    description:
      "Building intuitive digital storefronts that simplify product discovery, cut selection, and everyday ordering.",
    tags: ["Digital Platforms", "Food Commerce", "Customer Experience"],
  },
  {
    icon: Network,
    number: "02",
    title: "Connected Operations",
    description:
      "Unifying sourcing hubs, cold-chain workflows, local kitchens, and last-mile delivery on a single operational backbone.",
    tags: ["Integration", "Automation", "Operations"],
  },
  {
    icon: BarChart3,
    number: "03",
    title: "Data-Driven Decisions",
    description:
      "Using real-time demand analytics and inventory insights to minimize waste, improve freshness, and optimize fulfillment.",
    tags: ["Analytics", "Insights", "Forecasting"],
  },
  {
    icon: Smartphone,
    number: "04",
    title: "Technology-Led Experiences",
    description:
      "Designing fast, responsive mobile and web experiences that connect consumers with Clan Fresh and Tanggy effortlessly.",
    tags: ["Mobile First", "Digital Products", "Innovation"],
  },
];

const technologyStack = [
  {
    icon: Cloud,
    title: "Cloud Infrastructure",
    description: "Resilient, auto-scaling cloud architecture built for peak mealtime traffic.",
  },
  {
    icon: Database,
    title: "Data Systems",
    description: "Structured, real-time data pipelines connecting orders, stock, and logistics.",
  },
  {
    icon: Workflow,
    title: "Workflow Automation",
    description: "Automated order routing, partner notifications, and dispatch coordination.",
  },
  {
    icon: ShieldCheck,
    title: "Security & Trust",
    description: "End-to-end encryption, role-based access, and reliable transaction integrity.",
  },
  {
    icon: Code2,
    title: "Modern Engineering",
    description: "Clean, modular web and mobile architectures engineered for speed and reliability.",
  },
  {
    icon: Cpu,
    title: "Emerging Tech",
    description: "Exploring smart demand forecasting and AI-assisted operational efficiency.",
  },
];

const engineeringPrinciples = [
  "Built for sub-30-minute express fulfillment workflows",
  "Unified architecture powering both Clan Fresh™ and Tanggy™",
  "Designed for transparency from sourcing to doorstep delivery",
];

export default function TechnologyPage() {
  return (
    <>
      <Navbar />

      <main className="bg-white text-cu-ink">
        {/* 1. HERO SECTION */}
        <section className="relative overflow-hidden border-b border-neutral-200/80 bg-[#fcfdfc] py-10 lg:py-14">
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(#dfe3e0_1px,transparent_1px)] [background-size:26px_26px] opacity-55"
            aria-hidden="true"
          />

          <div className="relative z-[2] mx-auto grid max-w-[1240px] grid-cols-1 items-center gap-10 px-5 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#d8f1a8] bg-[#f4fce7] px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[1.8px] text-[#3f6a0c]">
                <Layers size={13} />
                OUR TECHNOLOGY
              </div>

              <h1 className="mb-4 font-[var(--font-heading)] text-[34px] font-extrabold leading-[1.06] tracking-[-1.2px] text-[#13231e] sm:text-[46px] lg:text-[52px]">
                Technology at the{" "}
                <span className="relative z-10 inline-block">
                  Core of Everything.
                  <span
                    className="absolute bottom-1 left-0 -z-10 h-2.5 w-full rounded-xs bg-[#b8f34b]/75"
                    aria-hidden="true"
                  />
                </span>
              </h1>

              <p className="mb-7 max-w-[540px] text-[15.5px] leading-[1.7] text-[#4e5a56]">
                Smart digital platforms engineered for seamless ordering,
                connected cold-chain operations, and better everyday food
                experiences across India.
              </p>

              <div className="flex flex-wrap gap-3.5">
                <a
                  href="#capabilities"
                  className="inline-flex items-center gap-2 rounded-full bg-[#b8f34b] px-6 py-3 text-sm font-extrabold text-[#13231e] shadow-[0_8px_20px_-6px_rgba(184,243,75,0.7)] transition-all hover:-translate-y-0.5 hover:bg-[#a9e63a]"
                >
                  Explore Capabilities
                  <ChevronDown size={16} />
                </a>

                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-[#13231e]/20 bg-white px-6 py-3 text-sm font-semibold text-[#13231e] transition-all hover:border-[#13231e] hover:bg-neutral-50"
                >
                  Partner With Us
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>

            <div className="overflow-hidden rounded-3xl border border-neutral-200 bg-white p-3 shadow-[0_24px_55px_-16px_rgba(19,35,30,0.14)]">
              <img
                src="/images/home/tech-devices.jpg"
                alt="Clan Fresh web storefront and Tanggy mobile app"
                className="w-full rounded-2xl object-cover"
              />
            </div>
          </div>
        </section>

        {/* 2. PLATFORM MODULES */}
        <section className="border-b border-cu-border bg-cu-surface py-14">
          <div className="mx-auto max-w-[1240px] px-5">
            <div className="mb-8 text-center">
              <div className="mb-2.5 flex items-center justify-center gap-3.5 text-xs font-extrabold uppercase tracking-[2px] text-cu-forest-mid before:h-[1.5px] before:w-14 before:bg-cu-lime-border before:content-[''] after:h-[1.5px] after:w-14 after:bg-cu-lime-border after:content-['']">
                CONNECTED ECOSYSTEM
              </div>
              <h2 className="font-[var(--font-heading)] text-[28px] font-extrabold tracking-[-0.8px] text-cu-ink sm:text-[36px]">
                Six Pillars of Our Digital Platform
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
              {platformModules.map(({ label, sub, Icon }) => (
                <div
                  key={label}
                  className="flex flex-col items-center rounded-2xl border border-cu-border bg-white p-5 text-center shadow-[0_6px_18px_rgba(5,51,32,0.04)] transition-all hover:-translate-y-0.5 hover:border-cu-lime"
                >
                  <div className="mb-3 grid h-12 w-12 place-items-center rounded-xl bg-cu-lime-soft text-cu-forest">
                    <Icon size={22} />
                  </div>
                  <h3 className="mb-1 font-[var(--font-heading)] text-sm font-extrabold text-cu-ink">
                    {label}
                  </h3>
                  <p className="text-xs leading-relaxed text-cu-muted">{sub}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. CORE CAPABILITIES */}
        <section id="capabilities" className="bg-white py-16">
          <div className="mx-auto max-w-[1240px] px-5">
            <div className="mb-10 max-w-[680px]">
              <div className="mb-2 inline-flex items-center gap-2.5 text-xs font-extrabold uppercase tracking-[1.8px] text-cu-forest-mid before:h-[2px] before:w-7 before:bg-cu-lime before:content-['']">
                CORE CAPABILITIES
              </div>
              <h2 className="font-[var(--font-heading)] text-[28px] font-extrabold leading-tight tracking-[-0.8px] text-cu-ink sm:text-[38px]">
                Powering Fresh Food Commerce at Scale.
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {capabilities.map(({ icon: Icon, number, title, description, tags }) => (
                <article
                  key={number}
                  className="flex flex-col justify-between rounded-[20px] border border-cu-border bg-cu-surface p-7 transition-all hover:border-cu-lime hover:bg-white hover:shadow-lg"
                >
                  <div>
                    <div className="mb-5 flex items-center justify-between">
                      <div className="grid h-12 w-12 place-items-center rounded-xl bg-cu-forest-dark text-cu-lime">
                        <Icon size={22} />
                      </div>
                      <span className="font-[var(--font-heading)] text-2xl font-black text-cu-forest/25">
                        {number}
                      </span>
                    </div>

                    <h3 className="mb-2.5 font-[var(--font-heading)] text-xl font-extrabold text-cu-ink">
                      {title}
                    </h3>
                    <p className="mb-5 text-[14.5px] leading-relaxed text-cu-muted">
                      {description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-cu-lime-border bg-cu-lime-soft px-3 py-1 text-[11px] font-bold text-cu-forest"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 4. TECHNOLOGY STACK */}
        <section className="border-y border-cu-border bg-cu-surface py-16">
          <div className="mx-auto max-w-[1240px] px-5">
            <div className="mb-10 text-center">
              <div className="mb-2.5 flex items-center justify-center gap-3.5 text-xs font-extrabold uppercase tracking-[2px] text-cu-forest-mid before:h-[1.5px] before:w-14 before:bg-cu-lime-border before:content-[''] after:h-[1.5px] after:w-14 after:bg-cu-lime-border after:content-['']">
                TECHNOLOGY ARCHITECTURE
              </div>
              <h2 className="font-[var(--font-heading)] text-[28px] font-extrabold tracking-[-0.8px] text-cu-ink sm:text-[38px]">
                Built for Speed, Reliability &amp; Scale.
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {technologyStack.map(({ icon: Icon, title, description }) => (
                <div
                  key={title}
                  className="rounded-[18px] border border-cu-border bg-white p-6 shadow-[0_6px_18px_rgba(5,51,32,0.04)] transition-all hover:-translate-y-0.5 hover:border-cu-lime"
                >
                  <div className="mb-4 grid h-11 w-11 place-items-center rounded-xl bg-cu-lime-soft text-cu-forest">
                    <Icon size={21} />
                  </div>
                  <h3 className="mb-1.5 font-[var(--font-heading)] text-lg font-extrabold text-cu-ink">
                    {title}
                  </h3>
                  <p className="text-sm leading-relaxed text-cu-muted">
                    {description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. ENGINEERING APPROACH + CTA */}
        <section className="bg-white py-16">
          <div className="mx-auto max-w-[1240px] px-5">
            <div className="grid grid-cols-1 items-center gap-8 rounded-[24px] bg-cu-forest-dark p-8 text-white shadow-[0_20px_48px_rgba(5,51,32,0.16)] lg:grid-cols-[1.2fr_0.8fr] lg:p-12">
              <div>
                <span className="mb-2 block text-xs font-extrabold uppercase tracking-[2px] text-cu-lime">
                  OUR ENGINEERING PHILOSOPHY
                </span>
                <h2 className="mb-4 font-[var(--font-heading)] text-[28px] font-extrabold leading-tight sm:text-[36px]">
                  Simple for Customers. Powerful Behind the Scenes.
                </h2>
                <ul className="mb-7 flex flex-col gap-3">
                  {engineeringPrinciples.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 text-sm text-white/85"
                    >
                      <CheckCircle2
                        size={17}
                        className="shrink-0 text-cu-lime"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-3.5">
                  <Link
                    href="/#businesses"
                    className="inline-flex items-center gap-2 rounded-full bg-cu-lime px-6 py-3.5 text-sm font-extrabold text-cu-ink transition-all hover:-translate-y-0.5 hover:bg-cu-lime-hover"
                  >
                    See Our Brands in Action
                    <ArrowRight size={16} />
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/5 px-6 py-3.5 text-sm font-bold text-white transition-all hover:border-cu-lime hover:bg-cu-forest"
                  >
                    Connect With Us
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </div>

              <div className="rounded-2xl border border-white/15 bg-white/5 p-6 backdrop-blur-sm">
                <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-cu-lime">
                    Platform Readiness
                  </span>
                  <span className="rounded-full bg-cu-lime/20 px-2.5 py-0.5 text-[11px] font-bold text-cu-lime">
                    Active
                  </span>
                </div>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between text-white/85">
                    <span>Order Routing</span>
                    <strong className="text-cu-lime">Real-time</strong>
                  </div>
                  <div className="flex justify-between text-white/85">
                    <span>Cold-Chain Tracking</span>
                    <strong className="text-cu-lime">End-to-End</strong>
                  </div>
                  <div className="flex justify-between text-white/85">
                    <span>Partner Sync</span>
                    <strong className="text-cu-lime">Automated</strong>
                  </div>
                  <div className="flex justify-between text-white/85">
                    <span>Payment Security</span>
                    <strong className="text-cu-lime">Encrypted</strong>
                  </div>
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
