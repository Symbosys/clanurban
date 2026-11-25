
"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ArrowRight,
  Leaf,
  Utensils,
  Sparkles,
} from "lucide-react";

const brands = [
  {
    number: "01",
    name: "Clan Fresh",
    category: "FRESH FOOD & SEAFOOD",
    tagline: "Freshness for everyday living.",
    description:
      "A consumer-focused food brand built around fresh food choices, quality and convenience.",
    image:
      "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?auto=format&fit=crop&w=1200&q=85",
    icon: Leaf,
    href: "/businesses/clan-fresh",
    className: "fresh",
  },
  {
    number: "02",
    name: "Tanggy",
    category: "FOOD & LOCAL KITCHENS",
    tagline: "Good food. Great moments.",
    description:
      "A food experience concept connecting customers with meals and local food options.",
    image:
      "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1200&q=85",
    icon: Utensils,
    href: "/businesses/tanggy",
    className: "tanggy",
  },
];

export default function BusinessHighlights() {
  return (
    <section className="cu-highlights" id="business-highlights">
      <div className="cu-highlights-container">

        <motion.div
          className="cu-highlights-header"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div>
            <div className="cu-highlights-label">
              <Sparkles size={15} />
              OUR BUSINESS PORTFOLIO
            </div>

            <h2>
              Different Brands.
              <br />
              <span>One Food Vision.</span>
            </h2>
          </div>

          <div className="cu-highlights-intro">
            <p>
              We are building consumer-focused food brands
              that aim to make everyday food experiences
              more convenient, accessible and meaningful.
            </p>

            <a href="/businesses">
              Explore All Businesses
              <ArrowUpRight size={17} />
            </a>
          </div>
        </motion.div>

        <div className="cu-highlights-grid">
          {brands.map((brand, index) => {
            const Icon = brand.icon;

            return (
              <motion.article
                className={`cu-highlight-card cu-highlight-${brand.className}`}
                key={brand.number}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: index * 0.15 }}
              >
                <div className="cu-highlight-image">
                  <img src={brand.image} alt={brand.name} />
                  <div className="cu-highlight-image-overlay" />

                  <span className="cu-highlight-number">
                    {brand.number}
                  </span>

                  <div className="cu-highlight-icon">
                    <Icon size={22} />
                  </div>

                  <div className="cu-highlight-image-text">
                    <span>{brand.category}</span>
                    <h3>{brand.name}</h3>
                    <p>{brand.tagline}</p>
                  </div>
                </div>

                <div className="cu-highlight-info">
                  <p>{brand.description}</p>

                  <a href={brand.href}>
                    Discover {brand.name}
                    <ArrowUpRight size={17} />
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>

        <div className="cu-highlights-bottom">
          <span>
            <span className="cu-highlights-dot" />
            OUR BRANDS. OUR COMMITMENT.
          </span>

          <a href="/businesses">
            View Our Business Portfolio
            <ArrowRight size={16} />
          </a>
        </div>

      </div>
    </section>
  );
}
