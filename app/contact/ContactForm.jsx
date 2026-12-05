"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const enquiryTypes = [
  "General Enquiry",
  "Product & Order Information",
  "Vendor / Kitchen Partnership",
  "Delivery Partner",
  "Careers & Talent",
];

export default function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    topic: enquiryTypes[0],
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      return;
    }
    setSubmitted(true);
    setForm({
      name: "",
      email: "",
      phone: "",
      topic: enquiryTypes[0],
      message: "",
    });
  };

  return (
    <div className="rounded-[22px] border border-cu-border bg-white p-7 shadow-[0_12px_34px_rgba(5,51,32,0.06)] sm:p-9">
      <h2 className="mb-1.5 font-[var(--font-heading)] text-2xl font-extrabold text-cu-ink">
        Send Us a Message
      </h2>
      <p className="mb-6 text-sm text-cu-muted">
        Fill out the form below and our team will get back to you promptly.
      </p>

      {submitted ? (
        <div className="rounded-2xl border border-cu-lime-border bg-cu-lime-soft p-6 text-cu-forest">
          <div className="mb-2 flex items-center gap-2 font-[var(--font-heading)] text-lg font-extrabold">
            <CheckCircle2 size={20} />
            <span>Thank you for reaching out!</span>
          </div>
          <p className="mb-4 text-sm leading-relaxed text-cu-ink/80">
            Your enquiry has been received. A member of the Clan Urban team will
            connect with you shortly.
          </p>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="rounded-full bg-cu-forest px-5 py-2 text-xs font-bold text-white transition-colors hover:bg-cu-forest-dark"
          >
            Send Another Message
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="cu-name"
                className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-cu-ink"
              >
                Full Name *
              </label>
              <input
                id="cu-name"
                type="text"
                required
                placeholder="Your full name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full rounded-xl border border-cu-border bg-cu-surface px-4 py-3 text-sm text-cu-ink outline-none transition-colors focus:border-cu-lime focus:bg-white"
              />
            </div>

            <div>
              <label
                htmlFor="cu-email"
                className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-cu-ink"
              >
                Email Address *
              </label>
              <input
                id="cu-email"
                type="email"
                required
                placeholder="you@example.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full rounded-xl border border-cu-border bg-cu-surface px-4 py-3 text-sm text-cu-ink outline-none transition-colors focus:border-cu-lime focus:bg-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="cu-phone"
                className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-cu-ink"
              >
                Phone Number
              </label>
              <input
                id="cu-phone"
                type="tel"
                placeholder="+91 XXXXX XXXXX"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full rounded-xl border border-cu-border bg-cu-surface px-4 py-3 text-sm text-cu-ink outline-none transition-colors focus:border-cu-lime focus:bg-white"
              />
            </div>

            <div>
              <label
                htmlFor="cu-topic"
                className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-cu-ink"
              >
                Enquiry Type
              </label>
              <select
                id="cu-topic"
                value={form.topic}
                onChange={(e) => setForm({ ...form, topic: e.target.value })}
                className="w-full rounded-xl border border-cu-border bg-cu-surface px-4 py-3 text-sm text-cu-ink outline-none transition-colors focus:border-cu-lime focus:bg-white"
              >
                {enquiryTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="cu-message"
              className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-cu-ink"
            >
              Message *
            </label>
            <textarea
              id="cu-message"
              rows={4}
              required
              placeholder="Tell us how we can help you..."
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="w-full resize-y rounded-xl border border-cu-border bg-cu-surface px-4 py-3 text-sm text-cu-ink outline-none transition-colors focus:border-cu-lime focus:bg-white"
            />
          </div>

          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-full bg-cu-lime px-7 py-3.5 text-sm font-extrabold text-cu-ink transition-all hover:-translate-y-0.5 hover:bg-cu-lime-hover"
          >
            Submit Enquiry
            <ArrowRight size={16} />
          </button>
        </form>
      )}
    </div>
  );
}
