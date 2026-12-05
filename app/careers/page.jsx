import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import {
  ArrowRight,
  ChevronDown,
  Users,
  HeartHandshake,
  TrendingUp,
  BriefcaseBusiness,
  Truck,
  ClipboardCheck,
  Headset,
  Megaphone,
  GraduationCap,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

export const metadata = {
  title: "Careers | Join the Clan Urban Team",
  description:
    "Explore career opportunities at Clan Urban Private Limited, a technology-driven fresh meat and food commerce company.",
  keywords: [
    "Clan Urban careers",
    "food industry jobs",
    "fresh meat industry careers",
    "food retail careers",
    "Clan Urban jobs",
  ],
  openGraph: {
    title: "Careers | Clan Urban",
    description:
      "Discover career opportunities and become part of the Clan Urban journey.",
    type: "website",
  },
};

const opportunities = [
  {
    Icon: ClipboardCheck,
    title: "Quality & Food Safety",
    description:
      "Drive hygiene standards, cold-chain compliance, and product quality across sourcing and fulfillment.",
  },
  {
    Icon: Truck,
    title: "Supply Chain & Operations",
    description:
      "Coordinate sourcing, hub inventory, express dispatch, and seamless last-mile logistics.",
  },
  {
    Icon: Headset,
    title: "Customer Experience",
    description:
      "Support customers with product guidance, order assistance, and responsive communication.",
  },
  {
    Icon: Megaphone,
    title: "Marketing & Branding",
    description:
      "Shape brand storytelling, digital growth, and customer engagement for Clan Fresh and Tanggy.",
  },
  {
    Icon: BriefcaseBusiness,
    title: "Business & Strategy",
    description:
      "Lead partner onboarding, commercial planning, and expansion across new neighbourhoods.",
  },
  {
    Icon: GraduationCap,
    title: "Internships & Learning",
    description:
      "Hands-on learning opportunities for students and early-career builders eager to grow.",
  },
];

const culturePillars = [
  {
    step: "01",
    Icon: Users,
    title: "People-First Environment",
    description:
      "A collaborative, respectful workplace where every voice contributes to better outcomes.",
  },
  {
    step: "02",
    Icon: HeartHandshake,
    title: "Ownership & Integrity",
    description:
      "We trust our team with real responsibility and value transparent, thoughtful execution.",
  },
  {
    step: "03",
    Icon: TrendingUp,
    title: "Continuous Growth",
    description:
      "Grow alongside a fast-moving food-tech company building brands people rely on daily.",
  },
];

export default function CareersPage() {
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

          <div className="relative z-[2] mx-auto grid max-w-[1240px] grid-cols-1 items-center gap-10 px-5 lg:grid-cols-[1.08fr_0.92fr]">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-cu-lime/30 bg-white/10 px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-[2px] text-cu-lime">
                <Sparkles size={13} />
                CAREERS AT CLAN URBAN
              </div>

              <h1 className="mb-5 font-[var(--font-heading)] text-[38px] font-extrabold leading-[1.08] tracking-[-1.5px] sm:text-[52px] lg:text-[58px]">
                Build the Future of{" "}
                <span className="text-cu-lime">Food Commerce.</span>
              </h1>

              <p className="mb-8 max-w-[540px] text-[17px] leading-[1.65] text-white/85">
                Be part of our journey to revolutionize how India discovers and
                receives fresh meat, seafood, and everyday meals — powered by
                quality and technology.
              </p>

              <div className="flex flex-wrap gap-3.5">
                <a
                  href="#opportunities"
                  className="inline-flex items-center gap-2 rounded-full bg-cu-lime px-6 py-3.5 text-sm font-extrabold text-cu-ink transition-all hover:-translate-y-0.5 hover:bg-cu-lime-hover"
                >
                  Explore Career Areas
                  <ChevronDown size={16} />
                </a>

                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/5 px-6 py-3.5 text-sm font-bold text-white transition-all hover:border-cu-lime hover:bg-cu-forest"
                >
                  Connect With Us
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>

            <div className="overflow-hidden rounded-[22px] border border-white/15 shadow-2xl">
              <img
                src="/images/home/careers-team.jpg"
                alt="Clan Urban team"
                className="h-[320px] w-full object-cover sm:h-[380px]"
              />
            </div>
          </div>
        </section>

        {/* 2. WHY WORK WITH US */}
        <section className="border-b border-cu-border bg-cu-surface py-16">
          <div className="mx-auto max-w-[1240px] px-5">
            <div className="mb-10 max-w-[660px]">
              <div className="mb-2 inline-flex items-center gap-2.5 text-xs font-extrabold uppercase tracking-[1.8px] text-cu-forest-mid before:h-[2px] before:w-7 before:bg-cu-lime before:content-['']">
                OUR CULTURE
              </div>
              <h2 className="font-[var(--font-heading)] text-[28px] font-extrabold leading-tight tracking-[-0.8px] text-cu-ink sm:text-[38px]">
                A Workplace Built on Purpose &amp; Trust.
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {culturePillars.map(({ step, Icon, title, description }) => (
                <div
                  key={step}
                  className="rounded-[18px] border border-cu-border bg-white p-7 shadow-[0_6px_18px_rgba(5,51,32,0.04)] transition-all hover:-translate-y-0.5 hover:border-cu-lime"
                >
                  <div className="mb-5 flex items-center justify-between">
                    <div className="grid h-12 w-12 place-items-center rounded-xl bg-cu-lime-soft text-cu-forest">
                      <Icon size={22} />
                    </div>
                    <span className="font-[var(--font-heading)] text-sm font-extrabold text-cu-forest-mid/60">
                      {step}
                    </span>
                  </div>
                  <h3 className="mb-2 font-[var(--font-heading)] text-xl font-extrabold text-cu-ink">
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

        {/* 3. CAREER AREAS */}
        <section id="opportunities" className="bg-white py-16">
          <div className="mx-auto max-w-[1240px] px-5">
            <div className="mb-10 text-center">
              <div className="mb-2.5 flex items-center justify-center gap-3.5 text-xs font-extrabold uppercase tracking-[2px] text-cu-forest-mid before:h-[1.5px] before:w-14 before:bg-cu-lime-border before:content-[''] after:h-[1.5px] after:w-14 after:bg-cu-lime-border after:content-['']">
                CAREER AREAS
              </div>
              <h2 className="font-[var(--font-heading)] text-[28px] font-extrabold tracking-[-0.8px] text-cu-ink sm:text-[38px]">
                Where You Can Make an Impact
              </h2>
              <p className="mt-2 text-[15px] text-cu-muted">
                Explore functional areas across operations, food safety,
                technology, and brand growth.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {opportunities.map(({ Icon, title, description }) => (
                <article
                  key={title}
                  className="flex flex-col justify-between rounded-[18px] border border-cu-border bg-cu-surface p-6 transition-all hover:-translate-y-0.5 hover:border-cu-lime hover:bg-white hover:shadow-lg"
                >
                  <div>
                    <div className="mb-4 grid h-12 w-12 place-items-center rounded-xl bg-cu-lime-soft text-cu-forest">
                      <Icon size={22} />
                    </div>
                    <h3 className="mb-2 font-[var(--font-heading)] text-lg font-extrabold text-cu-ink">
                      {title}
                    </h3>
                    <p className="mb-5 text-sm leading-relaxed text-cu-muted">
                      {description}
                    </p>
                  </div>

                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-cu-forest hover:text-cu-forest-dark"
                  >
                    Express Interest
                    <ArrowRight size={14} />
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 4. APPLICATION CTA */}
        <section className="bg-white pb-16">
          <div className="mx-auto max-w-[1240px] px-5">
            <div className="grid grid-cols-1 items-center gap-8 rounded-[24px] bg-cu-forest-dark p-8 text-white shadow-[0_20px_48px_rgba(5,51,32,0.16)] lg:grid-cols-[1.2fr_0.8fr] lg:p-12">
              <div>
                <span className="mb-2 block text-xs font-extrabold uppercase tracking-[2px] text-cu-lime">
                  JOIN OUR JOURNEY
                </span>
                <h2 className="mb-3 font-[var(--font-heading)] text-[28px] font-extrabold leading-tight sm:text-[36px]">
                  Don&apos;t See a Specific Role Listed?
                </h2>
                <p className="mb-6 max-w-[540px] text-[15px] leading-relaxed text-white/80">
                  We are always excited to meet driven individuals passionate
                  about food commerce, operations, and technology. Reach out and
                  introduce yourself.
                </p>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-cu-lime px-6 py-3.5 text-sm font-extrabold text-cu-ink transition-all hover:-translate-y-0.5 hover:bg-cu-lime-hover"
                >
                  Apply or Connect
                  <ArrowRight size={16} />
                </Link>
              </div>

              <div className="space-y-3 rounded-2xl border border-white/15 bg-white/5 p-6">
                <strong className="block text-xs font-extrabold uppercase tracking-wider text-cu-lime">
                  What We Value
                </strong>
                {[
                  "Curiosity and a problem-solving mindset",
                  "Respect for food quality and customer trust",
                  "Teamwork and accountability",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2.5 text-sm text-white/85"
                  >
                    <CheckCircle2
                      size={16}
                      className="shrink-0 text-cu-lime"
                    />
                    <span>{item}</span>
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
