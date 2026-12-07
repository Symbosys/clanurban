import Link from "next/link";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import {
  ArrowRight,
  ChevronDown,
  Leaf,
  ShoppingBasket,
  ShieldCheck,
  Heart,
  CheckCircle2,
  Clock,
  Snowflake,
  Sparkles,
} from "lucide-react";

export const metadata = {
  title: "Clan Fresh | Clan Urban Private Limited",
  description:
    "Discover Clan Fresh, Clan Urban's fresh meat and seafood brand focused on hygienic cuts, 30-minute delivery, and 100% FSSAI compliance.",
};

const highlights = [
  "Chicken, Fish & Mutton",
  "Hygienic & Fresh Cuts",
  "30-Minute Delivery*",
  "100% FSSAI Compliant",
];

const features = [
  {
    step: "01",
    Icon: Leaf,
    title: "Freshness Focus",
    description:
      "Built around daily-sourced fresh meat and seafood with zero compromise on taste or tenderness.",
  },
  {
    step: "02",
    Icon: ShieldCheck,
    title: "Quality & FSSAI Compliance",
    description:
      "Strict hygiene protocols, clean processing, and 100% FSSAI-aligned quality standards.",
  },
  {
    step: "03",
    Icon: Snowflake,
    title: "Cold-Chain Care",
    description:
      "Temperature-controlled storage and sealed packaging from sourcing hub to your kitchen.",
  },
  {
    step: "04",
    Icon: Clock,
    title: "30-Minute Express Delivery*",
    description:
      "Tech-enabled hyperlocal dispatch bringing fresh, ready-to-cook cuts right to your doorstep.",
  },
];

const categories = [
  {
    name: "Fresh Chicken",
    subtitle: "Everyday Curry & Boneless Cuts",
    description:
      "Hygienically cleaned, tender chicken cuts tailored for daily home cooking and quick recipes.",
    image: "/images/clan-urban-fresh-chicken.jpg",
  },
  {
    name: "Fresh Mutton",
    subtitle: "Rich, Traditional Bone-In & Boneless",
    description:
      "Carefully selected mutton cuts crafted for slow-cooked curries, biryanis, and weekend feasts.",
    image: "/images/clan-urban-fresh-mutton.jpg",
  },
  {
    name: "Fresh Fish",
    subtitle: "Freshwater & Coastal Varieties",
    description:
      "Cleanly dressed, descaled fish fillets and steaks ready for regional pan-fries and curries.",
    image: "/images/clan-urban-fresh-fish.jpg",
  },
  {
    name: "Fresh Seafood",
    subtitle: "Prawns & Coastal Delicacies",
    description:
      "Deveined prawns and coastal selections handled with strict cold-chain care for peak freshness.",
    image: "/images/pages/seafood-prawns.jpg",
  },
];

export default function ClanFreshPage() {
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
                <Sparkles size={13} />
                CLAN URBAN BRAND • CLAN FRESH™
              </div>

              <h1 className="mb-4 font-[var(--font-heading)] text-[34px] font-extrabold leading-[1.06] tracking-[-1.2px] text-[#13231e] sm:text-[46px] lg:text-[52px]">
                Fresh Meat &amp; Seafood{" "}
                <span className="relative z-10 inline-block">
                  at Your Doorstep.
                  <span
                    className="absolute bottom-1 left-0 -z-10 h-2.5 w-full rounded-xs bg-[#b8f34b]/75"
                    aria-hidden="true"
                  />
                </span>
              </h1>

              <p className="mb-5 max-w-[540px] text-[15.5px] leading-[1.7] text-[#4e5a56]">
                Clan Fresh™ brings hygienically processed chicken, mutton,
                fish, and seafood closer to your everyday kitchen — backed by
                cold-chain discipline and technology.
              </p>

              <div className="mb-6 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {highlights.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2 text-sm font-semibold text-[#13231e]"
                  >
                    <CheckCircle2
                      size={16}
                      className="shrink-0 text-[#4e7c10]"
                    />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-3.5">
                <a
                  href="#categories"
                  className="inline-flex items-center gap-2 rounded-full bg-[#b8f34b] px-6 py-3 text-sm font-extrabold text-[#13231e] shadow-[0_8px_20px_-6px_rgba(184,243,75,0.7)] transition-all hover:-translate-y-0.5 hover:bg-[#a9e63a]"
                >
                  Explore Fresh Cuts
                  <ChevronDown size={16} />
                </a>

                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-[#13231e]/20 bg-white px-6 py-3 text-sm font-semibold text-[#13231e] transition-all hover:border-[#13231e] hover:bg-neutral-50"
                >
                  Enquire Now
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>

            <div className="overflow-hidden rounded-3xl border border-neutral-200 shadow-[0_24px_55px_-16px_rgba(19,35,30,0.16)]">
              <img
                src="/images/home/clan-fresh-chicken.jpg"
                alt="Clan Fresh hygienic raw chicken cuts"
                className="h-[320px] w-full object-cover sm:h-[380px]"
              />
            </div>
          </div>
        </section>

        {/* 2. BRAND APPROACH */}
        <section className="border-b border-cu-border bg-cu-surface py-16">
          <div className="mx-auto max-w-[1240px] px-5">
            <div className="mb-10 text-center">
              <div className="mb-2.5 flex items-center justify-center gap-3.5 text-xs font-extrabold uppercase tracking-[2px] text-cu-forest-mid before:h-[1.5px] before:w-14 before:bg-cu-lime-border before:content-[''] after:h-[1.5px] after:w-14 after:bg-cu-lime-border after:content-['']">
                THE CLAN FRESH PROMISE
              </div>
              <h2 className="font-[var(--font-heading)] text-[28px] font-extrabold tracking-[-0.8px] text-cu-ink sm:text-[38px]">
                Freshness You Can Trust. Every Single Day.
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {features.map(({ step, Icon, title, description }) => (
                <div
                  key={step}
                  className="rounded-[18px] border border-cu-border bg-white p-6 shadow-[0_6px_18px_rgba(5,51,32,0.04)] transition-all hover:-translate-y-0.5 hover:border-cu-lime"
                >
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
              ))}
            </div>
          </div>
        </section>

        {/* 3. PRODUCT CATEGORIES */}
        <section id="categories" className="bg-white py-16">
          <div className="mx-auto max-w-[1240px] px-5">
            <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <div className="mb-2 inline-flex items-center gap-2.5 text-xs font-extrabold uppercase tracking-[1.8px] text-cu-forest-mid before:h-[2px] before:w-7 before:bg-cu-lime before:content-['']">
                  FRESH RANGE
                </div>
                <h2 className="font-[var(--font-heading)] text-[28px] font-extrabold leading-tight tracking-[-0.8px] text-cu-ink sm:text-[38px]">
                  Curated Cuts for Every Kitchen.
                </h2>
              </div>

              <Link
                href="/products"
                className="inline-flex items-center gap-2 self-start rounded-full border border-cu-border bg-cu-surface px-5 py-2.5 text-sm font-bold text-cu-ink transition-colors hover:border-cu-lime hover:bg-cu-lime-soft"
              >
                View All Products
                <ArrowRight size={15} />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {categories.map((cat) => (
                <article
                  key={cat.name}
                  className="group overflow-hidden rounded-[18px] border border-cu-border bg-cu-surface transition-all hover:-translate-y-1 hover:border-cu-lime hover:bg-white hover:shadow-lg"
                >
                  <div className="h-48 overflow-hidden">
                    <img
                      src={cat.image}
                      alt={cat.name}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5">
                    <span className="block text-[11px] font-bold uppercase tracking-wider text-cu-forest-mid">
                      {cat.subtitle}
                    </span>
                    <h3 className="mb-2 mt-1 font-[var(--font-heading)] text-xl font-extrabold text-cu-ink">
                      {cat.name}
                    </h3>
                    <p className="text-sm leading-relaxed text-cu-muted">
                      {cat.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 4. CTA BANNER */}
        <section className="bg-white pb-16">
          <div className="mx-auto max-w-[1240px] px-5">
            <div className="flex flex-col items-start justify-between gap-6 rounded-[24px] bg-cu-forest-dark p-8 text-white shadow-[0_20px_48px_rgba(5,51,32,0.16)] md:flex-row md:items-center lg:p-12">
              <div>
                <div className="mb-2 inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[2px] text-cu-lime">
                  <Heart size={13} />
                  CLAN FRESH™ BY CLAN URBAN
                </div>
                <h2 className="font-[var(--font-heading)] text-[26px] font-extrabold leading-tight sm:text-[34px]">
                  Interested in Clan Fresh™ or Supplier Partnerships?
                </h2>
                <p className="mt-2 max-w-[540px] text-sm leading-relaxed text-white/80">
                  Connect with our team for product enquiries, wholesale
                  sourcing, or retail partnerships.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="/partner"
                  className="inline-flex items-center gap-2 rounded-full bg-cu-lime px-6 py-3.5 text-sm font-extrabold text-cu-ink transition-all hover:-translate-y-0.5 hover:bg-cu-lime-hover"
                >
                  Partner With Us
                  <ArrowRight size={16} />
                </Link>
                <Link
                  href="/businesses/tanggy"
                  className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/5 px-6 py-3.5 text-sm font-bold text-white transition-all hover:border-cu-lime hover:bg-cu-forest"
                >
                  Explore Tanggy™
                  <ShoppingBasket size={16} />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
