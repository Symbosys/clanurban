
"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Handshake,
  Mail,
  MessageCircle,
} from "lucide-react";

export default function PartnershipCTA() {
  return (
    <section className="cu-partnership">
      <div className="cu-partnership-glow" />

      <div className="cu-partnership-container">
        <motion.div
          className="cu-partnership-content"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="cu-partnership-label">
            <Handshake size={16} />
            LET'S BUILD SOMETHING MEANINGFUL
          </div>

          <h2>
            Good things happen
            <br />
            <span>when we connect.</span>
          </h2>

          <p>
            Have an idea, a business opportunity or a vision for the future
            of food? We would love to hear from you. Let's explore how we can
            create better experiences together.
          </p>

          <div className="cu-partnership-actions">
            <a href="/contact" className="cu-partnership-primary">
              Start a Conversation
              <ArrowRight size={17} />
            </a>

            <a href="mailto:info@clanurban.com" className="cu-partnership-secondary">
              <Mail size={16} />
              Email Us
              <ArrowUpRight size={15} />
            </a>
          </div>
        </motion.div>

        <motion.div
          className="cu-partnership-side"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <div className="cu-partnership-side-icon">
            <Handshake size={34} strokeWidth={1.4} />
          </div>

          <span>OPEN TO OPPORTUNITIES</span>
          <h3>Let's grow together.</h3>
          <p>
            We welcome conversations around partnerships, collaborations
            and new possibilities.
          </p>

          <a href="/contact">
            Connect With Our Team
            <ArrowUpRight size={16} />
          </a>
        </motion.div>
      </div>

      <div className="cu-partnership-bottom">
        <span>CLAN URBAN PRIVATE LIMITED</span>
        <span>BUILDING BETTER FOOD EXPERIENCES</span>
      </div>
    </section>
  );
}
