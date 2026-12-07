import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import {
  ArrowRight,
  ChevronDown,
  Handshake,
  Store,
  Truck,
  ShieldCheck,
  BarChart3,
  CheckCircle2,
  Sparkles,
  TrendingUp,
  Layers,
} from "lucide-react";

export const metadata = {
  title: "Partner With Us | Clan Urban Private Limited",
  description:
    "Partner with Clan Urban Private Limited as a supplier, local kitchen, or delivery partner across Clan Fresh and Tanggy.",
};

const partnerTracks = [
  {
    badge: "Tanggy™",
    Icon: Store,
    title: "Local Kitchen & Meal Partners",
    description:
      "Connect your kitchen with customers looking for authentic biryanis, rice meals, and regional dishes through a streamlined digital storefront.",
    points: [
      "Dedicated Vendor Portal for live order management",
      "Increased neighbourhood visibility and repeat orders",
      "Reliable last-mile delivery coordination",
    ],
  },
  {
    badge: "Clan Fresh™",
    Icon: ShieldCheck,
    title: "Meat, Poultry & Seafood Suppliers",
    description:
      "Join our quality-focused sourcing network supplying fresh chicken, mutton, fish, and seafood under strict hygiene and cold-chain standards.",
    points: [
      "Consistent demand forecasting and volume planning",
      "Transparent quality grading and operational support",
      "Timely, structured settlement cycles",
    ],
  },
  {
    badge: "Logistics",
    Icon: Truck,
    title: "Delivery & Fleet Partners",
    description:
      "Power our 30-minute express delivery promise with smart route dispatch, clear earnings, and responsive rider support.",
    points: [
      "Zone-optimized order batching and navigation",
      "Flexible scheduling and performance incentives",
      "Dedicated on-ground partner assistance",
    ],
  },
];

const benefits = [
  {
    step: "01",
    Icon: Layers,
    title: "Technology-First Operations",
    description:
      "Manage orders, inventory, and fulfillment effortlessly through our unified vendor and delivery platforms.",
  },
  {
    step: "02",
    Icon: ShieldCheck,
    title: "Quality & FSSAI Alignment",
    description:
      "Clear guidance on packaging, cold-chain handling, and food safety compliance to build lasting customer trust.",
  },
  {
    step: "03",
    Icon: BarChart3,
    title: "Transparent Settlements",
    description:
      "Clear order-level reporting and predictable payout cycles designed for long-term partner confidence.",
  },
  {
    step: "04",
    Icon: TrendingUp,
    title: "Shared Brand Growth",
    description:
      "Benefit from Clan Urban's consumer marketing, digital discovery, and growing customer base.",
  },
];

const onboardingSteps = [
  {
    step: "01",
    title: "Share Your Details",
    description:
      "Reach out via our contact form with your business category, location, and partnership interest.",
  },
  {
    step: "02",
    title: "Quality & Alignment Review",
    description:
      "Our partner onboarding team connects with you to review hygiene, FSSAI, and operational readiness.",
  },
  {
    step: "03",
    title: "Go Live on Clan Urban",
    description:
      "Get onboarded onto our vendor or delivery platform and start serving customers together.",
  },
];

export default function PartnerPage() {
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

          <div className="relative z-[2] mx-auto grid max-w-[1240px] grid-cols-1 items-center gap-10 px-5 lg:grid-cols-[1.08fr_0.92fr]">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#d8f1a8] bg-[#f4fce7] px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[1.8px] text-[#3f6a0c]">
                <Handshake size={13} />
                PARTNER WITH US
              </div>

              <h1 className="mb-4 font-[var(--font-heading)] text-[34px] font-extrabold leading-[1.06] tracking-[-1.2px] text-[#13231e] sm:text-[46px] lg:text-[52px]">
                Growing Together With{" "}
                <span className="relative z-10 inline-block">
                  Trusted Partners.
                  <span
                    className="absolute bottom-1 left-0 -z-10 h-2.5 w-full rounded-xs bg-[#b8f34b]/75"
                    aria-hidden="true"
                  />
                </span>
              </h1>

              <p className="mb-7 max-w-[540px] text-[15.5px] leading-[1.7] text-[#4e5a56]">
                We welcome partnerships with suppliers, local kitchens, delivery
                partners, and business associates who share our commitment to
                freshness, hygiene, and customer delight.
              </p>

              <div className="flex flex-wrap gap-3.5">
                <a
                  href="#tracks"
                  className="inline-flex items-center gap-2 rounded-full bg-[#b8f34b] px-6 py-3 text-sm font-extrabold text-[#13231e] shadow-[0_8px_20px_-6px_rgba(184,243,75,0.7)] transition-all hover:-translate-y-0.5 hover:bg-[#a9e63a]"
                >
                  Explore Partnership Tracks
                  <ChevronDown size={16} />
                </a>

                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-[#13231e]/20 bg-white px-6 py-3 text-sm font-semibold text-[#13231e] transition-all hover:border-[#13231e] hover:bg-neutral-50"
                >
                  Apply to Partner
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>

            <div className="overflow-hidden rounded-3xl border border-neutral-200 shadow-[0_24px_55px_-16px_rgba(19,35,30,0.16)]">
              <img
                src="/images/home/partner-handshake.jpg"
                alt="Clan Urban business partnership"
                className="h-[320px] w-full object-cover sm:h-[380px]"
              />
            </div>
          </div>
        </section>

        {/* 2. PARTNERSHIP TRACKS */}
        <section id="tracks" className="bg-white py-16">
          <div className="mx-auto max-w-[1240px] px-5">
            <div className="mb-10 text-center">
              <div className="mb-2.5 flex items-center justify-center gap-3.5 text-xs font-extrabold uppercase tracking-[2px] text-cu-forest-mid before:h-[1.5px] before:w-14 before:bg-cu-lime-border before:content-[''] after:h-[1.5px] after:w-14 after:bg-cu-lime-border after:content-['']">
                PARTNERSHIP TRACKS
              </div>
              <h2 className="font-[var(--font-heading)] text-[28px] font-extrabold tracking-[-0.8px] text-cu-ink sm:text-[38px]">
                How You Can Collaborate With Us
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
              {partnerTracks.map(({ badge, Icon, title, description, points }) => (
                <article
                  key={title}
                  className="flex flex-col justify-between rounded-[20px] border border-cu-border bg-cu-surface p-7 transition-all hover:-translate-y-1 hover:border-cu-lime hover:bg-white hover:shadow-lg"
                >
                  <div>
                    <div className="mb-5 flex items-center justify-between">
                      <div className="grid h-12 w-12 place-items-center rounded-xl bg-cu-lime-soft text-cu-forest">
                        <Icon size={22} />
                      </div>
                      <span className="rounded-full border border-cu-lime-border bg-white px-3 py-1 text-[11px] font-extrabold text-cu-forest">
                        {badge}
                      </span>
                    </div>

                    <h3 className="mb-2.5 font-[var(--font-heading)] text-xl font-extrabold text-cu-ink">
                      {title}
                    </h3>
                    <p className="mb-5 text-sm leading-relaxed text-cu-muted">
                      {description}
                    </p>

                    <ul className="mb-6 flex flex-col gap-2.5">
                      {points.map((pt) => (
                        <li
                          key={pt}
                          className="flex items-start gap-2 text-[13.5px] font-medium text-cu-ink"
                        >
                          <CheckCircle2
                            size={16}
                            className="mt-0.5 shrink-0 text-cu-forest"
                          />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 text-sm font-bold text-cu-forest hover:text-cu-forest-dark"
                  >
                    Enquire Now
                    <ArrowRight size={15} />
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 3. WHY PARTNER WITH US */}
        <section className="border-y border-cu-border bg-cu-surface py-16">
          <div className="mx-auto max-w-[1240px] px-5">
            <div className="mb-10 max-w-[660px]">
              <div className="mb-2 inline-flex items-center gap-2.5 text-xs font-extrabold uppercase tracking-[1.8px] text-cu-forest-mid before:h-[2px] before:w-7 before:bg-cu-lime before:content-['']">
                WHY CLAN URBAN
              </div>
              <h2 className="font-[var(--font-heading)] text-[28px] font-extrabold leading-tight tracking-[-0.8px] text-cu-ink sm:text-[38px]">
                Built for Mutual, Sustainable Growth.
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {benefits.map(({ step, Icon, title, description }) => (
                <div
                  key={step}
                  className="rounded-[18px] border border-cu-border bg-white p-6 shadow-[0_6px_18px_rgba(5,51,32,0.04)] transition-all hover:-translate-y-0.5 hover:border-cu-lime"
                >
                  <div className="mb-5 flex items-center justify-between">
                    <div className="grid h-11 w-11 place-items-center rounded-xl bg-cu-lime-soft text-cu-forest">
                      <Icon size={21} />
                    </div>
                    <span className="font-[var(--font-heading)] text-sm font-extrabold text-cu-forest-mid/60">
                      {step}
                    </span>
                  </div>
                  <h3 className="mb-2 font-[var(--font-heading)] text-lg font-extrabold text-cu-ink">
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

        {/* 4. ONBOARDING STEPS + CTA */}
        <section className="bg-white py-16">
          <div className="mx-auto max-w-[1240px] px-5">
            <div className="mb-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {onboardingSteps.map((item) => (
                <div
                  key={item.step}
                  className="rounded-[18px] border border-cu-border bg-cu-surface p-7"
                >
                  <span className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-cu-forest-dark font-[var(--font-heading)] text-sm font-extrabold text-cu-lime">
                    {item.step}
                  </span>
                  <h3 className="mb-2 font-[var(--font-heading)] text-xl font-extrabold text-cu-ink">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-cu-muted">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex flex-col items-start justify-between gap-6 rounded-[24px] bg-cu-forest-dark p-8 text-white shadow-[0_20px_48px_rgba(5,51,32,0.16)] md:flex-row md:items-center lg:p-12">
              <div>
                <div className="mb-2 inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[2px] text-cu-lime">
                  <Sparkles size={13} />
                  START YOUR JOURNEY
                </div>
                <h2 className="font-[var(--font-heading)] text-[26px] font-extrabold leading-tight sm:text-[34px]">
                  Ready to Partner With Clan Urban?
                </h2>
                <p className="mt-2 max-w-[540px] text-sm leading-relaxed text-white/80">
                  Reach out to our team and let&apos;s explore how we can grow
                  together.
                </p>
              </div>

              <Link
                href="/contact"
                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-cu-lime px-7 py-3.5 text-sm font-extrabold text-cu-ink transition-all hover:-translate-y-0.5 hover:bg-cu-lime-hover"
              >
                Partner Now
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
