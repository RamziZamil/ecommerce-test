import React, { useState } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import { API_ENDPOINTS } from "../config/api";
import { SITE } from "../config/site";
import { Mail, MapPin, Phone, Send, Instagram, Clock } from "lucide-react";
import { toast } from "react-toastify";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] },
  }),
};

function SectionLabel({ children }) {
  return (
    <p className="text-[11px] uppercase tracking-[0.35em] text-accent-dark font-medium mb-3">
      {children}
    </p>
  );
}

const inputClass =
  "w-full px-4 py-3.5 bg-cream border border-brand/30 text-ink placeholder:text-muted/60 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/25 text-sm";

const labelClass =
  "block text-[10px] uppercase tracking-[0.25em] text-muted mb-2";

const FAQS = [
  {
    question: "Do you help with tie and bag pairing?",
    answer:
      "Yes. Tell us the occasion, suit colour, or bag use-case in your message — we are happy to suggest pieces from the current edit.",
  },
  {
    question: "How soon will you reply?",
    answer:
      "We aim to respond within one business day. For urgent orders, call us directly during boutique hours.",
  },
  {
    question: "Do you offer gift wrapping?",
    answer:
      "Gift-ready packaging is available on request. Mention it in your message when you order or enquire.",
  },
  {
    question: "Where do you ship?",
    answer:
      "We ship across Jordan. Delivery times and rates are confirmed when you place your order.",
  },
];

const REASONS = [
  "Styling advice for ties and bags",
  "Order status and returns",
  "Gift recommendations",
  "Wholesale or corporate enquiries",
];

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await axios.post(API_ENDPOINTS.CONTACT_MESSAGES, formData);
      toast.success("Message sent — we will be in touch shortly.");
      setFormData({ name: "", phone: "", subject: "", message: "" });
    } catch (error) {
      console.error("Error sending message:", error);
      toast.error("Could not send your message. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-cream text-ink">
      {/* ——— Header ——— */}
      <header className="border-b border-parchment bg-parchment/40">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 pt-14 pb-12">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            custom={0}
            className="max-w-2xl"
          >
            <SectionLabel>{SITE.name} · Contact</SectionLabel>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight">
              We are here
              <span className="block italic text-brand mt-1">to help</span>
            </h1>
            <div className="w-16 h-px bg-accent mt-6 mb-5" />
            <p className="text-muted leading-relaxed">
              Questions about an order, a gift, or how to wear a piece from the
              edit? Write to us — every message is read by a real person at the
              boutique.
            </p>
          </motion.div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 py-14 sm:py-20">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
          {/* ——— Form ——— */}
          <motion.div
            className="lg:col-span-7 border border-brand/30 bg-cream p-8 sm:p-10 shadow-sm shadow-brand/5"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <h2 className="font-display text-2xl sm:text-3xl text-ink mb-2">
              Send a note
            </h2>
            <p className="text-sm text-muted mb-8">
              All fields are required so we can reach you properly.
            </p>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className={labelClass}>
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={inputClass}
                    placeholder="Your full name"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="phone" className={labelClass}>
                    Phone
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className={inputClass}
                    placeholder="+962 7 …"
                    required
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className={labelClass}>
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className={inputClass}
                  placeholder="Order, styling, gift, wholesale…"
                  required
                />
              </div>

              <div>
                <label htmlFor="message" className={labelClass}>
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  value={formData.message}
                  onChange={handleChange}
                  className={`${inputClass} resize-none`}
                  placeholder="Tell us how we can help…"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-brand text-cream px-10 py-3.5 text-sm uppercase tracking-[0.2em] font-medium hover:bg-brand-dark transition-colors disabled:opacity-60"
              >
                <Send className="w-4 h-4" />
                {submitting ? "Sending…" : "Send message"}
              </button>
            </form>
          </motion.div>

          {/* ——— Sidebar ——— */}
          <motion.aside
            className="lg:col-span-5 space-y-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={1}
          >
            <div className="border border-parchment bg-parchment/50 p-8">
              <SectionLabel>Visit & reach</SectionLabel>
              <ul className="space-y-6 mt-4">
                <ContactRow icon={Phone} label="Telephone" href={`tel:${SITE.phone.replace(/\s/g, "")}`}>
                  {SITE.phone}
                </ContactRow>
                <ContactRow icon={Mail} label="Email" href={`mailto:${SITE.email}`}>
                  {SITE.email}
                </ContactRow>
                <ContactRow icon={MapPin} label="Atelier">
                  {SITE.address}
                </ContactRow>
                <ContactRow icon={Clock} label="Hours">
                  Mon–Fri 10:00 – 18:00 · Sat 11:00 – 15:00
                </ContactRow>
              </ul>
            </div>

            <div className="border border-parchment p-8">
              <h3 className="font-display text-xl text-ink mb-4">
                How we can help
              </h3>
              <ul className="space-y-3">
                {REASONS.map((reason) => (
                  <li
                    key={reason}
                    className="text-sm text-muted flex items-start gap-3"
                  >
                    <span className="w-1 h-1 rounded-full bg-accent mt-2 shrink-0" />
                    {reason}
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-parchment p-8 flex items-center justify-between gap-4">
              <div>
                <p className="text-[10px] uppercase tracking-[0.3em] text-muted mb-1">
                  Follow
                </p>
                <p className="font-display text-lg text-ink">@{SITE.name}</p>
              </div>
              <a
                href="#"
                className="p-3 border border-parchment text-brand hover:bg-brand hover:text-cream transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </motion.aside>
        </div>

        {/* ——— FAQ ——— */}
        <section className="mt-20 sm:mt-28 pt-16 border-t border-parchment">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-center mb-12"
          >
            <SectionLabel>Common questions</SectionLabel>
            <h2 className="font-display text-3xl sm:text-4xl text-ink font-semibold">
              Before you write
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 gap-6 lg:gap-8">
            {FAQS.map((faq, index) => (
              <motion.div
                key={faq.question}
                custom={index}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="border border-parchment bg-cream p-6 sm:p-8 hover:border-accent/40 transition-colors"
              >
                <h3 className="font-display text-xl text-ink mb-3">
                  {faq.question}
                </h3>
                <p className="text-sm text-muted leading-relaxed">{faq.answer}</p>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

function ContactRow({ icon: Icon, label, children, href }) {
  const content = (
    <>
      <p className="text-[10px] uppercase tracking-[0.25em] text-muted mb-1">
        {label}
      </p>
      <p className="text-ink font-medium">{children}</p>
    </>
  );

  return (
    <li className="flex gap-4">
      <div className="w-10 h-10 border border-parchment flex items-center justify-center shrink-0 text-brand">
        <Icon className="w-4 h-4" strokeWidth={1.5} />
      </div>
      <div>
        {href ? (
          <a href={href} className="hover:text-brand transition-colors block">
            {content}
          </a>
        ) : (
          content
        )}
      </div>
    </li>
  );
}

export default Contact;
