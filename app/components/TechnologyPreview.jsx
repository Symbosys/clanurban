
"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ShoppingBasket,
  Network,
  BarChart3,
  Smartphone,
} from "lucide-react";

const capabilities = [
  {
    icon: ShoppingBasket,
    number: "01",
    title: "Digital Food Commerce",
    description:
      "Creating convenient digital experiences for discovering and accessing food.",
  },
  {
    icon: Network,
    number: "02",
    title: "Connected Operations",
    description:
      "Bringing customers, brands and operations together through connected systems.",
  },
  {
    icon: BarChart3,
    number: "03",
    title: "Data-Driven Decisions",
    description:
      "Using insights to understand customer needs and improve experiences.",
  },
  {
    icon: Smartphone,
    number: "04",
    title: "Technology-Led Experiences",
    description:
      "Building accessible digital platforms designed around everyday convenience.",
  },
];

export default function TechnologyPreview() {
  return (
    <section className="cu-tech-preview">
      <div className="cu-tech-preview-container">
        <motion.div
          className="cu-tech-preview-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="cu-tech-preview-label">
            <span />
            TECHNOLOGY & INNOVATION
          </div>

          <h2>
            Food meets
            <br />
            <span>technology.</span>
          </h2>

          <p>
            We believe technology can make food experiences more accessible,
            connected and convenient. Our approach brings digital thinking
            into the way food brands and experiences are built.
          </p>

          <a href="/technology" className="cu-tech-preview-link">
            Discover Our Approach
            <ArrowUpRight size={17} />
          </a>
        </motion.div>

        <div className="cu-tech-preview-grid">
          {capabilities.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.article
                className="cu-tech-preview-card"
                key={item.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="cu-tech-preview-card-top">
                  <span>{item.number}</span>
                  <Icon size={23} strokeWidth={1.7} />
                </div>

                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
