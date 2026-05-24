import { motion, useReducedMotion } from "framer-motion";

const BLOB_EASE = [0.42, 0, 0.58, 1];

/**
 * Animated background for the hero text column only.
 * Kept calm and boutique — no heavy overlays so copy stays readable.
 */
export default function HeroTextBackground() {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return (
      <div
        className="absolute inset-0 pointer-events-none overflow-hidden"
        aria-hidden="true"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-parchment via-cream to-accent-light/15" />
      </div>
    );
  }

  return (
    <div
      className="absolute inset-0 pointer-events-none overflow-hidden"
      aria-hidden="true"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-parchment/90 via-cream to-cream" />

      <div className="hero-weave absolute inset-0" />

      <motion.div
        className="absolute -left-[12%] top-[8%] h-[65%] w-[72%] rounded-full blur-[100px]"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(212, 196, 168, 0.7) 0%, rgba(184, 149, 106, 0.35) 50%, transparent 72%)",
        }}
        animate={{
          x: [0, 32, 8, 0],
          y: [0, -22, 12, 0],
          scale: [1, 1.06, 0.97, 1],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: BLOB_EASE }}
      />
      <motion.div
        className="absolute -right-[8%] bottom-[12%] h-[58%] w-[65%] rounded-full blur-[95px]"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(74, 55, 40, 0.32) 0%, transparent 70%)",
        }}
        animate={{
          x: [0, -28, 18, 0],
          y: [0, 18, -12, 0],
        }}
        transition={{ duration: 24, repeat: Infinity, ease: BLOB_EASE, delay: 2 }}
      />
      <motion.div
        className="absolute left-[18%] bottom-0 h-[48%] w-[52%] rounded-full blur-[88px]"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(237, 230, 218, 0.85) 0%, rgba(184, 149, 106, 0.2) 55%, transparent 78%)",
        }}
        animate={{
          x: [0, 18, -12, 0],
          y: [0, -16, 8, 0],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: BLOB_EASE, delay: 1 }}
      />

      <div className="hero-soft-gleam absolute inset-0" />

      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 600 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <defs>
          <linearGradient id="heroThreadA" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#b8956a" stopOpacity="0" />
            <stop offset="40%" stopColor="#b8956a" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#4a3728" stopOpacity="0.22" />
          </linearGradient>
          <linearGradient id="heroThreadB" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#d4c4a8" stopOpacity="0.12" />
            <stop offset="50%" stopColor="#96784f" stopOpacity="0.38" />
            <stop offset="100%" stopColor="#b8956a" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          className="hero-silk-thread"
          d="M-40 120 C 120 80, 180 280, 90 420 S 40 620, 120 820"
          stroke="url(#heroThreadA)"
          strokeWidth="1.2"
        />
        <path
          className="hero-silk-thread hero-silk-thread--slow"
          d="M 80 -20 C 220 140, 160 340, 240 520 S 320 720, 200 920"
          stroke="url(#heroThreadB)"
          strokeWidth="1"
        />
        <path
          className="hero-silk-thread hero-silk-thread--reverse"
          d="M 420 60 C 300 200, 480 380, 360 560 S 280 780, 400 940"
          stroke="url(#heroThreadA)"
          strokeWidth="0.8"
          opacity="0.55"
        />
      </svg>

      <motion.div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 48% 38% at 45% 48%, rgba(255, 247, 235, 0.45) 0%, transparent 72%)",
        }}
        animate={{
          x: ["-6%", "10%", "-4%", "-6%"],
          y: ["-4%", "6%", "-2%", "-4%"],
        }}
        transition={{ duration: 22, repeat: Infinity, ease: BLOB_EASE }}
      />

      <div className="hero-grain absolute inset-0" />

      <div className="absolute inset-y-0 right-0 w-20 sm:w-28 lg:w-32 bg-gradient-to-l from-cream via-cream/60 to-transparent" />
    </div>
  );
}
