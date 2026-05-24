import React, { useState, useEffect } from "react";
import { useAuth } from "../AuthContext";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { API_ENDPOINTS } from "../config/api";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import HeroTextBackground from "../Components/HeroTextBackground";
import SectionAnimatedBackground from "../Components/SectionAnimatedBackground";
import {
  SITE,
  PRODUCT_CATEGORIES,
  HERO_IMAGE,
  WHY_CHOOSE,
} from "../config/site";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] },
  }),
};

const MARQUEE_ITEMS = [
  "Silk & wool ties",
  "Full-grain leather",
  "Small-batch curation",
  "Amman · Jordan",
  "Gift-ready packaging",
];

function SectionLabel({ children }) {
  return (
    <p className="text-[11px] uppercase tracking-[0.35em] text-accent-dark font-medium mb-3">
      {children}
    </p>
  );
}

function ProductCard({ product, onOpen, index }) {
  return (
    <motion.article
      custom={index}
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-40px" }}
      className="group cursor-pointer"
      onClick={() => onOpen(product._id)}
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-parchment mb-4">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <span className="absolute bottom-4 left-4 right-4 text-cream text-sm font-medium opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 flex items-center justify-between">
          View piece
          <ArrowRight className="w-4 h-4" />
        </span>
        {product.category && (
          <span className="absolute top-4 left-4 px-2.5 py-1 bg-cream/95 text-ink text-[10px] uppercase tracking-widest">
            {product.category}
          </span>
        )}
      </div>
      <h3 className="font-display text-xl text-ink group-hover:text-brand transition-colors line-clamp-1">
        {product.name}
      </h3>
      <p className="text-sm text-muted mt-1 line-clamp-2">{product.description}</p>
      <p className="mt-2 text-brand font-medium tracking-wide">
        {SITE.currency} {product.pricePerUnit ?? product.price}
      </p>
    </motion.article>
  );
}

function Home() {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!loading && user?.role === "admin") {
      navigate("/admin");
    }
  }, [user, loading, navigate]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get(API_ENDPOINTS.ITEMS, {
          withCredentials: true,
        });
        if (response.data?.data) {
          setFeaturedProducts(response.data.data.slice(0, 8));
        } else {
          setError("No products found");
        }
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load products");
      } finally {
        setLoadingProducts(false);
      }
    };
    fetchProducts();
  }, []);

  const openProduct = (id) => navigate(`/products/${id}`);

  return (
    <div className="bg-cream text-ink overflow-x-hidden">
      {/* ——— Hero: editorial split ——— */}
      <section className="relative min-h-[calc(100vh-5rem)] lg:min-h-[92vh] grid lg:grid-cols-2">
        <div className="relative flex flex-col justify-center px-6 sm:px-10 lg:px-14 py-16 lg:py-24 order-2 lg:order-1 border-b lg:border-b-0 lg:border-r border-parchment overflow-hidden">
          <HeroTextBackground />
          <motion.div
            className="relative z-10"
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            custom={0}
          >
            <SectionLabel>Est. boutique · {SITE.tagline}</SectionLabel>
            <h1 className="font-display text-[2.75rem] sm:text-5xl lg:text-[3.5rem] xl:text-6xl leading-[1.05] text-ink font-semibold tracking-tight">
              The art of
              <span className="block italic text-brand mt-1">dressing well</span>
              <span className="block text-ink/90 text-[0.92em] mt-2 font-normal">
                begins with the details.
              </span>
            </h1>
            <div className="w-16 h-px bg-accent my-8" />
            <p className="text-muted max-w-md text-base sm:text-lg leading-relaxed">
              {SITE.description}
            </p>
            <div className="flex flex-wrap gap-4 mt-10">
              <button
                type="button"
                onClick={() => navigate("/products")}
                className="inline-flex items-center gap-2 bg-brand text-cream px-8 py-3.5 text-sm uppercase tracking-[0.2em] font-medium hover:bg-brand-dark transition-colors"
              >
                Explore shop
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => navigate("/collections")}
                className="inline-flex items-center gap-2 border border-brand/30 text-brand px-8 py-3.5 text-sm uppercase tracking-[0.2em] font-medium hover:bg-parchment transition-colors"
              >
                Collections
              </button>
            </div>
          </motion.div>
        </div>

        <div className="relative order-1 lg:order-2 min-h-[50vh] lg:min-h-full">
          <img
            src={HERO_IMAGE}
            alt="Curated ties and leather bags"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-l from-cream/20 via-ink/10 to-ink/40 lg:from-cream lg:via-transparent lg:to-transparent" />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="absolute bottom-8 left-6 right-6 lg:left-10 lg:right-auto lg:max-w-xs bg-cream/95 backdrop-blur-sm border border-parchment p-5 shadow-lg"
          >
            <p className="font-display text-2xl text-ink leading-snug italic">
              &ldquo;Less clutter. More character.&rdquo;
            </p>
            <p className="text-xs text-muted mt-2 uppercase tracking-widest">
              — {SITE.name} philosophy
            </p>
          </motion.div>
        </div>
      </section>

      {/* ——— Marquee ——— */}
      <div className="relative border-y border-parchment py-4 overflow-hidden">
        <SectionAnimatedBackground variant="marquee" />
        <div className="relative z-10 flex animate-[marquee_28s_linear_infinite] whitespace-nowrap gap-12">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <span
              key={`${item}-${i}`}
              className="text-xs uppercase tracking-[0.3em] text-muted flex items-center gap-12 shrink-0"
            >
              {item}
              <span className="text-accent">◆</span>
            </span>
          ))}
        </div>
      </div>

      {/* ——— Collections ——— */}
      <section className="relative py-20 sm:py-28 overflow-hidden">
        <SectionAnimatedBackground variant="cream" />
        <div className="relative z-10 px-6 sm:px-10 lg:px-14 max-w-7xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <SectionLabel>Two worlds, one wardrobe</SectionLabel>
          <h2 className="font-display text-4xl sm:text-5xl text-ink font-semibold">
            Curated collections
          </h2>
          <p className="text-muted mt-4 leading-relaxed">
            Whether you are knotting silk for the boardroom or reaching for leather
            on a weekend away — every piece is chosen to last beyond the season.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-10">
          {PRODUCT_CATEGORIES.map((cat, index) => (
            <motion.button
              key={cat.slug}
              type="button"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              custom={index}
              onClick={() => navigate(`/products?category=${cat.slug}`)}
              className="group relative text-left overflow-hidden aspect-[4/5] sm:aspect-[5/6] focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <img
                src={cat.image}
                alt={cat.label}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
              />
              <div
                className={`absolute inset-0 ${
                  cat.accent === "burgundy"
                    ? "bg-gradient-to-t from-burgundy/85 via-burgundy/25 to-transparent"
                    : "bg-gradient-to-t from-brand/90 via-brand/30 to-transparent"
                }`}
              />
              <div className="absolute inset-0 p-8 sm:p-10 flex flex-col justify-end">
                <span className="text-cream/80 text-[10px] uppercase tracking-[0.4em] mb-2">
                  Collection {cat.number}
                </span>
                <h3 className="font-display text-4xl sm:text-5xl text-cream font-semibold">
                  {cat.label}
                </h3>
                <p className="text-cream/85 mt-3 max-w-sm text-sm leading-relaxed line-clamp-2 sm:line-clamp-none">
                  {cat.description}
                </p>
                <span className="mt-6 inline-flex items-center gap-2 text-cream text-xs uppercase tracking-[0.25em] group-hover:gap-3 transition-all">
                  {cat.cta}
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </motion.button>
          ))}
        </div>
        </div>
      </section>

      {/* ——— Featured products ——— */}
      <section className="relative py-20 sm:py-28 border-y border-parchment overflow-hidden">
        <SectionAnimatedBackground variant="parchment" />
        <div className="relative z-10 px-6 sm:px-10 lg:px-14 max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-12">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
            >
              <SectionLabel>New & notable</SectionLabel>
              <h2 className="font-display text-4xl sm:text-5xl text-ink font-semibold">
                The edit
              </h2>
            </motion.div>
            <motion.button
              type="button"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              custom={1}
              onClick={() => navigate("/products")}
              className="self-start sm:self-auto text-sm uppercase tracking-[0.2em] text-brand border-b border-brand pb-0.5 hover:text-brand-dark transition-colors"
            >
              View all pieces
            </motion.button>
          </div>

          {loadingProducts ? (
            <div className="flex justify-center py-24">
              <div className="h-10 w-10 border-2 border-parchment border-t-brand rounded-full animate-spin" />
            </div>
          ) : error ? (
            <p className="text-center text-burgundy py-16 bg-cream border border-parchment">
              {error}
            </p>
          ) : featuredProducts.length === 0 ? (
            <p className="text-center text-muted py-16 font-display text-2xl">
              Our rails are being dressed — check back shortly.
            </p>
          ) : (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-10 sm:gap-x-8 sm:gap-y-12">
              {featuredProducts.map((product, index) => (
                <ProductCard
                  key={product._id}
                  product={product}
                  index={index}
                  onOpen={openProduct}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ——— Philosophy ——— */}
      <section className="relative py-20 sm:py-28 overflow-hidden">
        <SectionAnimatedBackground variant="cream" />
        <div className="relative z-10 px-6 sm:px-10 lg:px-14 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <motion.div
            className="lg:col-span-5"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <SectionLabel>Why {SITE.name}</SectionLabel>
            <h2 className="font-display text-4xl sm:text-5xl text-ink font-semibold leading-tight">
              A niche house for people who care how they present.
            </h2>
            <p className="text-muted mt-6 leading-relaxed">
              We are not a marketplace of thousands of SKUs. We are a small,
              intentional selection — the kind of shop where the owner would tell
              you which tie works with your navy suit.
            </p>
            <button
              type="button"
              onClick={() => navigate("/collections")}
              className="mt-8 inline-flex items-center gap-2 text-sm uppercase tracking-[0.2em] text-brand hover:text-brand-dark transition-colors"
            >
              View collections
              <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>

          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-6">
            {WHY_CHOOSE.map((item, index) => (
              <motion.div
                key={item.title}
                custom={index}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="border border-parchment bg-cream p-6 sm:p-7 hover:border-accent/40 transition-colors"
              >
                <Sparkles className="w-4 h-4 text-accent mb-4" strokeWidth={1.5} />
                <h3 className="font-display text-xl text-ink mb-2">{item.title}</h3>
                <p className="text-sm text-muted leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
        </div>
      </section>

      {/* ——— CTA ——— */}
      <section className="mx-6 sm:mx-10 lg:mx-14 mb-16 sm:mb-20">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="relative overflow-hidden bg-brand text-cream px-8 sm:px-14 py-16 sm:py-20 text-center"
        >
          <SectionAnimatedBackground variant="brand" />
          <p className="relative z-10 text-[10px] uppercase tracking-[0.4em] text-accent-light mb-4">
            Personal service
          </p>
          <h2 className="relative z-10 font-display text-3xl sm:text-4xl lg:text-5xl font-semibold max-w-2xl mx-auto leading-tight">
            Need help choosing a tie or a carry piece?
          </h2>
          <p className="relative z-10 text-cream/80 mt-4 max-w-lg mx-auto text-sm sm:text-base">
            Write to us for styling advice, gift wrapping, or wholesale enquiries.
          </p>
          <div className="relative z-10 flex flex-wrap justify-center gap-4 mt-10">
            <button
              type="button"
              onClick={() => navigate("/products")}
              className="bg-cream text-brand px-8 py-3.5 text-sm uppercase tracking-[0.2em] font-medium hover:bg-parchment transition-colors"
            >
              Shop the edit
            </button>
            <button
              type="button"
              onClick={() => navigate("/contact")}
              className="border border-cream/40 text-cream px-8 py-3.5 text-sm uppercase tracking-[0.2em] font-medium hover:bg-cream/10 transition-colors"
            >
              Contact us
            </button>
          </div>
        </motion.div>
      </section>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}

export default Home;
