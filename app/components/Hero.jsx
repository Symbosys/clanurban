
"use client";

import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Leaf } from "lucide-react";

export default function Hero() {
  return (
    <section className="cu-hero" id="home">

      {/* BACKGROUND IMAGE */}
      <div className="cu-hero-image" />

      {/* DARK OVERLAY */}
      <div className="cu-hero-overlay" />

      {/* GREEN DECORATIVE SHAPE */}
      <div className="cu-hero-accent" />

      {/* HERO CONTENT */}
      <div className="cu-hero-container">

        <motion.div
          className="cu-hero-content"
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
        >
          <div className="cu-hero-tag">
            <Leaf size={15} />
            <span>INDIA'S FOOD ECOSYSTEM</span>
          </div>

          <h1>
            Reimagining the
            <br />
            Way <span>India</span>
            <br className="mobile-break" />
            Buys Food.
          </h1>

          <p>
            Clan Urban Private Limited is a technology-driven
            food commerce company building consumer brands,
            digital platforms and connected food ecosystems.
          </p>

          <div className="cu-hero-actions">
            <a href="#businesses" className="cu-hero-primary">
              Explore Our Brands
              <ArrowRight size={17} />
            </a>

            <a href="#about" className="cu-hero-secondary">
              Know More About Us
              <ArrowUpRight size={16} />
            </a>
          </div>

          <div className="cu-hero-trust">
            <span className="trust-line" />
            <span>FRESHNESS</span>
            <span className="trust-dot" />
            <span>QUALITY</span>
            <span className="trust-dot" />
            <span>INNOVATION</span>
          </div>
        </motion.div>

        {/* IMAGE LABEL */}
        <motion.div
          className="cu-hero-image-label"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          <div className="cu-label-icon">
            <Leaf size={20} />
          </div>
          <div>
            <strong>Freshness. Delivered.</strong>
            <span>Building a better food experience.</span>
          </div>
        </motion.div>

      </div>

      {/* BOTTOM SCROLL INDICATOR */}
      <a href="#businesses" className="cu-scroll-indicator">
        <span>SCROLL TO EXPLORE</span>
        <div className="cu-scroll-line" />
      </a>

    </section>
  );
}
