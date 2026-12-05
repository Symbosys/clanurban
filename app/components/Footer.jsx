"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Heart } from "lucide-react";

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Our Businesses", href: "/businesses" },
  { name: "Technology", href: "/technology" },
];

const moreLinks = [
  { name: "Our Vision", href: "/vision" },
  { name: "Partner With Us", href: "/partner" },
  { name: "Careers", href: "/careers" },
  { name: "Contact Us", href: "/contact" },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="bg-cu-forest-dark pb-6 pt-14 text-white">
      <div className="mx-auto max-w-[1240px] px-5">
        <div className="grid grid-cols-1 gap-8 border-b border-white/15 pb-10 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_0.8fr_0.9fr_1.3fr]">
          {/* BRAND LOCKUP */}
          <div>
            <Link href="/" className="mb-3.5 flex items-center gap-3">
              <svg
                width="36"
                height="36"
                viewBox="0 0 36 36"
                fill="none"
                aria-hidden="true"
              >
                <rect
                  x="3"
                  y="18"
                  width="7"
                  height="14"
                  rx="3.5"
                  transform="rotate(-8 3 18)"
                  fill="var(--cu-lime)"
                />
                <rect
                  x="13"
                  y="11"
                  width="7"
                  height="21"
                  rx="3.5"
                  transform="rotate(-8 13 11)"
                  fill="var(--cu-lime)"
                />
                <rect
                  x="23"
                  y="4"
                  width="7"
                  height="28"
                  rx="3.5"
                  transform="rotate(-8 23 4)"
                  fill="var(--cu-lime)"
                />
              </svg>
              <div>
                <strong className="block font-[var(--font-heading)] text-xl font-extrabold leading-tight tracking-tight">
                  CLAN URBAN
                </strong>
                <small className="block text-[10px] tracking-[2px] text-white/75">
                  PRIVATE LIMITED
                </small>
              </div>
            </Link>
            <p className="text-[13.5px] text-white/75">
              Innovating Food. Enriching Lives.
            </p>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h4 className="mb-3.5 font-[var(--font-heading)] text-[15px] font-bold text-white">
              Quick Links
            </h4>
            <div className="flex flex-col gap-2.5 text-[13.5px] text-white/80">
              {quickLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="transition-colors hover:text-cu-lime"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* MORE LINKS */}
          <div>
            <h4 className="mb-3.5 font-[var(--font-heading)] text-[15px] font-bold text-white">
              More Links
            </h4>
            <div className="flex flex-col gap-2.5 text-[13.5px] text-white/80">
              {moreLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="transition-colors hover:text-cu-lime"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* FOLLOW US */}
          <div>
            <h4 className="mb-3.5 font-[var(--font-heading)] text-[15px] font-bold text-white">
              Follow Us
            </h4>
            <div className="flex flex-wrap gap-2">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="grid h-8.5 w-8.5 place-items-center rounded-lg bg-white/15 text-white transition-colors hover:bg-cu-lime hover:text-cu-ink"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
                </svg>
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                className="grid h-8.5 w-8.5 place-items-center rounded-lg bg-white/15 text-white transition-colors hover:bg-cu-lime hover:text-cu-ink"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M21.58 7.19C21.35 6.33 20.67 5.65 19.81 5.42C18.25 5 12 5 12 5C12 5 5.75 5 4.19 5.42C3.33 5.65 2.65 6.33 2.42 7.19C2 8.75 2 12 2 12C2 12 2 15.25 2.42 16.81C2.65 17.67 3.33 18.35 4.19 18.58C5.75 19 12 19 12 19C12 19 18.25 19 19.81 18.58C20.67 18.35 21.35 17.67 21.58 16.81C22 15.25 22 12 22 12C22 12 22 8.75 21.58 7.19ZM10 15V9L15.2 12L10 15Z" />
                </svg>
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="grid h-8.5 w-8.5 place-items-center rounded-lg bg-white/15 text-white transition-colors hover:bg-cu-lime hover:text-cu-ink"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M13.5 21V12.8H16.25L16.66 9.6H13.5V7.56C13.5 6.64 13.76 6 15.08 6H16.75V3.14C16.46 3.1 15.46 3 14.3 3C11.88 3 10.22 4.48 10.22 7.19V9.6H7.5V12.8H10.22V21H13.5Z" />
                </svg>
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="grid h-8.5 w-8.5 place-items-center rounded-lg bg-white/15 text-white transition-colors hover:bg-cu-lime hover:text-cu-ink"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noreferrer"
                aria-label="X"
                className="grid h-8.5 w-8.5 place-items-center rounded-lg bg-white/15 text-white transition-colors hover:bg-cu-lime hover:text-cu-ink"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M18.244 2.25H21.552L14.325 10.51L22.827 21.75H16.17L10.956 14.933L4.99 21.75H1.68L9.41 12.915L1.254 2.25H8.08L12.793 8.481L18.244 2.25ZM17.083 19.77H18.916L7.084 4.126H5.117L17.083 19.77Z" />
                </svg>
              </a>
            </div>
          </div>

          {/* NEWSLETTER */}
          <div>
            <h4 className="mb-3.5 font-[var(--font-heading)] text-[15px] font-bold text-white">
              Subscribe to Our Newsletter
            </h4>
            <form
              className="flex overflow-hidden rounded-lg bg-white"
              onSubmit={handleSubscribe}
            >
              <input
                type="email"
                placeholder="Your Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                aria-label="Email address"
                className="min-w-0 flex-1 bg-transparent px-3.5 py-3 text-[13.5px] text-cu-ink outline-none placeholder:text-cu-muted"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="grid place-items-center bg-cu-lime px-4 text-cu-ink transition-colors hover:bg-cu-lime-hover"
              >
                <ArrowRight size={17} />
              </button>
            </form>
            {subscribed && (
              <p className="mt-2 text-xs font-semibold text-cu-lime">
                Thank you for subscribing to Clan Urban updates!
              </p>
            )}
          </div>
        </div>

        {/* BOTTOM BAR */}
        <div className="flex flex-wrap items-center justify-between gap-3.5 pt-5 text-[12.5px] text-white/75">
          <p>© 2026 Clan Urban Private Limited. All Rights Reserved.</p>

          <div className="flex flex-wrap gap-4">
            <Link href="/about" className="hover:text-cu-lime">
              Privacy Policy
            </Link>
            <Link href="/about" className="hover:text-cu-lime">
              Terms &amp; Conditions
            </Link>
            <Link href="/contact" className="hover:text-cu-lime">
              Refund Policy
            </Link>
          </div>

          <p className="inline-flex items-center gap-1.5">
            Made with{" "}
            <Heart
              size={13}
              className="fill-cu-lime text-cu-lime"
              aria-hidden="true"
            />{" "}
            in India
          </p>
        </div>
      </div>
    </footer>
  );
}
