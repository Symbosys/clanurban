
"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Leaf,
  Heart,
  ShieldCheck,
  Target,
  Eye,
  Sparkles,
} from "lucide-react";

const values = [
  {
    icon: Leaf,
    number: "01",
    title: "Freshness First",
    description:
      "We believe better food experiences begin with freshness and thoughtful food choices.",
  },
  {
    icon: ShieldCheck,
    number: "02",
    title: "Quality & Trust",
    description:
      "We aim to build lasting customer relationships through quality, consistency and transparency.",
  },
  {
    icon: Heart,
    number: "03",
    title: "Customer Focus",
    description:
      "We put everyday customer needs at the centre of the food experiences we create.",
  },
];

export default function About() {
  return (
    <section className="cu-about" id="about">
      <div className="cu-about-container">

        {/* SECTION INTRO */}
        <motion.div
          className="cu-about-top"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="cu-about-label">
            <Sparkles size={15} />
            <span>ABOUT CLAN URBAN</span>
          </div>

          <div className="cu-about-heading">
            <h2>
              Bringing Better
              <br />
              <span>Food Experiences</span>
              to Everyday Life.
            </h2>

            <p>
              We are a food-focused company with a vision to make
              everyday food experiences more accessible,
              convenient and customer-centric through quality
              products and consumer-focused brands.
            </p>
          </div>
        </motion.div>

        {/* IMAGE AND STORY */}
        <div className="cu-about-main">

          <motion.div
            className="cu-about-image-wrap"
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <img
              src="https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1200&q=90"
              alt="Fresh food ingredients arranged for a meal"
            />

            <div className="cu-about-image-overlay" />

            <div className="cu-about-image-caption">
              <span>OUR PURPOSE</span>
              <strong>Making food experiences better.</strong>
            </div>

            <div className="cu-about-image-badge">
              <Leaf size={22} />
            </div>
          </motion.div>

          <motion.div
            className="cu-about-story"
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="cu-about-eyebrow">
              MORE THAN JUST FOOD
            </span>

            <h3>
              Food is at the heart
              <br />
              of <span>everyday life.</span>
            </h3>

            <p>
              At Clan Urban Private Limited, we see food as more
              than a daily necessity. It is about trust, quality,
              convenience and the experiences people share every day.
            </p>

            <p>
              Our focus is on building food brands and experiences
              that respond to evolving consumer needs. Through
              thoughtful products, customer-first thinking and
              technology-led ideas, we aim to contribute to a
              better-connected food ecosystem.
            </p>

            <a href="/about" className="cu-about-link">
              Discover Our Story
              <ArrowUpRight size={17} />
            </a>
          </motion.div>
        </div>

        {/* MISSION AND VISION */}
        <div className="cu-about-purpose-grid">

          <motion.article
            className="cu-about-purpose-card"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="cu-about-purpose-icon">
              <Target size={23} />
            </div>
            <span>OUR MISSION</span>
            <h3>Better Food. Better Experiences.</h3>
            <p>
              To create accessible, convenient and quality-focused
              food experiences that put customers first.
            </p>
          </motion.article>

          <motion.article
            className="cu-about-purpose-card cu-about-purpose-dark"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
          >
            <div className="cu-about-purpose-icon">
              <Eye size={23} />
            </div>
            <span>OUR VISION</span>
            <h3>Building a Better Food Ecosystem.</h3>
            <p>
              To grow into a trusted food-focused company,
              connecting consumers with better food brands
              and experiences.
            </p>
          </motion.article>

        </div>

        {/* CORE VALUES */}
        <div className="cu-about-values-heading">
          <div>
            <span>WHAT GUIDES US</span>
            <h3>Our Core Principles</h3>
          </div>
          <p>
            The principles that shape our approach to building
            meaningful food experiences.
          </p>
        </div>

        <div className="cu-about-values">
          {values.map((value, index) => {
            const Icon = value.icon;

            return (
              <motion.article
                className="cu-about-value-card"
                key={value.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.12 }}
              >
                <div className="cu-about-value-top">
                  <div className="cu-about-value-icon">
                    <Icon size={22} />
                  </div>
                  <span>{value.number}</span>
                </div>

                <h4>{value.title}</h4>
                <p>{value.description}</p>
              </motion.article>
            );
          })}
        </div>

        {/* BOTTOM CTA */}
        <div className="cu-about-bottom">
          <div>
            <span>OUR JOURNEY STARTS WITH A BETTER IDEA</span>
            <h3>Let's build better food experiences together.</h3>
          </div>

          <a href="/businesses">
            Explore Our Businesses
            <ArrowRight size={17} />
          </a>
        </div>

      </div>
    </section>
  );
}
