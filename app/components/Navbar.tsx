
"use client";

import { useState } from "react";
import {
  Menu,
  X,
  ChevronDown,
  ArrowUpRight,
  Leaf,
} from "lucide-react";


const links = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  {
    name: "Our Businesses",
    href: "/businesses",
    dropdown: [
      { name: "All Businesses", href: "/businesses" },
      { name: "Clan Fresh", href: "/businesses/clan-fresh" },
      { name: "Tanggy", href: "/businesses/tanggy" },
    ],
  },
  { name: "Technology", href: "/technology" },
  { name: "Our Vision", href: "/about#vision" },
  { name: "Partner With Us", href: "/contact" },
  { name: "Careers", href: "/careers" },
  { name: "Contact Us", href: "/contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [businessOpen, setBusinessOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
    setBusinessOpen(false);
  };

  return (
    <header className="cu-navbar">
      <div className="cu-nav-container">

        {/* LOGO */}
        <a href="#home" className="cu-brand" onClick={closeMenu}>
          <div className="cu-brand-icon">
            <Leaf size={31} strokeWidth={2.5} />
          </div>

          <div className="cu-brand-name">
            <h2>CLAN URBAN</h2>
            <span>PRIVATE LIMITED</span>
          </div>
        </a>

        {/* NAVIGATION */}
        <nav
          className={`cu-nav-links ${menuOpen ? "open" : ""}`}
        >
          {links.map((link) => (
            <div
              key={link.name}
              className={`cu-nav-item ${
                link.dropdown ? "has-dropdown" : ""
              }`}
            >
              {link.dropdown ? (
                <>
                  <button
                    type="button"
                    className="cu-nav-link cu-dropdown-trigger"
                    onClick={() => setBusinessOpen(!businessOpen)}
                    aria-expanded={businessOpen}
                    aria-controls="business-dropdown"
                  >
                    {link.name}
                    <ChevronDown size={14} />
                  </button>

                  <div
                    id="business-dropdown"
                    className={`cu-dropdown ${
                      businessOpen ? "dropdown-open" : ""
                    }`}
                  >
                    {link.dropdown.map((item) => (
                      <a
                        href={item.href}
                        key={item.name}
                        onClick={closeMenu}
                      >
                        {item.name}
                        <ArrowUpRight size={14} />
                      </a>
                    ))}
                  </div>
                </>
              ) : (
                <a
                  href={link.href}
                  className={`cu-nav-link ${
                    link.name === "Home" ? "active" : ""
                  }`}
                  onClick={closeMenu}
                >
                  {link.name}
                </a>
              )}
            </div>
          ))}

          <a
            href="#contact"
            className="cu-mobile-cta"
            onClick={closeMenu}
          >
            Get in Touch
            <ArrowUpRight size={15} />
          </a>
        </nav>

        {/* DESKTOP CTA */}
        <a href="#contact" className="cu-nav-cta">
          Get in Touch
          <ArrowUpRight size={15} />
        </a>

        {/* MOBILE TOGGLE */}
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
