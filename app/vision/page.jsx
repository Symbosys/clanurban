import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import {
  ArrowRight,
  ChevronDown,
  Eye,
  Compass,
  Leaf,
  Users,
  Network,
  Lightbulb,
  Sparkles,
  CheckCircle2,
  TrendingUp,
} from "lucide-react";

export const metadata = {
  title: "Our Vision | Clan Urban Private Limited",
  description:
    "Discover Clan Urban's vision to build a connected food ecosystem through consumer brands, technology, and innovation.",
};

const pillars = [
  {
    Icon: Leaf,
    number: "01",
    title: "Better Food Experiences",
    description:
      "Building food-focused brands around uncompromised quality, freshness, hygiene, and everyday convenience.",
  },
  {
    Icon: Users,
    number: "02",
    title: "Consumer Connections",
    description:
      "Creating lasting trust between modern households, local kitchens, and the food brands they rely on daily.",
  },
  {
    Icon: Network,
    number: "03",
    title: "Connected Ecosystem",
    description:
      "Uniting sourcing, cold-chain operations, vendor portals, and last-mile delivery on one cohesive platform.",
  },
  {
    Icon: Lightbulb,
    number: "04",
    title: "Technology & Innovation",
    description:
      "Applying thoughtful digital solutions and data insights to continuously elevate how India buys food.",
  },
];

const ecosystemNodes = [
  {
    badge: "Consumer Brand 01",
    name: "Clan Fresh™",
    role: "Fresh Meat & Seafood",
    description:
      "Hygienically sourced chicken, mutton, fish, and seafood delivered fresh to your doorstep.",
    href: "/businesses/clan-fresh",
  },
  {
    badge: "Consumer Brand 02",
    name: "Tanggy™",
    role: "Local Kitchens & Meals",
    description:
      "Authentic biryanis, rice bowls, and regional meals connecting food lovers with trusted local kitchens.",
    href: "/businesses/tanggy",
  },
  {
    badge: "Core Enabler",
    name: "Clan Urban Tech",
    role: "Digital & Logistics Backbone",
    description:
      "Customer apps, vendor portals, delivery management, and cloud systems powering every order.",
    href: "/technology",
  },
];

export default function VisionPage() {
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
                <Eye size={13} />
                OUR VISION
              </div>

              <h1 className="mb-4 font-[var(--font-heading)] text-[34px] font-extrabold leading-[1.06] tracking-[-1.2px] text-[#13231e] sm:text-[46px] lg:text-[52px]">
                Building India&apos;s Most Trusted{" "}
                <span className="relative z-10 inline-block">
                  Food Ecosystem.
                  <span
                    className="absolute bottom-1 left-0 -z-10 h-2.5 w-full rounded-xs bg-[#b8f34b]/75"
                    aria-hidden="true"
                  />
                </span>
              </h1>

              <p className="mb-7 max-w-[540px] text-[15.5px] leading-[1.7] text-[#4e5a56]">
                We envision a connected food commerce landscape where
                technology, transparency, and consumer-first brands make fresh,
                safe, and delicious food effortless for every household.
              </p>

              <div className="flex flex-wrap gap-3.5">
                <a
                  href="#pillars"
                  className="inline-flex items-center gap-2 rounded-full bg-[#b8f34b] px-6 py-3 text-sm font-extrabold text-[#13231e] shadow-[0_8px_20px_-6px_rgba(184,243,75,0.7)] transition-all hover:-translate-y-0.5 hover:bg-[#a9e63a]"
                >
                  Explore Our Pillars
                  <ChevronDown size={16} />
                </a>

                <Link
                  href="/#businesses"
                  className="inline-flex items-center gap-2 rounded-full border border-[#13231e]/20 bg-white px-6 py-3 text-sm font-semibold text-[#13231e] transition-all hover:border-[#13231e] hover:bg-neutral-50"
                >
                  Our Businesses
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>

            <div className="overflow-hidden rounded-3xl border border-neutral-200 shadow-[0_24px_55px_-16px_rgba(19,35,30,0.16)]">
              <img
                src="/images/pages/vision-ecosystem.jpg"
                alt="Connected Indian food-tech ecosystem"
                className="h-[320px] w-full object-cover sm:h-[380px]"
              />
            </div>
          </div>
        </section>

        {/* 2. VISION & DIRECTION */}
        <section className="bg-white py-16">
          <div className="mx-auto max-w-[1240px] px-5">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.2fr_0.8fr]">
              <div className="rounded-[22px] border border-cu-border bg-cu-surface p-8 sm:p-10">
                <div className="mb-3 inline-flex items-center gap-2.5 text-xs font-extrabold uppercase tracking-[1.8px] text-cu-forest-mid before:h-[2px] before:w-7 before:bg-cu-lime before:content-['']">
                  LONG-TERM PURPOSE
                </div>
                <h2 className="mb-4 font-[var(--font-heading)] text-[28px] font-extrabold leading-tight text-cu-ink sm:text-[36px]">
                  Innovating Food. Enriching Lives.
                </h2>
                <p className="mb-4 text-[15.5px] leading-[1.75] text-cu-muted">
                  Food is central to every Indian home, yet fresh protein and
                  everyday meal discovery still suffer from fragmented quality
                  and inconsistent standards.
                </p>
                <p className="text-[15.5px] leading-[1.75] text-cu-muted">
                  Clan Urban Private Limited is bridging this gap by building
                  focused consumer brands backed by modern logistics, food
                  safety discipline, and scalable technology.
                </p>
              </div>

              <div className="flex flex-col justify-between rounded-[22px] bg-cu-forest-dark p-8 text-white sm:p-10">
                <div>
                  <div className="mb-5 grid h-12 w-12 place-items-center rounded-xl bg-cu-lime text-cu-ink">
                    <Compass size={22} />
                  </div>
                  <span className="mb-2 block text-xs font-extrabold uppercase tracking-[2px] text-cu-lime">
                    North Star
                  </span>
                  <h3 className="font-[var(--font-heading)] text-2xl font-extrabold leading-snug">
                    &ldquo;Freshness, taste, and convenience delivered with
                    integrity.&rdquo;
                  </h3>
                </div>

                <div className="mt-6 flex items-center gap-2 border-t border-white/15 pt-5 text-xs font-bold text-white/80">
                  <Sparkles size={15} className="text-cu-lime" />
                  <span>Clan Urban Private Limited</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. FOUR STRATEGIC PILLARS */}
        <section
          id="pillars"
          className="border-y border-cu-border bg-cu-surface py-16"
        >
          <div className="mx-auto max-w-[1240px] px-5">
            <div className="mb-10 text-center">
              <div className="mb-2.5 flex items-center justify-center gap-3.5 text-xs font-extrabold uppercase tracking-[2px] text-cu-forest-mid before:h-[1.5px] before:w-14 before:bg-cu-lime-border before:content-[''] after:h-[1.5px] after:w-14 after:bg-cu-lime-border after:content-['']">
                STRATEGIC PILLARS
              </div>
              <h2 className="font-[var(--font-heading)] text-[28px] font-extrabold tracking-[-0.8px] text-cu-ink sm:text-[38px]">
                Four Pillars Shaping Our Future
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {pillars.map(({ Icon, number, title, description }) => (
                <div
                  key={number}
                  className="flex flex-col justify-between rounded-[18px] border border-cu-border bg-white p-6 shadow-[0_6px_20px_rgba(5,51,32,0.04)] transition-all hover:-translate-y-0.5 hover:border-cu-lime"
                >
                  <div>
                    <div className="mb-5 flex items-center justify-between">
                      <div className="grid h-12 w-12 place-items-center rounded-xl bg-cu-lime-soft text-cu-forest">
                        <Icon size={22} />
                      </div>
                      <span className="font-[var(--font-heading)] text-sm font-extrabold text-cu-forest-mid/60">
                        {number}
                      </span>
                    </div>
                    <h3 className="mb-2 font-[var(--font-heading)] text-lg font-extrabold text-cu-ink">
                      {title}
                    </h3>
                    <p className="text-sm leading-relaxed text-cu-muted">
                      {description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. CONNECTED ECOSYSTEM */}
        <section className="bg-white py-16">
          <div className="mx-auto max-w-[1240px] px-5">
            <div className="mb-10 max-w-[680px]">
              <div className="mb-2 inline-flex items-center gap-2.5 text-xs font-extrabold uppercase tracking-[1.8px] text-cu-forest-mid before:h-[2px] before:w-7 before:bg-cu-lime before:content-['']">
                UNIFIED ECOSYSTEM
              </div>
              <h2 className="font-[var(--font-heading)] text-[28px] font-extrabold leading-tight tracking-[-0.8px] text-cu-ink sm:text-[38px]">
                One Vision. Multiple Food Experiences.
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {ecosystemNodes.map((node) => (
                <article
                  key={node.name}
                  className="flex flex-col justify-between rounded-[20px] border border-cu-border bg-cu-surface p-7 transition-all hover:-translate-y-0.5 hover:border-cu-lime hover:bg-white hover:shadow-lg"
                >
                  <div>
                    <span className="mb-3 inline-block rounded-full border border-cu-lime-border bg-cu-lime-soft px-3 py-1 text-[11px] font-bold text-cu-forest">
                      {node.badge}
                    </span>
                    <h3 className="font-[var(--font-heading)] text-2xl font-extrabold text-cu-ink">
                      {node.name}
                    </h3>
                    <p className="mb-3 text-xs font-bold uppercase tracking-wider text-cu-forest-mid">
                      {node.role}
                    </p>
                    <p className="mb-6 text-sm leading-relaxed text-cu-muted">
                      {node.description}
                    </p>
                  </div>

                  <Link
                    href={node.href}
                    className="inline-flex items-center gap-2 text-sm font-bold text-cu-forest hover:text-cu-forest-dark"
                  >
                    Explore More
                    <ArrowRight size={15} />
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 5. FUTURE OUTLOOK & CTA */}
        <section className="bg-white pb-16">
          <div className="mx-auto max-w-[1240px] px-5">
            <div className="grid grid-cols-1 items-center gap-8 rounded-[24px] bg-cu-forest-dark p-8 text-white shadow-[0_20px_48px_rgba(5,51,32,0.16)] lg:grid-cols-[1.2fr_0.8fr] lg:p-12">
              <div>
                <span className="mb-2 block text-xs font-extrabold uppercase tracking-[2px] text-cu-lime">
                  LOOKING AHEAD
                </span>
                <h2 className="mb-3 font-[var(--font-heading)] text-[28px] font-extrabold leading-tight sm:text-[36px]">
                  Growing Responsibly Across India.
                </h2>
                <p className="mb-6 max-w-[560px] text-[15px] leading-relaxed text-white/80">
                  As we expand into new neighbourhoods and cities, our focus
                  remains unchanged: empowering local partners, upholding
                  100% food safety compliance, and delighting customers every
                  day.
                </p>

                <div className="flex flex-wrap gap-3.5">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-full bg-cu-lime px-6 py-3.5 text-sm font-extrabold text-cu-ink transition-all hover:-translate-y-0.5 hover:bg-cu-lime-hover"
                  >
                    Partner With Us
                    <ArrowRight size={16} />
                  </Link>
                  <Link
                    href="/technology"
                    className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/5 px-6 py-3.5 text-sm font-bold text-white transition-all hover:border-cu-lime hover:bg-cu-forest"
                  >
                    Explore Our Technology
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </div>

              <div className="space-y-3 rounded-2xl border border-white/15 bg-white/5 p-6">
                <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-cu-lime">
                  <TrendingUp size={15} />
                  <span>Growth Priorities</span>
                </div>
                {[
                  "Expanding hyperlocal cold-chain hubs",
                  "Onboarding trusted local kitchen partners",
                  "Continuous customer experience innovation",
                ].map((goal) => (
                  <div
                    key={goal}
                    className="flex items-center gap-2.5 text-sm text-white/85"
                  >
                    <CheckCircle2
                      size={16}
                      className="shrink-0 text-cu-lime"
                    />
                    <span>{goal}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
