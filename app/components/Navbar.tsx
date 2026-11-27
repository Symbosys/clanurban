
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Menu,
  X,
  ArrowUpRight,
  Drumstick,
} from "lucide-react";

const links = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Our Products", href: "/products" },
  { name: "Quality & Hygiene", href: "/quality" },
  { name: "Our Process", href: "/our-process" },
  { name: "Careers", href: "/careers" },
  { name: "Contact Us", href: "/contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="cu-navbar">
      <div className="cu-nav-container">

        {/* BRAND LOGO */}
        <Link href="/" className="cu-brand" onClick={closeMenu}>
          <div className="cu-brand-icon">
            <Drumstick size={30} strokeWidth={2.3} />
          </div>

          <div className="cu-brand-name">
            <h2>CLAN URBAN</h2>
            <span>PRIVATE LIMITED</span>
          </div>
        </Link>

        {/* NAVIGATION */}
        <nav className={`cu-nav-links ${menuOpen ? "open" : ""}`}>
          {links.map((link) => (
            <div className="cu-nav-item" key={link.name}>
              <Link
                href={link.href}
                className="cu-nav-link"
                onClick={closeMenu}
              >
                {link.name}
              </Link>
            </div>
          ))}

          <Link
            href="/contact"
            className="cu-mobile-cta"
            onClick={closeMenu}
          >
            Get in Touch
            <ArrowUpRight size={15} />
          </Link>
        </nav>

        {/* DESKTOP CTA */}
        <Link href="/contact" className="cu-nav-cta">
          Get in Touch
          <ArrowUpRight size={15} />
        </Link>

        {/* MOBILE MENU */}
        <button
          type="button"
          className="cu-menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>

      </div>
    </header>
  );
}
