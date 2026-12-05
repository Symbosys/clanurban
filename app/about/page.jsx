import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import {
  ArrowRight,
  ChevronDown,
  Rocket,
  Target,
  ShieldCheck,
  HeartHandshake,
  CheckCircle2,
  Users,
  Drumstick,
  Beef,
  Fish,
  Waves,
  Sparkles,
} from "lucide-react";

export const metadata = {
  title: "About Us",
  description:
    "Get to know Clan Urban Private Limited, a technology-driven fresh meat and non-vegetarian food company focused on chicken, mutton, fish, seafood, and local kitchen experiences.",
  keywords: [
    "About Clan Urban",
    "Clan Urban Private Limited",
    "fresh meat brand",
    "fresh chicken and mutton",
    "fish and seafood",
    "Clan Fresh",
    "Tanggy",
  ],
  openGraph: {
    title: "About Us | Clan Urban",
    description:
      "Discover Clan Urban's story, purpose, and commitment to transforming the fresh food and non-vegetarian commerce experience in India.",
    type: "website",
  },
};

const stats = [
  { value: "2 Brands", label: "Clan Fresh & Tanggy" },
  { value: "100%", label: "FSSAI Compliant" },
  { value: "30-Min*", label: "Express Delivery" },
  { value: "Tech-First", label: "Connected Ecosystem" },
];

const values = [
  {
    step: "01",
    Icon: ShieldCheck,
    title: "Quality Consciousness",
    description:
      "Recognising the importance of strict hygiene, cold-chain care, and responsible practices across every order.",
  },
  {
    step: "02",
    Icon: HeartHandshake,
    title: "Customer Focus",
    description:
      "Keeping individual customers, families, and their everyday kitchen preferences at the centre of everything we build.",
  },
  {
    step: "03",
    Icon: CheckCircle2,
    title: "Transparency",
    description:
      "Believing in clear product information, honest communication, and traceable standards customers can trust.",
  },
  {
    step: "04",
    Icon: Users,
    title: "Responsibility",
    description:
      "Valuing ethical sourcing, empowered local partners, continuous learning, and attention to every detail.",
  },
];

const categories = [
  {
    Icon: Drumstick,
    title: "Fresh Chicken",
    description:
      "Versatile, hygienically cleaned cuts tailored for everyday home-cooked meals.",
    image: "/images/clan-urban-fresh-chicken.jpg",
  },
  {
    Icon: Beef,
    title: "Fresh Mutton",
    description:
      "Tender, carefully selected cuts crafted for traditional dishes and special feasts.",
    image: "/images/clan-urban-fresh-mutton.jpg",
  },
  {
    Icon: Fish,
    title: "Fresh Fish",
    description:
      "Diverse freshwater and coastal varieties prepared for a range of regional recipes.",
    image: "/images/clan-urban-fresh-fish.jpg",
  },
  {
    Icon: Waves,
    title: "Seafood",
    description:
      "Curated prawns and coastal delicacies handled with temperature-controlled care.",
    image: "/images/pages/seafood-prawns.jpg",
  },
];

export default function AboutPage() {
  return (
    <>
      <Navbar />

      <main className="bg-white text-cu-ink">
        {/* 1. HERO SECTION */}
        <section className="relative overflow-hidden bg-cu-forest-dark text-white">
          <div className="absolute inset-0 z-[1] opacity-25 md:left-[42%] md:opacity-55">
            <img
              src="/images/home/clan-urban-hq.jpg"
              alt="Clan Urban Private Limited corporate headquarters"
              className="h-full w-full object-cover object-center"
            />
          </div>

          <div
            className="absolute inset-0 z-[2] bg-gradient-to-b from-cu-forest-dark/95 to-cu-forest-dark/90 md:bg-[linear-gradient(100deg,var(--cu-forest-dark)_0%,var(--cu-forest-dark)_46%,rgba(5,51,32,0.85)_62%,rgba(5,51,32,0.35)_100%)]"
            aria-hidden="true"
          />

          <div
            className="pointer-events-none absolute -right-24 -top-24 z-[2] h-96 w-96 rounded-full bg-cu-lime/15 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative z-[3] mx-auto max-w-[1240px] px-5 pb-14 pt-16 lg:pb-16 lg:pt-20">
            <div className="max-w-[660px]">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-cu-lime/30 bg-white/10 px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-[2px] text-cu-lime backdrop-blur-sm">
                <Sparkles size={13} />
                About Clan Urban Private Limited
              </div>

              <h1 className="mb-5 font-[var(--font-heading)] text-[40px] font-extrabold leading-[1.06] tracking-[-1.5px] sm:text-[54px] lg:text-[64px]">
                A Fresh Approach to{" "}
                <span className="text-cu-lime">Everyday Food.</span>
              </h1>

              <p className="mb-8 max-w-[580px] text-[17px] leading-[1.7] text-white/85">
                Clan Urban Private Limited is a technology-driven food commerce
                company building consumer-first brands — from fresh meat and
                seafood to authentic local kitchen meals.
              </p>

              <div className="flex flex-wrap gap-3.5">
                <Link
                  href="/businesses"
                  className="inline-flex items-center gap-2 rounded-full bg-cu-lime px-6 py-3.5 text-sm font-extrabold text-cu-ink transition-all hover:-translate-y-0.5 hover:bg-cu-lime-hover"
                >
                  Explore Our Brands
                  <ArrowRight size={16} />
                </Link>

                <a
                  href="#who-we-are"
                  className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/5 px-6 py-3.5 text-sm font-bold text-white transition-all hover:border-cu-lime hover:bg-cu-forest"
                >
                  Read Our Story
                  <ChevronDown size={16} />
                </a>
              </div>
            </div>

            {/* STATS STRIP */}
            <div className="mt-12 grid grid-cols-2 gap-4 rounded-2xl border border-white/15 bg-white/5 p-5 backdrop-blur-md sm:grid-cols-4">
              {stats.map((item) => (
                <div
                  key={item.label}
                  className="border-white/10 sm:border-r sm:pr-4 sm:last:border-r-0"
                >
                  <strong className="block font-[var(--font-heading)] text-2xl font-extrabold text-cu-lime sm:text-[26px]">
                    {item.value}
                  </strong>
                  <span className="mt-0.5 block text-xs font-medium text-white/75">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 2. WHO WE ARE */}
        <section id="who-we-are" className="bg-white py-16 lg:py-20">
          <div className="mx-auto grid max-w-[1240px] grid-cols-1 items-center gap-10 px-5 lg:grid-cols-[1.05fr_1fr]">
            {/* Visual Feature */}
            <div className="relative">
              <div className="overflow-hidden rounded-[22px] border border-cu-border shadow-[0_18px_45px_rgba(5,51,32,0.08)]">
                <img
                  src="/images/pages/about-kitchen.jpg"
                  alt="Fresh ingredients prepared in a modern Indian kitchen"
                  className="h-[340px] w-full object-cover sm:h-[400px]"
                />
              </div>

              <div className="mt-4 rounded-2xl border border-cu-border bg-cu-forest-dark p-5 text-white shadow-xl sm:absolute sm:-bottom-6 sm:left-6 sm:right-6 sm:mt-0">
                <span className="block text-[11px] font-extrabold uppercase tracking-[1.8px] text-cu-lime">
                  From Our Brand to Your Kitchen
                </span>
                <p className="mt-1.5 text-sm leading-relaxed text-white/85">
                  A fresh, transparent perspective on meat and non-vegetarian
                  food.
                </p>
              </div>
            </div>

            {/* Editorial Story */}
            <div className="sm:pt-4 lg:pt-0">
              <div className="mb-2.5 inline-flex items-center gap-2.5 text-xs font-extrabold uppercase tracking-[1.8px] text-cu-forest-mid before:h-[2px] before:w-7 before:bg-cu-lime before:content-['']">
                WHO WE ARE
              </div>
              <h2 className="mb-4 font-[var(--font-heading)] text-[30px] font-extrabold leading-[1.15] tracking-[-0.8px] text-cu-ink sm:text-[40px]">
                Building a Stronger Food Ecosystem for India.
              </h2>
              <p className="mb-4 text-[15.5px] leading-[1.75] text-cu-muted">
                Founded with a clear purpose to elevate how households buy fresh
                protein and everyday meals,{" "}
                <strong className="font-bold text-cu-ink">
                  Clan Urban Private Limited
                </strong>{" "}
                combines food-grade operational discipline with modern digital
                commerce.
              </p>
              <p className="mb-6 text-[15.5px] leading-[1.75] text-cu-muted">
                Through{" "}
                <strong className="font-bold text-cu-forest">Clan Fresh™</strong>{" "}
                (fresh chicken, mutton, fish &amp; seafood) and{" "}
                <strong className="font-bold text-cu-tanggy-purple">
                  Tanggy™
                </strong>{" "}
                (authentic meals from local kitchens), we make quality, hygiene,
                and convenience effortless for millions of homes.
              </p>

              <div className="mb-7 flex flex-wrap gap-2.5">
                {[
                  "Hygienic Fresh Cuts",
                  "Cold-Chain Integrity",
                  "Technology-Driven",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1.5 rounded-full border border-cu-lime-border bg-cu-lime-soft px-3.5 py-1.5 text-xs font-bold text-cu-forest"
                  >
                    <CheckCircle2 size={14} />
                    {tag}
                  </span>
                ))}
              </div>

              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-full bg-cu-forest px-6 py-3 text-sm font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-cu-forest-dark"
              >
                Explore Our Products
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </section>

        {/* 3. VISION & MISSION */}
        <section className="border-y border-cu-border bg-cu-surface py-16">
          <div className="mx-auto max-w-[1240px] px-5">
            <div className="mb-10 text-center">
              <div className="mb-2.5 flex items-center justify-center gap-3.5 text-xs font-extrabold uppercase tracking-[2px] text-cu-forest-mid before:h-[1.5px] before:w-14 before:bg-cu-lime-border before:content-[''] after:h-[1.5px] after:w-14 after:bg-cu-lime-border after:content-['']">
                PURPOSE &amp; DIRECTION
              </div>
              <h2 className="font-[var(--font-heading)] text-[28px] font-extrabold leading-tight tracking-[-0.8px] text-cu-ink sm:text-[38px]">
                Driven by Quality. Powered by Technology.
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {/* Vision Card */}
              <div className="relative overflow-hidden rounded-[22px] bg-cu-forest-dark p-8 text-white shadow-[0_16px_38px_rgba(5,51,32,0.14)] sm:p-10">
                <div
                  className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-cu-lime/15 blur-2xl"
                  aria-hidden="true"
                />
                <div className="mb-6 grid h-13 w-13 place-items-center rounded-2xl bg-cu-lime text-cu-ink">
                  <Rocket size={24} />
                </div>
                <span className="mb-2 block text-xs font-extrabold uppercase tracking-[2px] text-cu-lime">
                  Our Vision
                </span>
                <h3 className="mb-3 font-[var(--font-heading)] text-2xl font-extrabold leading-snug">
                  To become India&apos;s most trusted food-tech company.
                </h3>
                <p className="text-[15px] leading-relaxed text-white/80">
                  Setting new industry benchmarks in freshness, transparent
                  sourcing, and seamless digital food experiences for every
                  household we serve.
                </p>
              </div>

              {/* Mission Card */}
              <div className="rounded-[22px] border border-cu-border bg-white p-8 shadow-[0_10px_28px_rgba(5,51,32,0.05)] sm:p-10">
                <div className="mb-6 grid h-13 w-13 place-items-center rounded-2xl bg-cu-lime-soft text-cu-forest">
                  <Target size={24} />
                </div>
                <span className="mb-2 block text-xs font-extrabold uppercase tracking-[2px] text-cu-forest-mid">
                  Our Mission
                </span>
                <h3 className="mb-3 font-[var(--font-heading)] text-2xl font-extrabold leading-snug text-cu-ink">
                  To deliver fresh, safe and delicious food with technology.
                </h3>
                <p className="text-[15px] leading-relaxed text-cu-muted">
                  Connecting vetted local partners, hygienic cold-chain
                  operations, and intuitive ordering platforms so customers
                  receive uncompromised quality at their doorstep.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 4. PRODUCT FOCUS */}
        <section className="bg-white py-16">
          <div className="mx-auto max-w-[1240px] px-5">
            <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <div className="mb-2 inline-flex items-center gap-2.5 text-xs font-extrabold uppercase tracking-[1.8px] text-cu-forest-mid before:h-[2px] before:w-7 before:bg-cu-lime before:content-['']">
                  OUR PRODUCT FOCUS
                </div>
                <h2 className="font-[var(--font-heading)] text-[28px] font-extrabold leading-tight tracking-[-0.8px] text-cu-ink sm:text-[38px]">
                  Four Core Categories. One High Standard.
                </h2>
              </div>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 self-start rounded-full border border-cu-border bg-cu-surface px-5 py-2.5 text-sm font-bold text-cu-ink transition-colors hover:border-cu-lime hover:bg-cu-lime-soft"
              >
                View Full Range
                <ArrowRight size={15} />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {categories.map(({ Icon, title, description, image }) => (
                <article
                  key={title}
                  className="group overflow-hidden rounded-[18px] border border-cu-border bg-cu-surface transition-all hover:-translate-y-1 hover:border-cu-lime hover:shadow-lg"
                >
                  <div className="relative h-44 overflow-hidden">
                    <img
                      src={image}
                      alt={title}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute left-3 top-3 grid h-10 w-10 place-items-center rounded-xl bg-white/90 text-cu-forest shadow-sm backdrop-blur-sm">
                      <Icon size={20} />
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="mb-1.5 font-[var(--font-heading)] text-lg font-extrabold text-cu-ink">
                      {title}
                    </h3>
                    <p className="text-sm leading-relaxed text-cu-muted">
                      {description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 5. BRAND VALUES */}
        <section className="border-y border-cu-border bg-cu-surface py-16">
          <div className="mx-auto max-w-[1240px] px-5">
            <div className="mb-10 text-center">
              <div className="mb-2.5 flex items-center justify-center gap-3.5 text-xs font-extrabold uppercase tracking-[2px] text-cu-forest-mid before:h-[1.5px] before:w-14 before:bg-cu-lime-border before:content-[''] after:h-[1.5px] after:w-14 after:bg-cu-lime-border after:content-['']">
                OUR VALUES
              </div>
              <h2 className="font-[var(--font-heading)] text-[28px] font-extrabold leading-tight tracking-[-0.8px] text-cu-ink sm:text-[38px]">
                Principles That Guide Every Decision.
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {values.map(({ step, Icon, title, description }) => (
                <div
                  key={title}
                  className="flex flex-col justify-between rounded-[18px] border border-cu-border bg-white p-6 shadow-[0_6px_20px_rgba(5,51,32,0.04)] transition-all hover:-translate-y-0.5 hover:border-cu-lime"
                >
                  <div>
                    <div className="mb-5 flex items-center justify-between">
                      <div className="grid h-12 w-12 place-items-center rounded-xl bg-cu-lime-soft text-cu-forest">
                        <Icon size={22} />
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
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. FINAL CTA BANNER */}
        <section className="bg-white py-16">
          <div className="mx-auto max-w-[1240px] px-5">
            <div className="relative grid grid-cols-1 items-center gap-8 overflow-hidden rounded-[24px] bg-cu-forest-dark p-8 text-white shadow-[0_20px_48px_rgba(5,51,32,0.16)] lg:grid-cols-[1.25fr_0.75fr] lg:p-12">
              <div
                className="pointer-events-none absolute -left-16 -bottom-16 h-60 w-60 rounded-full bg-cu-lime/15 blur-3xl"
                aria-hidden="true"
              />

              <div className="relative z-[2]">
                <span className="mb-2 block text-xs font-extrabold uppercase tracking-[2px] text-cu-lime">
                  GROW WITH CLAN URBAN
                </span>
                <h2 className="mb-3 font-[var(--font-heading)] text-[28px] font-extrabold leading-tight sm:text-[38px]">
                  Let&apos;s Build a Healthier &amp; Tastier India Together.
                </h2>
                <p className="mb-7 max-w-[560px] text-[15px] leading-relaxed text-white/80">
                  Whether you are a customer, vendor partner, or talented
                  professional looking to shape the future of food commerce, we
                  would love to connect with you.
                </p>

                <div className="flex flex-wrap gap-3.5">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-full bg-cu-lime px-6 py-3.5 text-sm font-extrabold text-cu-ink transition-all hover:-translate-y-0.5 hover:bg-cu-lime-hover"
                  >
                    Get in Touch
                    <ArrowRight size={16} />
                  </Link>
                  <Link
                    href="/careers"
                    className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/5 px-6 py-3.5 text-sm font-bold text-white transition-all hover:border-cu-lime hover:bg-cu-forest"
                  >
                    Explore Careers
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </div>

              <div className="relative z-[2] overflow-hidden rounded-2xl border border-white/15">
                <img
                  src="/images/home/careers-team.jpg"
                  alt="Clan Urban team members"
                  className="h-56 w-full object-cover lg:h-64"
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
