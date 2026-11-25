
"use client";

import { motion } from "framer-motion";
import {
  Leaf,
  ShieldCheck,
  Users,
  Lightbulb,
  ArrowUpRight,
} from "lucide-react";

const strengths = [
  {
    number: "01",
    icon: Leaf,
    title: "Food-First Thinking",
    description:
      "We keep food, quality and everyday consumer needs at the centre of the experiences we build.",
  },
  {
    number: "02",
    icon: ShieldCheck,
    title: "Quality & Trust",
    description:
      "We believe meaningful food experiences begin with thoughtful choices and a commitment to quality.",
  },
  {
    number: "03",
    icon: Users,
    title: "Customer-Centric Approach",
    description:
      "We focus on understanding changing customer expectations and making experiences more convenient.",
  },
  {
    number: "04",
    icon: Lightbulb,
    title: "Innovation & Growth",
    description:
      "We combine fresh ideas and technology-led thinking to explore better ways of serving customers.",
  },
];

export default function WhyClanUrban() {
  return (
    <section className="cu-why">
      <div className="cu-why-container">
        <motion.div
          className="cu-why-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="cu-why-label">
            <span />
            THE CLAN URBAN DIFFERENCE
          </div>

          <h2>
            Built around food.
            <br />
            <span>Driven by purpose.</span>
          </h2>

          <p>
            Our approach is guided by the principles that matter most:
            quality, customer experience, thoughtful innovation and a
            long-term vision for food.
          </p>
        </motion.div>

        <div className="cu-why-grid">
          {strengths.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.article
                key={item.number}
                className="cu-why-card"
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="cu-why-card-top">
                  <span>{item.number}</span>
                  <div className="cu-why-icon">
                    <Icon size={23} strokeWidth={1.7} />
                  </div>
                </div>

                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </motion.article>
            );
          })}
        </div>

        <div className="cu-why-bottom">
          <span>OUR APPROACH. OUR COMMITMENT. OUR FUTURE.</span>
          <a href="/about">
            Know More About Us <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
