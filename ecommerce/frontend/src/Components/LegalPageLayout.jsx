import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { SITE } from "../config/site";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] },
  }),
};

export function SectionLabel({ children }) {
  return (
    <p className="text-[11px] uppercase tracking-[0.35em] text-brand font-semibold mb-3">
      {children}
    </p>
  );
}

export function LegalPageShell({ label, title, subtitle, lastUpdated, children }) {
  return (
    <div className="min-h-screen bg-cream text-ink">
      <header className="border-b border-parchment bg-parchment/40">
        <div className="max-w-3xl mx-auto px-6 sm:px-10 lg:px-14 pt-14 pb-10">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            custom={0}
          >
            <SectionLabel>{label}</SectionLabel>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-ink">
              {title}
            </h1>
            <div className="w-16 h-px bg-accent mt-6 mb-5" />
            <p className="text-muted-dark leading-relaxed">{subtitle}</p>
            {lastUpdated && (
              <p className="text-xs text-muted-dark uppercase tracking-[0.2em] mt-4">
                Last updated · {lastUpdated}
              </p>
            )}
          </motion.div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-6 sm:px-10 lg:px-14 py-12 sm:py-16">
        {children}
      </main>
    </div>
  );
}

export function LegalSection({ title, children, index = 0 }) {
  return (
    <motion.section
      custom={index}
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-40px" }}
      className="mb-12 pb-12 border-b border-parchment last:border-0 last:pb-0"
    >
      <h2 className="font-display text-2xl sm:text-3xl text-ink mb-5">{title}</h2>
      <div className="space-y-4 text-muted-dark text-sm sm:text-base leading-relaxed">
        {children}
      </div>
    </motion.section>
  );
}

export function LegalSubheading({ children }) {
  return (
    <h3 className="font-display text-xl text-ink mt-6 mb-2">{children}</h3>
  );
}

export function LegalList({ items }) {
  return (
    <ul className="list-none space-y-2 pl-0">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span className="text-accent shrink-0 mt-1.5">—</span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function LegalContactBox() {
  return (
    <motion.section
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="mt-14 border border-brand/15 bg-white p-8 sm:p-10"
    >
      <SectionLabel>Questions</SectionLabel>
      <h2 className="font-display text-2xl text-ink mb-4">Contact us</h2>
      <p className="text-muted-dark text-sm leading-relaxed mb-6">
        If anything here is unclear, reach out — we are happy to explain in plain
        language.
      </p>
      <dl className="space-y-3 text-sm">
        <div>
          <dt className="text-[10px] uppercase tracking-[0.25em] text-muted-dark mb-1">
            Email
          </dt>
          <dd>
            <a
              href={`mailto:${SITE.email}`}
              className="text-brand hover:text-brand-dark border-b border-brand/30"
            >
              {SITE.email}
            </a>
          </dd>
        </div>
        <div>
          <dt className="text-[10px] uppercase tracking-[0.25em] text-muted-dark mb-1">
            Phone
          </dt>
          <dd className="text-ink">{SITE.phone}</dd>
        </div>
        <div>
          <dt className="text-[10px] uppercase tracking-[0.25em] text-muted-dark mb-1">
            Address
          </dt>
          <dd className="text-ink">{SITE.address}</dd>
        </div>
      </dl>
      <Link
        to="/contact"
        className="inline-flex items-center gap-2 mt-8 text-sm uppercase tracking-[0.2em] text-brand border-b border-brand pb-0.5 hover:text-brand-dark transition-colors"
      >
        Visit contact page
        <ArrowRight className="w-4 h-4" />
      </Link>
    </motion.section>
  );
}
