
"use client";

import { motion } from "framer-motion";
import {
  Smartphone,
  ShoppingBag,
  Truck,
  BarChart3,
  Database,
  ShieldCheck,
  ArrowUpRight,
  ArrowRight,
  Layers3,
  Zap,
  Globe,
} from "lucide-react";

const capabilities = [
  {
    icon: ShoppingBag,
    title: "Digital Commerce",
    description:
      "Building convenient digital experiences that connect customers with food products and services.",
  },
  {
    icon: Truck,
    title: "Connected Operations",
    description:
      "Creating connected workflows for order management, fulfilment and delivery operations.",
  },
  {
    icon: BarChart3,
    title: "Data-Driven Insights",
    description:
      "Using technology and operational data to support smarter business decisions.",
  },
  {
    icon: Database,
    title: "Scalable Infrastructure",
    description:
      "Developing reliable digital foundations designed to support evolving business needs.",
  },
  {
    icon: ShieldCheck,
    title: "Secure Experiences",
    description:
      "Prioritising dependable digital experiences and responsible handling of information.",
  },
  {
    icon: Layers3,
    title: "Integrated Ecosystem",
    description:
      "Bringing brands, platforms and business operations together through technology.",
  },
];

export default function Technology() {
  return (
    <section className="cu-technology" id="technology">
      <div className="cu-tech-glow" />

      <div className="cu-tech-container">

        {/* SECTION HEADER */}
        <motion.div
          className="cu-tech-header"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="cu-tech-label">
            <Zap size={15} />
            TECHNOLOGY THAT CONNECTS
          </div>

          <h2>
            Technology at the
            <br />
            <span>Heart of Everything.</span>
          </h2>

          <p>
            We combine digital innovation, connected operations
            and customer-focused platforms to build a smarter,
            more accessible food commerce ecosystem.
          </p>
        </motion.div>

        {/* MAIN FEATURE */}
        <div className="cu-tech-feature">

          <motion.div
            className="cu-tech-feature-content"
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="cu-tech-eyebrow">
              BUILT FOR THE CONNECTED WORLD
            </span>

            <h3>
              From discovery
              <br />
              to <span>delivery.</span>
            </h3>

            <p>
              Our technology vision focuses on simplifying
              the food journey by connecting digital commerce,
              customer experiences and business operations
              in one evolving ecosystem.
            </p>

            <a href="#businesses" className="cu-tech-link">
              Explore Our Brands
              <ArrowUpRight size={17} />
            </a>

            <div className="cu-tech-mini-points">
              <div>
                <Smartphone size={18} />
                <span>Digital First</span>
              </div>
              <div>
                <Globe size={18} />
                <span>Connected Ecosystem</span>
              </div>
            </div>
          </motion.div>

          {/* VISUAL MOCKUP */}
          <motion.div
            className="cu-tech-visual"
            initial={{ opacity: 0, scale: 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="cu-tech-orbit orbit-one" />
            <div className="cu-tech-orbit orbit-two" />

            <div className="cu-tech-main-card">
              <div className="cu-tech-card-top">
                <div className="cu-tech-brand-mark">
                  <Layers3 size={20} />
                </div>
                <span>CLAN URBAN ECOSYSTEM</span>
                <div className="cu-tech-status">
                  <span />
                  Connected
                </div>
              </div>

              <div className="cu-tech-dashboard-title">
                <span>One connected vision</span>
                <h4>Food Commerce Platform</h4>
                <p>
                  Connecting customers, brands and operations.
                </p>
              </div>

              <div className="cu-tech-dashboard-grid">
                <div className="cu-tech-dashboard-item">
                  <ShoppingBag size={21} />
                  <strong>Commerce</strong>
                  <span>Digital experience</span>
                </div>

                <div className="cu-tech-dashboard-item">
                  <Truck size={21} />
                  <strong>Operations</strong>
                  <span>Order fulfilment</span>
                </div>

                <div className="cu-tech-dashboard-item">
                  <BarChart3 size={21} />
                  <strong>Insights</strong>
                  <span>Business intelligence</span>
                </div>

                <div className="cu-tech-dashboard-item">
                  <ShieldCheck size={21} />
                  <strong>Trust</strong>
                  <span>Secure experiences</span>
                </div>
              </div>

              <div className="cu-tech-card-footer">
                <div className="cu-tech-footer-icon">
                  <Globe size={17} />
                </div>
                <span>Designed to grow with our ecosystem</span>
                <ArrowUpRight size={16} />
              </div>
            </div>

            <div className="cu-tech-floating-icon floating-one">
              <Smartphone size={22} />
            </div>

            <div className="cu-tech-floating-icon floating-two">
              <Zap size={21} />
            </div>
          </motion.div>
        </div>

        {/* CAPABILITIES */}
        <div className="cu-tech-capabilities-heading">
          <span>OUR DIGITAL CAPABILITIES</span>
          <p>Technology designed around real-world needs.</p>
        </div>

        <div className="cu-tech-grid">
          {capabilities.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                className="cu-tech-capability"
                key={item.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                }}
              >
                <div className="cu-tech-capability-icon">
                  <Icon size={22} />
                </div>

                <h4>{item.title}</h4>
                <p>{item.description}</p>
                <ArrowUpRight
                  className="cu-tech-capability-arrow"
                  size={17}
                />
              </motion.div>
            );
          })}
        </div>

        {/* BOTTOM CTA */}
        <div className="cu-tech-bottom">
          <div>
            <span>INNOVATION MEETS EVERYDAY NEEDS</span>
            <h3>Building what comes next.</h3>
          </div>

          <a href="#contact">
            Connect With Us
            <ArrowRight size={17} />
          </a>
        </div>

      </div>
    </section>
  );
}
