"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2, ShieldAlert } from "lucide-react";

const enquiryCategories = [
  "General Business Enquiries",
  "Customer Support",
  "Vendor & Restaurant Partnership",
  "Delivery Partner Enquiries",
  "Technology & Business Collaboration",
  "Privacy & Data Protection",
  "Grievance Redressal",
];

export default function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    mobile: "",
    category: enquiryCategories[0],
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (
      !form.name.trim() ||
      !form.email.trim() ||
      !form.subject.trim() ||
      !form.message.trim()
    ) {
      return;
    }
    setSubmitted(true);
    setForm({
      name: "",
      email: "",
      mobile: "",
      category: enquiryCategories[0],
      subject: "",
      message: "",
    });
  };

  return (
    <div className="rounded-3xl border border-neutral-200 bg-white p-7 shadow-[0_20px_50px_-15px_rgba(19,35,30,0.08)] sm:p-9">
      <div className="mb-6">
        <div className="mb-2 inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[2px] text-[#4e7c10] before:h-[2.5px] before:w-6 before:rounded-full before:bg-[#b8f34b] before:content-['']">
          Contact Form
        </div>
        <h2 className="mb-1.5 font-[var(--font-heading)] text-2xl font-extrabold text-[#13231e]">
          Submit an Enquiry
        </h2>
        <p className="text-sm leading-relaxed text-[#4e5a56]">
          You may also submit an enquiry through the contact form below. Please
          provide the following information:
        </p>
      </div>

      {submitted ? (
        <div className="rounded-2xl border border-[#d8f1a8] bg-[#f4fce7] p-6 text-[#13231e]">
          <div className="mb-2 flex items-center gap-2 font-[var(--font-heading)] text-lg font-extrabold">
            <CheckCircle2 size={20} className="text-[#4e7c10]" />
            <span>Enquiry Received</span>
          </div>
          <p className="mb-4 text-sm leading-relaxed text-[#4e5a56]">
            Thank you for contacting Clan Urban (OPC) Private Limited. Our team
            will review your message and respond through the appropriate
            channel.
          </p>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="rounded-full bg-[#13231e] px-5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#1e352e]"
          >
            Send Another Enquiry
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="cu-name"
                className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#13231e]"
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
                className="w-full rounded-xl border border-neutral-200 bg-[#fafbfa] px-4 py-3 text-sm text-[#13231e] outline-none transition-colors focus:border-[#b8f34b] focus:bg-white focus:ring-2 focus:ring-[#b8f34b]/25"
              />
            </div>

            <div>
              <label
                htmlFor="cu-email"
                className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#13231e]"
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
                className="w-full rounded-xl border border-neutral-200 bg-[#fafbfa] px-4 py-3 text-sm text-[#13231e] outline-none transition-colors focus:border-[#b8f34b] focus:bg-white focus:ring-2 focus:ring-[#b8f34b]/25"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="cu-mobile"
                className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#13231e]"
              >
                Mobile Number
              </label>
              <input
                id="cu-mobile"
                type="tel"
                placeholder="+91 XXXXX XXXXX"
                value={form.mobile}
                onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                className="w-full rounded-xl border border-neutral-200 bg-[#fafbfa] px-4 py-3 text-sm text-[#13231e] outline-none transition-colors focus:border-[#b8f34b] focus:bg-white focus:ring-2 focus:ring-[#b8f34b]/25"
              />
            </div>

            <div>
              <label
                htmlFor="cu-category"
                className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#13231e]"
              >
                Enquiry Category
              </label>
              <select
                id="cu-category"
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="w-full rounded-xl border border-neutral-200 bg-[#fafbfa] px-4 py-3 text-sm text-[#13231e] outline-none transition-colors focus:border-[#b8f34b] focus:bg-white focus:ring-2 focus:ring-[#b8f34b]/25"
              >
                {enquiryCategories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="cu-subject"
              className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#13231e]"
            >
              Subject *
            </label>
            <input
              id="cu-subject"
              type="text"
              required
              placeholder="Brief subject of your enquiry"
              value={form.subject}
              onChange={(e) => setForm({ ...form, subject: e.target.value })}
              className="w-full rounded-xl border border-neutral-200 bg-[#fafbfa] px-4 py-3 text-sm text-[#13231e] outline-none transition-colors focus:border-[#b8f34b] focus:bg-white focus:ring-2 focus:ring-[#b8f34b]/25"
            />
          </div>

          <div>
            <label
              htmlFor="cu-message"
              className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#13231e]"
            >
              Message *
            </label>
            <textarea
              id="cu-message"
              rows={4}
              required
              placeholder="Tell us how we can assist you..."
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="w-full resize-y rounded-xl border border-neutral-200 bg-[#fafbfa] px-4 py-3 text-sm text-[#13231e] outline-none transition-colors focus:border-[#b8f34b] focus:bg-white focus:ring-2 focus:ring-[#b8f34b]/25"
            />
          </div>

          {/* Privacy & Sensitive Info Notice */}
          <div className="space-y-2 rounded-2xl border border-neutral-200/80 bg-[#f9faf9] p-4 text-xs leading-relaxed text-[#4e5a56]">
            <p>
              By submitting the contact form, you acknowledge that you have read
              the applicable Privacy Notice. Where consent is required for any
              additional processing, the Company shall obtain it separately
              through an appropriate mechanism.
            </p>
            <p className="flex items-start gap-2 font-medium text-[#13231e]">
              <ShieldAlert
                size={15}
                className="mt-0.5 shrink-0 text-[#4e7c10]"
              />
              <span>
                We request visitors not to submit passwords, OTPs, payment card
                credentials or unnecessary sensitive personal information
                through the contact form.
              </span>
            </p>
          </div>

          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-full bg-[#b8f34b] px-7 py-3.5 text-sm font-extrabold text-[#13231e] shadow-[0_8px_20px_-6px_rgba(184,243,75,0.7)] transition-all hover:-translate-y-0.5 hover:bg-[#a9e63a]"
          >
            Send Enquiry
            <ArrowRight size={16} />
          </button>
        </form>
      )}
    </div>
  );
}
