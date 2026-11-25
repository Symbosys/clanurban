
"use client";

import { motion } from "framer-motion";
import { ArrowDown, Home, ChevronRight, Layers } from "lucide-react";

export default function BusinessPageHero() {
  return (
    <section className="cu-business-page-hero">
      <div className="cu-business-page-bg" />
      <div className="cu-business-page-overlay" />

      <div className="cu-business-page-container">
        <motion.div
          className="cu-business-breadcrumb"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <a href="/"><Home size={14} /> Home</a>
          <ChevronRight size={13} />
          <span>Our Businesses</span>
        </motion.div>

        <motion.div
          className="cu-business-page-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
        >
          <div className="cu-business-page-label">
            <Layers size={15} />
            <span>OUR BUSINESS PORTFOLIO</span>
          </div>

          <h1>
            Building Brands.
            <br />
            <span>Creating Experiences.</span>
          </h1>

          <p>
            We are building consumer-focused food brands and
            digital experiences designed around quality,
            convenience and changing customer needs.
          </p>

          <a href="#business-portfolio">
            Explore Our Businesses <ArrowDown size={17} />
          </a>
        </motion.div>

        <div className="cu-business-page-bottom">
          <span>01 — OUR PORTFOLIO</span>
          <span>CLAN URBAN PRIVATE LIMITED</span>
        </div>
      </div>
    </section>
  );
}
