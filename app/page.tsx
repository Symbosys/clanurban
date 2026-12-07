import Link from "next/link";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import {
  ArrowRight,
  ChevronDown,
  CheckCircle2,
  Smartphone,
  Store,
  Bike,
  BarChart3,
  Cloud,
  ShieldCheck,
  Rocket,
  Gem,
  Heart,
  Users,
  Zap,
  Handshake,
  Award,
  Snowflake,
  Eye,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

const clanFreshFeatures = [
  "Chicken, Fish, Mutton",
  "Hygienic & Fresh Cuts",
  "30-Minute Delivery*",
  "100% FSSAI Compliant",
];

const tanggyFeatures = [
  "Biryani (All Types)",
  "Mutton Rice",
  "Chicken Rice",
  "Fish Rice",
  "Egg Rice",
  "South Indian Dishes",
];

const productCategories = [
  {
    name: "Fresh Chicken",
    description:
      "Explore fresh chicken and hygienic, kitchen-ready cuts for everyday meals.",
    image: "/images/clan-urban-fresh-chicken.jpg",
    href: "/products",
  },
  {
    name: "Fresh Mutton",
    description:
      "Discover tender mutton cuts curated for traditional and special recipes.",
    image: "/images/clan-urban-fresh-mutton.jpg",
    href: "/products",
  },
  {
    name: "Fresh Fish",
    description:
      "Explore fresh fish and seafood varieties for a range of delicious dishes.",
    image: "/images/clan-urban-fresh-fish.jpg",
    href: "/products",
  },
];

const commitmentItems = [
  {
    title: "Quality Focus",
    description:
      "A commitment to making consistent product quality a core pillar of the Clan Urban brand.",
    Icon: Award,
  },
  {
    title: "Freshness Awareness",
    description:
      "Recognising the importance of temperature-controlled storage and hygienic handling.",
    Icon: Snowflake,
  },
  {
    title: "Customer First",
    description:
      "Clear communication and a responsive, customer-focused approach in every interaction.",
    Icon: Users,
  },
  {
    title: "Transparency",
    description:
      "Helping customers clearly understand our products, sourcing, and brand standards.",
    Icon: Eye,
  },
];

const approachSteps = [
  {
    step: "01",
    title: "Product Awareness",
    description:
      "Clear, accessible information about product categories, cuts, and preparation.",
  },
  {
    step: "02",
    title: "Quality Considerations",
    description:
      "Dedicated attention to quality standards, cold-chain care, and appropriate handling.",
  },
  {
    step: "03",
    title: "Customer Communication",
    description:
      "Making it effortless for customers to connect with us and receive reliable support.",
  },
];

const techItems = [
  { label: "Customer Apps", Icon: Smartphone },
  { label: "Vendor Portal", Icon: Store },
  { label: "Delivery Management", Icon: Bike },
  { label: "Admin Dashboard", Icon: BarChart3 },
  { label: "Scalable Cloud Platform", Icon: Cloud },
  { label: "Secure & Reliable Transactions", Icon: ShieldCheck },
];

const vmvItems = [
  {
    title: "Our Vision",
    text: "To become India's most trusted food-tech company.",
    Icon: Rocket,
  },
  {
    title: "Our Mission",
    text: "To deliver fresh, safe and delicious food with technology.",
    Icon: Gem,
  },
  {
    title: "Our Values",
    text: "Quality | Innovation | Customer First",
    Icon: Heart,
  },
];

const trustPillars = [
  { title: "Our Promise", sub: "Freshness & Quality", Icon: Users },
  { title: "Fast Delivery", sub: "In 30 Minutes", Icon: Zap },
  { title: "Food Safety", sub: "100% Compliant", Icon: ShieldCheck },
  { title: "Growing Together", sub: "With Our Partners", Icon: Handshake },
];

export default function Home() {
  return (
    <>
      <Navbar />

      <main className="bg-white text-cu-ink">
        {/* 1. HERO SECTION */}
        <section
          id="home"
          className="relative overflow-hidden border-b border-neutral-200/80 bg-[#fcfdfc]"
        >
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(#dfe3e0_1px,transparent_1px)] [background-size:26px_26px] opacity-55"
            aria-hidden="true"
          />

          <div className="relative mx-auto grid max-w-[1240px] grid-cols-1 items-center gap-10 px-5 py-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12 lg:py-14">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[1.8px] text-[#4e5a56] shadow-xs">
                <span className="inline-flex items-end gap-[2px]" aria-hidden="true">
                  <span className="h-2 w-[2.5px] rounded-full bg-[#b8f34b]" />
                  <span className="h-3 w-[2.5px] rounded-full bg-[#b8f34b]" />
                  <span className="h-4 w-[2.5px] rounded-full bg-[#b8f34b]" />
                </span>
                Clan Urban (OPC) Private Limited
              </div>

              <h1 className="mb-5 font-[var(--font-heading)] text-[38px] font-extrabold leading-[1.06] tracking-[-1.5px] text-[#13231e] sm:text-[48px] lg:text-[56px]">
                Reimagining the Way{" "}
                <span className="relative z-10 inline-block">
                  India
                  <span
                    className="absolute bottom-1 left-0 -z-10 h-3 w-full rounded-xs bg-[#b8f34b]/75"
                    aria-hidden="true"
                  />
                </span>{" "}
                Buys Food.
              </h1>

              <p className="mb-7 max-w-[520px] text-[16px] leading-[1.7] text-[#4e5a56]">
                Clan Urban Private Limited is a technology-driven food commerce
                company building consumer brands, digital platforms and
                connected food ecosystems.
              </p>

              <div className="flex flex-wrap gap-3.5">
                <a
                  href="#businesses"
                  className="inline-flex items-center gap-2 rounded-full bg-[#b8f34b] px-7 py-3.5 text-sm font-extrabold text-[#13231e] shadow-[0_8px_20px_-6px_rgba(184,243,75,0.7)] transition-all hover:-translate-y-0.5 hover:bg-[#a9e63a]"
                >
                  Explore Our Brands
                  <ArrowRight size={16} />
                </a>

                <a
                  href="#about"
                  className="inline-flex items-center gap-2 rounded-full border border-[#13231e]/20 bg-white px-6 py-3.5 text-sm font-semibold text-[#13231e] transition-all hover:border-[#13231e] hover:bg-neutral-50"
                >
                  Know More About Us
                  <ChevronDown size={16} />
                </a>
              </div>
            </div>

            <div className="relative pb-4 sm:pb-6">
              <div className="overflow-hidden rounded-3xl border border-neutral-200 bg-neutral-100 shadow-[0_24px_55px_-16px_rgba(19,35,30,0.16)]">
                <img
                  src="/images/home/hero-food-skyline.jpg"
                  alt="Fresh chicken, mutton, and seafood with modern Indian city skyline"
                  className="h-[300px] w-full object-cover object-center sm:h-[360px] lg:h-[400px]"
                />
              </div>

              <div className="mt-3 flex items-center gap-3 rounded-2xl bg-[#13231e] px-4 py-2.5 text-white shadow-xl sm:absolute sm:bottom-1 sm:left-4 sm:mt-0">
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
            </div>
          </div>
        </section>

        {/* 2. OUR BUSINESSES */}
        <section id="businesses" className="bg-white py-14">
          <div className="mx-auto max-w-[1240px] px-5">
            <div className="mb-8 text-center">
              <div className="mb-2.5 flex items-center justify-center gap-3.5 text-xs font-extrabold uppercase tracking-[2px] text-cu-forest-mid before:h-[1.5px] before:w-16 before:bg-cu-lime-border before:content-[''] after:h-[1.5px] after:w-16 after:bg-cu-lime-border after:content-['']">
                OUR BUSINESSES
              </div>
              <h2 className="font-[var(--font-heading)] text-[28px] font-extrabold leading-tight tracking-[-0.8px] text-cu-ink sm:text-[36px]">
                One Company. Multiple Food Experiences.
              </h2>
              <p className="mt-2 text-[15px] leading-relaxed text-cu-muted">
                Different consumer needs, connected through technology and a
                unified vision.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              {/* CLAN FRESH CARD */}
              <article className="grid min-h-[280px] grid-cols-1 overflow-hidden rounded-[18px] border border-cu-border bg-gradient-to-br from-[#f3fbeb] via-cu-lime-soft to-white shadow-[0_10px_30px_rgba(5,51,32,0.06)] sm:grid-cols-[1.05fr_0.95fr]">
                <div className="relative flex min-h-[200px] flex-col justify-between p-5">
                  <div className="relative z-[2] self-end rounded-[14px] bg-white/90 px-4 py-3 text-center shadow-md backdrop-blur-sm">
                    <strong className="block font-[var(--font-heading)] text-[28px] font-black leading-none tracking-[-0.6px] text-cu-forest">
                      Clan Fresh™
                    </strong>
                    <span className="mt-1 block text-[11px] font-bold text-cu-muted">
                      Freshness &amp; Hygiene
                    </span>
                  </div>
                  <img
                    src="/images/home/clan-fresh-chicken.jpg"
                    alt="Clan Fresh hygienic raw chicken cuts"
                    className="absolute bottom-0 left-0 z-[1] h-[74%] w-[62%] rounded-tr-[28px] object-cover"
                  />
                </div>

                <div className="flex flex-col justify-between bg-white/85 p-6">
                  <div>
                    <h3 className="mb-3.5 font-[var(--font-heading)] text-[19px] font-extrabold leading-snug text-cu-ink">
                      Fresh Meat &amp; Seafood at Your Doorstep
                    </h3>
                    <ul className="mb-5 flex flex-col gap-2">
                      {clanFreshFeatures.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2 text-[13.5px] font-semibold text-cu-ink"
                        >
                          <CheckCircle2
                            size={16}
                            className="shrink-0 text-cu-forest"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <Link
                      href="/businesses/clan-fresh"
                      className="inline-flex items-center gap-2 rounded-full bg-cu-forest px-5 py-2.5 text-[13px] font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-cu-forest-dark"
                    >
                      Explore Clan Fresh
                      <ArrowRight size={15} />
                    </Link>
                  </div>
                </div>
              </article>

              {/* TANGGY CARD */}
              <article className="grid min-h-[280px] grid-cols-1 overflow-hidden rounded-[18px] border border-cu-border bg-gradient-to-br from-[#fff8eb] via-cu-tanggy-gold to-white shadow-[0_10px_30px_rgba(5,51,32,0.06)] sm:grid-cols-[1.05fr_0.95fr]">
                <div className="relative flex min-h-[200px] flex-col justify-between p-5">
                  <div className="relative z-[2] self-end rounded-[14px] bg-white/90 px-4 py-3 text-center shadow-md backdrop-blur-sm">
                    <strong className="block font-[var(--font-heading)] text-[28px] font-black leading-none tracking-[-0.6px] text-cu-tanggy-purple">
                      Tanggy™
                    </strong>
                    <span className="mt-1 block text-[11px] font-bold text-cu-muted">
                      Authentic Meals from Local Kitchens
                    </span>
                  </div>
                  <img
                    src="/images/home/tanggy-biryani.jpg"
                    alt="Tanggy authentic biryani and local kitchen meals"
                    className="absolute bottom-0 left-0 z-[1] h-[74%] w-[62%] rounded-tr-[28px] object-cover"
                  />
                </div>

                <div className="flex flex-col justify-between bg-white/85 p-6">
                  <div>
                    <ul className="mb-5 flex flex-col gap-2">
                      {tanggyFeatures.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2 text-[13.5px] font-semibold text-cu-ink"
                        >
                          <CheckCircle2
                            size={16}
                            className="shrink-0 text-cu-tanggy-purple"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <Link
                      href="/businesses/tanggy"
                      className="inline-flex items-center gap-2 rounded-full bg-cu-tanggy-purple px-5 py-2.5 text-[13px] font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-cu-tanggy-purple-hover"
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

        {/* 3. OUR PRODUCT CATEGORIES */}
        <section
          id="categories"
          className="border-y border-cu-border bg-cu-surface py-14"
        >
          <div className="mx-auto max-w-[1240px] px-5">
            <div className="mb-9 text-center">
              <div className="mb-2.5 flex items-center justify-center gap-3.5 text-xs font-extrabold uppercase tracking-[2px] text-cu-forest-mid before:h-[1.5px] before:w-16 before:bg-cu-lime-border before:content-[''] after:h-[1.5px] after:w-16 after:bg-cu-lime-border after:content-['']">
                OUR PRODUCT CATEGORIES
              </div>
              <h2 className="font-[var(--font-heading)] text-[28px] font-extrabold leading-tight tracking-[-0.8px] text-cu-ink sm:text-[36px]">
                Explore our food range.
              </h2>
              <p className="mt-2 text-[15px] leading-relaxed text-cu-muted">
                Discover the categories that define the Clan Urban product
                range.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {productCategories.map((cat) => (
                <article
                  key={cat.name}
                  className="group flex flex-col overflow-hidden rounded-[18px] border border-cu-border bg-white shadow-[0_8px_24px_rgba(5,51,32,0.05)] transition-all hover:-translate-y-1 hover:border-cu-lime"
                >
                  <div className="h-52 overflow-hidden">
                    <img
                      src={cat.image}
                      alt={cat.name}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <h3 className="mb-2 font-[var(--font-heading)] text-xl font-extrabold text-cu-ink">
                        {cat.name}
                      </h3>
                      <p className="mb-5 text-sm leading-relaxed text-cu-muted">
                        {cat.description}
                      </p>
                    </div>
                    <div>
                      <Link
                        href={cat.href}
                        className="inline-flex items-center gap-2 rounded-full bg-cu-lime-soft px-4 py-2 text-[13px] font-bold text-cu-forest transition-colors hover:bg-cu-lime hover:text-cu-ink"
                      >
                        Learn More
                        <ArrowRight size={14} />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <p className="mt-6 text-center text-xs text-cu-muted">
              Product categories shown for brand information. Regional
              availability and cut selections may vary.
            </p>
          </div>
        </section>

        {/* 4. ABOUT CLAN URBAN + VISION/MISSION/VALUES */}
        <section id="about" className="bg-white py-14">
          <div className="mx-auto max-w-[1240px] px-5">
            <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-[1.05fr_1.15fr_0.95fr]">
              <div className="relative min-h-[280px] overflow-hidden rounded-[18px] shadow-[0_12px_30px_rgba(5,51,32,0.08)]">
                <img
                  src="/images/home/clan-urban-hq.jpg"
                  alt="Clan Urban Private Limited corporate building"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-x-4 bottom-4 rounded-xl bg-cu-forest-dark/90 p-4 text-white backdrop-blur-sm">
                  <span className="block text-[11px] font-extrabold uppercase tracking-[1.5px] text-cu-lime">
                    From our brand to your kitchen
                  </span>
                  <p className="mt-1 text-xs leading-relaxed text-white/85">
                    A fresh perspective on meat and non-vegetarian food.
                  </p>
                </div>
              </div>

              <div className="flex flex-col items-start justify-center rounded-[18px] border border-cu-border bg-cu-surface p-7">
                <div className="mb-2 inline-flex items-center gap-2.5 text-xs font-extrabold uppercase tracking-[1.8px] text-cu-forest-mid before:h-[2px] before:w-7 before:bg-cu-lime before:content-['']">
                  ABOUT CLAN URBAN
                </div>
                <h2 className="mb-3 font-[var(--font-heading)] text-[28px] font-extrabold leading-tight text-cu-ink">
                  Fresh food starts with the right approach.
                </h2>
                <p className="mb-3 text-[14.5px] leading-[1.65] text-cu-muted">
                  Clan Urban Private Limited is focused on the fresh meat and
                  non-vegetarian food category, including chicken, mutton, fish
                  and seafood.
                </p>
                <p className="mb-5 text-[14.5px] leading-[1.65] text-cu-muted">
                  We aim to build a trusted food brand that makes it easier for
                  customers to learn about and choose the products they bring
                  into their kitchens.
                </p>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 rounded-full bg-cu-forest px-5 py-2.5 text-[13px] font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-cu-forest-dark"
                >
                  Discover Our Story
                  <ArrowRight size={15} />
                </Link>
              </div>

              <div className="flex flex-col gap-3">
                {vmvItems.map(({ title, text, Icon }) => (
                  <div
                    key={title}
                    className="flex flex-1 items-center gap-3.5 rounded-[14px] border border-cu-border bg-white px-4 py-4 shadow-[0_4px_14px_rgba(5,51,32,0.04)]"
                  >
                    <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-cu-lime-soft text-cu-forest">
                      <Icon size={20} />
                    </div>
                    <div>
                      <h3 className="mb-0.5 font-[var(--font-heading)] text-[15px] font-extrabold text-cu-ink">
                        {title}
                      </h3>
                      <p className="text-[12.5px] leading-snug text-cu-muted">
                        {text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 5. OUR COMMITMENT */}
        <section
          id="commitment"
          className="border-y border-cu-border bg-cu-surface py-14"
        >
          <div className="mx-auto max-w-[1240px] px-5">
            <div className="mb-9 text-center">
              <div className="mb-2.5 flex items-center justify-center gap-3.5 text-xs font-extrabold uppercase tracking-[2px] text-cu-forest-mid before:h-[1.5px] before:w-16 before:bg-cu-lime-border before:content-[''] after:h-[1.5px] after:w-16 after:bg-cu-lime-border after:content-['']">
                OUR COMMITMENT
              </div>
              <h2 className="font-[var(--font-heading)] text-[28px] font-extrabold leading-tight tracking-[-0.8px] text-cu-ink sm:text-[36px]">
                What matters to us.
              </h2>
              <p className="mt-2 text-[15px] leading-relaxed text-cu-muted">
                The principles we want customers to associate with the Clan
                Urban brand.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {commitmentItems.map(({ title, description, Icon }) => (
                <div
                  key={title}
                  className="rounded-[18px] border border-cu-border bg-white p-6 shadow-[0_6px_18px_rgba(5,51,32,0.04)] transition-all hover:-translate-y-0.5 hover:border-cu-lime"
                >
                  <div className="mb-4 grid h-12 w-12 place-items-center rounded-xl bg-cu-lime-soft text-cu-forest">
                    <Icon size={22} />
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

        {/* 6. OUR APPROACH */}
        <section id="approach" className="bg-white py-14">
          <div className="mx-auto max-w-[1240px] px-5">
            <div className="mb-9 max-w-[680px]">
              <div className="mb-2 inline-flex items-center gap-2.5 text-xs font-extrabold uppercase tracking-[1.8px] text-cu-forest-mid before:h-[2px] before:w-7 before:bg-cu-lime before:content-['']">
                OUR APPROACH
              </div>
              <h2 className="font-[var(--font-heading)] text-[28px] font-extrabold leading-tight tracking-[-0.8px] text-cu-ink sm:text-[36px]">
                Building trust through the details.
              </h2>
              <p className="mt-2 text-[15px] leading-relaxed text-cu-muted">
                From product information to customer communication, we believe
                the details matter when it comes to fresh meat and
                non-vegetarian food.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {approachSteps.map((item) => (
                <div
                  key={item.step}
                  className="rounded-[18px] border border-cu-border bg-cu-surface p-7 transition-all hover:border-cu-lime"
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
          </div>
        </section>

        {/* 7. OUR TECHNOLOGY */}
        <section
          id="technology"
          className="border-y border-cu-border bg-cu-surface py-14"
        >
          <div className="mx-auto max-w-[1240px] px-5">
            <div className="grid grid-cols-1 items-center gap-9 lg:grid-cols-[1.2fr_0.8fr]">
              <div>
                <div className="mb-2 inline-flex items-center gap-2.5 text-xs font-extrabold uppercase tracking-[1.8px] text-cu-forest-mid before:h-[2px] before:w-7 before:bg-cu-lime before:content-['']">
                  OUR TECHNOLOGY
                </div>
                <h2 className="font-[var(--font-heading)] text-[28px] font-extrabold leading-tight tracking-[-0.8px] text-cu-ink sm:text-[36px]">
                  Technology at the Core of Everything.
                </h2>
                <p className="mt-2 text-[15px] leading-relaxed text-cu-muted">
                  Smart platforms for seamless ordering, efficient operations
                  and better food experiences.
                </p>

                <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-6">
                  {techItems.map(({ label, Icon }) => (
                    <div
                      key={label}
                      className="flex flex-col items-center gap-2.5 rounded-[14px] border border-cu-border bg-white px-2.5 py-4 text-center transition-all hover:-translate-y-0.5 hover:border-cu-lime"
                    >
                      <div className="grid h-11 w-11 place-items-center rounded-xl bg-cu-lime-soft text-cu-forest">
                        <Icon size={22} />
                      </div>
                      <span className="text-xs font-bold leading-snug text-cu-ink">
                        {label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <img
                  src="/images/home/tech-devices.jpg"
                  alt="Clan Fresh web storefront and Tanggy mobile app"
                  className="w-full rounded-[18px] shadow-[0_18px_40px_rgba(5,51,32,0.1)]"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 8. TRUST STRIP + PARTNER / CAREERS / CONTACT US */}
        <section id="partner" className="bg-white py-14">
          <div className="mx-auto max-w-[1240px] px-5">
            {/* Trust Banner */}
            <div className="mb-8 grid grid-cols-1 overflow-hidden rounded-[18px] bg-cu-forest-dark text-white shadow-[0_14px_32px_rgba(5,51,32,0.14)] lg:grid-cols-[1fr_auto]">
              <div className="grid grid-cols-2 gap-4 px-6 py-5 sm:grid-cols-4">
                {trustPillars.map(({ title, sub, Icon }) => (
                  <div
                    key={title}
                    className="flex flex-col items-center gap-1.5 border-b border-white/15 pb-3 text-center last:border-b-0 sm:border-b-0 sm:border-r sm:pb-0 sm:pr-3 sm:last:border-r-0"
                  >
                    <Icon size={22} className="text-cu-lime" />
                    <strong className="text-sm font-extrabold">{title}</strong>
                    <span className="text-xs text-white/80">{sub}</span>
                  </div>
                ))}
              </div>

              <Link
                href="/contact"
                className="flex items-center justify-between gap-4 bg-cu-lime px-7 py-5 text-cu-ink transition-colors hover:bg-cu-lime-hover lg:[clip-path:polygon(24px_0,100%_0,100%_100%,0_100%)] lg:pl-11"
              >
                <strong className="max-w-[210px] font-[var(--font-heading)] text-[17px] font-extrabold leading-snug">
                  Let&apos;s Build a Healthier &amp; Tastier India Together
                </strong>
                <span className="grid h-8.5 w-8.5 shrink-0 place-items-center rounded-full bg-cu-ink text-white">
                  <ArrowRight size={16} />
                </span>
              </Link>
            </div>

            {/* Partner With Us & Careers */}
            <div className="mb-8 grid grid-cols-1 gap-5 lg:grid-cols-2">
              <article className="grid min-h-[195px] grid-cols-1 overflow-hidden rounded-[18px] border border-cu-border bg-cu-surface shadow-[0_6px_20px_rgba(5,51,32,0.04)] sm:grid-cols-[1.1fr_0.9fr]">
                <div className="flex flex-col items-start justify-between p-6">
                  <div>
                    <h3 className="mb-2 font-[var(--font-heading)] text-[21px] font-extrabold text-cu-ink">
                      Partner With Us
                    </h3>
                    <p className="mb-4 text-[13.5px] leading-relaxed text-cu-muted">
                      We welcome partnerships with vendors, delivery partners
                      and business associates to grow together.
                    </p>
                  </div>
                  <Link
                    href="/partner"
                    className="inline-flex items-center gap-2 rounded-full bg-cu-lime px-5 py-2.5 text-[13px] font-extrabold text-cu-ink transition-all hover:-translate-y-0.5 hover:bg-cu-lime-hover"
                  >
                    Partner Now
                    <ArrowRight size={15} />
                  </Link>
                </div>
                <div className="min-h-[160px]">
                  <img
                    src="/images/home/partner-handshake.jpg"
                    alt="Business partnership handshake"
                    className="h-full w-full object-cover"
                  />
                </div>
              </article>

              <article className="grid min-h-[195px] grid-cols-1 overflow-hidden rounded-[18px] border border-cu-border bg-cu-surface shadow-[0_6px_20px_rgba(5,51,32,0.04)] sm:grid-cols-[1.1fr_0.9fr]">
                <div className="flex flex-col items-start justify-between p-6">
                  <div>
                    <h3 className="mb-2 font-[var(--font-heading)] text-[21px] font-extrabold text-cu-ink">
                      Careers
                    </h3>
                    <p className="mb-4 text-[13.5px] leading-relaxed text-cu-muted">
                      Be a part of our journey to revolutionize food commerce.
                    </p>
                  </div>
                  <Link
                    href="/careers"
                    className="inline-flex items-center gap-2 rounded-full bg-cu-lime px-5 py-2.5 text-[13px] font-extrabold text-cu-ink transition-all hover:-translate-y-0.5 hover:bg-cu-lime-hover"
                  >
                    Explore Careers
                    <ArrowRight size={15} />
                  </Link>
                </div>
                <div className="min-h-[160px]">
                  <img
                    src="/images/home/careers-team.jpg"
                    alt="Clan Urban team"
                    className="h-full w-full object-cover"
                  />
                </div>
              </article>
            </div>

            {/* 9. DEDICATED CONTACT US SECTION */}
            <div
              id="contact-us"
              className="grid grid-cols-1 items-center gap-8 rounded-[20px] border border-cu-border bg-cu-surface p-8 lg:grid-cols-[1.2fr_0.8fr] lg:p-10"
            >
              <div>
                <div className="mb-2 inline-flex items-center gap-2.5 text-xs font-extrabold uppercase tracking-[1.8px] text-cu-forest-mid before:h-[2px] before:w-7 before:bg-cu-lime before:content-['']">
                  CONTACT US
                </div>
                <h2 className="mb-3 font-[var(--font-heading)] text-[28px] font-extrabold leading-tight text-cu-ink sm:text-[34px]">
                  We are here to help. Get in touch with us.
                </h2>
                <p className="mb-6 max-w-[540px] text-[15px] leading-relaxed text-cu-muted">
                  Have questions about our products, brand partnerships, or
                  services? Connect with the Clan Urban team and we will respond
                  promptly.
                </p>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-cu-lime px-6 py-3 text-sm font-extrabold text-cu-ink transition-all hover:-translate-y-0.5 hover:bg-cu-lime-hover"
                >
                  Contact Us
                  <ArrowRight size={16} />
                </Link>
              </div>

              <div className="grid grid-cols-1 gap-3.5">
                <a
                  href="mailto:info@clanurban.com"
                  className="flex items-center gap-3.5 rounded-xl border border-cu-border bg-white p-4 transition-colors hover:border-cu-lime"
                >
                  <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-cu-lime-soft text-cu-forest">
                    <Mail size={18} />
                  </div>
                  <div>
                    <span className="block text-[11px] font-bold uppercase tracking-wider text-cu-muted">
                      Email Us
                    </span>
                    <strong className="text-sm font-bold text-cu-ink">
                      info@clanurban.com
                    </strong>
                  </div>
                </a>

                <a
                  href="tel:+910000000000"
                  className="flex items-center gap-3.5 rounded-xl border border-cu-border bg-white p-4 transition-colors hover:border-cu-lime"
                >
                  <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-cu-lime-soft text-cu-forest">
                    <Phone size={18} />
                  </div>
                  <div>
                    <span className="block text-[11px] font-bold uppercase tracking-wider text-cu-muted">
                      Call Us
                    </span>
                    <strong className="text-sm font-bold text-cu-ink">
                      +91 XXXXX XXXXX
                    </strong>
                  </div>
                </a>

                <div className="flex items-center gap-3.5 rounded-xl border border-cu-border bg-white p-4">
                  <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-cu-lime-soft text-cu-forest">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <span className="block text-[11px] font-bold uppercase tracking-wider text-cu-muted">
                      Location
                    </span>
                    <strong className="text-sm font-bold text-cu-ink">
                      India
                    </strong>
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
