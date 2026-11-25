
import Link from "next/link";
import {
  ArrowUpRight,
  Leaf,
  MapPin,
  Mail,
  Phone,
} from "lucide-react";

const footerLinks = {
  company: [
    { name: "About Us", href: "/about" },
    { name: "Our Businesses", href: "/businesses" },
    { name: "Technology", href: "/technology" },
    { name: "Careers", href: "/careers" },
  ],
  businesses: [
    { name: "Clan Fresh", href: "/businesses/clan-fresh" },
    { name: "Tanggy", href: "/businesses/tanggy" },
  ],
};

export default function Footer() {
  return (
    <footer className="cu-footer">
      <div className="cu-footer-container">

        <div className="cu-footer-main">
          {/* BRAND */}
          <div className="cu-footer-brand">
            <Link href="/" className="cu-footer-logo">
              <span className="cu-footer-logo-icon">
                <Leaf size={23} />
              </span>
              <span>
                <strong>CLAN URBAN</strong>
                <small>PRIVATE LIMITED</small>
              </span>
            </Link>

            <p>
              Building consumer-focused food brands and digital experiences
              with a vision to create better food experiences for everyday life.
            </p>

            <div className="cu-footer-socials">
              <a href="#" aria-label="Instagram">IG</a>
              <a href="#" aria-label="LinkedIn">IN</a>
            </div>
          </div>

          {/* COMPANY */}
          <div className="cu-footer-column">
            <h3>Company</h3>
            {footerLinks.company.map((link) => (
              <Link key={link.name} href={link.href}>
                {link.name}
              </Link>
            ))}
          </div>

          {/* BUSINESSES */}
          <div className="cu-footer-column">
            <h3>Our Businesses</h3>
            {footerLinks.businesses.map((link) => (
              <Link key={link.name} href={link.href}>
                {link.name}
              </Link>
            ))}
          </div>

          {/* CONTACT */}
          <div className="cu-footer-column cu-footer-contact">
            <h3>Get in Touch</h3>

            <a href="mailto:info@clanurban.com">
              <Mail size={16} />
              info@clanurban.com
            </a>

            <a href="tel:+910000000000">
              <Phone size={16} />
              +91 XXXXX XXXXX
            </a>

            <div className="cu-footer-location">
              <MapPin size={16} />
              <span>India</span>
            </div>

            <Link href="/contact" className="cu-footer-contact-link">
              Contact Our Team
              <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>

        {/* CONTACT CTA */}
        <div className="cu-footer-newsletter">
          <div>
            <span>LET'S CONNECT</span>
            <h3>Have an idea worth exploring?</h3>
          </div>

          <Link href="/contact">
            Start a Conversation
            <ArrowUpRight size={17} />
          </Link>
        </div>

        {/* BOTTOM */}
        <div className="cu-footer-bottom">
  <p>Copyright 2026 Clan Urban Private Limited. All rights reserved.</p>

  <div>
    <Link href="/privacy-policy">Privacy Policy</Link>
    <Link href="/terms">Terms & Conditions</Link>
  </div>

  <span>BUILT WITH PURPOSE.</span>
</div>

      </div>
    </footer>
  );
}
