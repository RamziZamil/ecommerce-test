import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { API_ENDPOINTS } from "../config/api";
import { SITE, PRODUCT_CATEGORIES } from "../config/site";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] },
  }),
};

function SectionLabel({ children }) {
  return (
    <p className="text-[11px] uppercase tracking-[0.35em] text-accent-dark font-medium mb-3">
      {children}
    </p>
  );
}

const COLLECTION_NOTES = {
  Ties: {
    subtitle: "From the boardroom to the banquet",
    highlights: ["Silk & knit weaves", "Classic widths", "Gift-ready boxes"],
  },
  Bags: {
    subtitle: "Carry what matters, beautifully",
    highlights: ["Full-grain leather", "Everyday to travel", "Structured silhouettes"],
  },
};

function Collections() {
  const navigate = useNavigate();
  const [counts, setCounts] = useState({ Ties: 0, Bags: 0 });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const loadCounts = async () => {
      try {
        const { data } = await axios.get(API_ENDPOINTS.ITEMS);
        const items = data?.data || [];
        const tallies = { Ties: 0, Bags: 0 };
        items.forEach((item) => {
          if (tallies[item.category] !== undefined) {
            tallies[item.category] += 1;
          }
        });
        setCounts(tallies);
      } catch {
        /* counts are decorative */
      }
    };
    loadCounts();
  }, []);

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
            className="max-w-3xl"
          >
            <SectionLabel>{SITE.name} · Collections</SectionLabel>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight">
              Two worlds,
              <span className="block italic text-brand mt-1">one wardrobe</span>
            </h1>
            <div className="w-16 h-px bg-accent mt-6 mb-5" />
            <p className="text-muted leading-relaxed text-base sm:text-lg">
              We do not chase trends. We curate ties and bags that age with you —
              pieces you reach for year after year, from Monday morning to Saturday
              night.
            </p>
          </motion.div>
        </div>
      </header>

      {/* ——— Philosophy strip ——— */}
      <section className="border-b border-parchment bg-cream">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 py-10 grid sm:grid-cols-3 gap-8 text-center sm:text-left">
          {[
            { title: "Curated, not crowded", text: "A focused edit — never thousands of SKUs." },
            { title: "Materials first", text: "Silk, wool, and leather chosen for touch and longevity." },
            { title: "Personal touch", text: "Questions on pairing? We are happy to advise." },
          ].map((item, i) => (
            <motion.div
              key={item.title}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              custom={i}
            >
              <Sparkles className="w-4 h-4 text-accent mx-auto sm:mx-0 mb-3" strokeWidth={1.5} />
              <h2 className="font-display text-lg text-ink mb-1">{item.title}</h2>
              <p className="text-sm text-muted">{item.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ——— Collection cards ——— */}
      <section className="py-16 sm:py-24 px-6 sm:px-10 lg:px-14 max-w-7xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="text-center mb-12 sm:mb-16"
        >
          <SectionLabel>Explore by collection</SectionLabel>
          <h2 className="font-display text-3xl sm:text-4xl text-ink font-semibold">
            Choose your chapter
          </h2>
        </motion.div>

        <div className="space-y-10 lg:space-y-14">
          {PRODUCT_CATEGORIES.map((cat, index) => {
            const isBurgundy = cat.accent === "burgundy";
            const notes = COLLECTION_NOTES[cat.slug] || { subtitle: "", highlights: [] };
            const count = counts[cat.slug];

            return (
              <motion.article
                key={cat.slug}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                custom={index}
                className="grid lg:grid-cols-12 gap-0 border border-parchment bg-cream overflow-hidden group"
              >
                <button
                  type="button"
                  onClick={() => navigate(`/products?category=${cat.slug}`)}
                  className={`lg:col-span-7 relative aspect-[4/3] lg:aspect-auto lg:min-h-[420px] overflow-hidden text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-inset ${
                    index % 2 === 1 ? "lg:order-2" : ""
                  }`}
                >
                  <img
                    src={cat.image}
                    alt={cat.label}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.03]"
                  />
                  <div
                    className={`absolute inset-0 ${
                      isBurgundy
                        ? "bg-gradient-to-t lg:bg-gradient-to-r from-burgundy/80 via-burgundy/20 to-transparent"
                        : "bg-gradient-to-t lg:bg-gradient-to-r from-brand/85 via-brand/25 to-transparent"
                    }`}
                  />
                  <div className="absolute bottom-6 left-6 right-6 lg:bottom-10 lg:left-10">
                    <span className="text-cream/80 text-[10px] uppercase tracking-[0.4em]">
                      Collection {cat.number}
                    </span>
                    <p className="font-display text-4xl sm:text-5xl text-cream font-semibold mt-1">
                      {cat.label}
                    </p>
                  </div>
                </button>

                <div
                  className={`lg:col-span-5 flex flex-col justify-center p-8 sm:p-10 lg:p-12 ${
                    index % 2 === 1 ? "lg:order-1" : ""
                  }`}
                >
                  <p className="font-display text-xl text-brand italic mb-3">
                    {notes.subtitle}
                  </p>
                  <p className="text-muted leading-relaxed mb-6">{cat.description}</p>

                  <ul className="space-y-2 mb-8">
                    {notes.highlights.map((line) => (
                      <li
                        key={line}
                        className="text-sm text-ink/80 flex items-center gap-3"
                      >
                        <span className="w-1 h-1 rounded-full bg-accent shrink-0" />
                        {line}
                      </li>
                    ))}
                  </ul>

                  {count > 0 && (
                    <p className="text-[10px] uppercase tracking-[0.3em] text-muted mb-6">
                      {count} {count === 1 ? "piece" : "pieces"} available
                    </p>
                  )}

                  <button
                    type="button"
                    onClick={() => navigate(`/products?category=${cat.slug}`)}
                    className={`inline-flex items-center gap-2 px-8 py-3.5 text-sm uppercase tracking-[0.2em] font-medium transition-colors w-fit ${
                      isBurgundy
                        ? "bg-burgundy text-cream hover:bg-burgundy-light"
                        : "bg-brand text-cream hover:bg-brand-dark"
                    }`}
                  >
                    Shop {cat.label}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* ——— Pairing note ——— */}
      <section className="border-y border-parchment bg-parchment/50">
        <div className="max-w-3xl mx-auto px-6 py-16 sm:py-20 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <SectionLabel>Styling note</SectionLabel>
            <blockquote className="font-display text-2xl sm:text-3xl text-ink leading-snug italic">
              &ldquo;A well-chosen tie and a considered bag speak the same language —
              quiet confidence, never loud logos.&rdquo;
            </blockquote>
            <p className="text-xs text-muted mt-6 uppercase tracking-[0.3em]">
              — The {SITE.name} edit
            </p>
          </motion.div>
        </div>
      </section>

      {/* ——— CTA ——— */}
      <section className="mx-6 sm:mx-10 lg:mx-14 mb-16 sm:mb-20 mt-16">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="relative overflow-hidden bg-brand text-cream px-8 sm:px-14 py-14 sm:py-16 text-center"
        >
          <p className="text-[10px] uppercase tracking-[0.4em] text-accent-light mb-3">
            The full edit
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold max-w-xl mx-auto">
            Not sure where to start?
          </h2>
          <p className="text-cream/80 mt-4 text-sm sm:text-base max-w-md mx-auto">
            Browse every piece in the shop, or write to us for gift ideas and
            pairing advice.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            <button
              type="button"
              onClick={() => navigate("/products")}
              className="bg-cream text-brand px-8 py-3.5 text-sm uppercase tracking-[0.2em] font-medium hover:bg-parchment transition-colors"
            >
              Shop all
            </button>
            <button
              type="button"
              onClick={() => navigate("/contact")}
              className="border border-cream/40 text-cream px-8 py-3.5 text-sm uppercase tracking-[0.2em] font-medium hover:bg-cream/10 transition-colors"
            >
              Ask for advice
            </button>
          </div>
        </motion.div>
      </section>
    </div>
  );
}

export default Collections;
