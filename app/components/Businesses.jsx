
"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ArrowRight,
  Fish,
  Utensils,
  Sparkles,
} from "lucide-react";

const businesses = [
  {
    id: "clan-fresh",
    number: "01",
    name: "Clan Fresh",
    category: "FRESH MEAT & SEAFOOD",
    description:
      "Bringing fresh, quality meat and seafood closer to your kitchen. A convenient food experience built around freshness, quality and trust.",
    image:
      "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?auto=format&fit=crop&w=1200&q=85",
    icon: Fish,
    tagline: "Freshness you can trust.",
    link: "#clan-fresh",
  },
  {
    id: "tanggy",
    number: "02",
    name: "Tanggy",
    category: "FOOD & LOCAL KITCHENS",
    description:
      "Connecting food lovers with delicious meals and local kitchens through a simple, convenient and technology-powered food experience.",
    image:
      "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1200&q=85",
    icon: Utensils,
    tagline: "Good food. Great moments.",
    link: "#tanggy",
  },
];

export default function Businesses() {
  return (
    <section className="cu-businesses" id="businesses">
      <div className="cu-business-container">

        {/* SECTION HEADER */}
        <motion.div
          className="cu-business-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="cu-section-label">
            <Sparkles size={15} />
            OUR BUSINESS PORTFOLIO
          </div>

          <div className="cu-business-heading-row">
            <h2>
              One Vision.
              <br />
              <span>Multiple Experiences.</span>
            </h2>

            <p>
              We are building a connected food ecosystem through
              consumer-first brands, innovative technology and
              better everyday food experiences.
            </p>
          </div>
        </motion.div>

        {/* BUSINESS CARDS */}
        <div className="cu-business-grid">
          {businesses.map((business, index) => {
            const Icon = business.icon;

            return (
              <motion.article
                key={business.id}
                id={business.id}
                className="cu-business-card"
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.15,
                }}
              >
                <div className="cu-business-image">
                  <img
                    src={business.image}
                    alt={business.name}
                  />

                  <div className="cu-business-image-overlay" />

                  <span className="cu-business-number">
                    {business.number}
                  </span>

                  <div className="cu-business-image-icon">
                    <Icon size={22} />
                  </div>
                </div>

                <div className="cu-business-info">
                  <span className="cu-business-category">
                    {business.category}
                  </span>

                  <h3>{business.name}</h3>

                  <p>{business.description}</p>

                  <div className="cu-business-bottom">
                    <span>{business.tagline}</span>

                    <a
                      href={business.link}
                      aria-label={`Explore ${business.name}`}
                    >
                      Explore Brand
                      <ArrowUpRight size={17} />
                    </a>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* BOTTOM STATEMENT */}
        <motion.div
          className="cu-business-footer"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div>
            <span className="cu-footer-dot" />
            <span>BUILT AROUND EVERYDAY NEEDS</span>
          </div>

          <a href="#technology">
            Discover Our Technology
            <ArrowRight size={16} />
          </a>
        </motion.div>

      </div>
    </section>
  );
}
