import { useId } from "react";
import { motion, useReducedMotion } from "framer-motion";

const BLOB_EASE = [0.42, 0, 0.58, 1];

const VARIANT_STATIC = {
  cream: "bg-gradient-to-b from-cream via-parchment/20 to-cream",
  parchment: "bg-gradient-to-b from-parchment/70 via-cream to-parchment/50",
  brand: "bg-brand",
  marquee: "bg-parchment/60",
};

const SECTION_MOTES = [
  { left: "8%", top: "15%", size: 3, duration: 12, delay: 0 },
  { left: "85%", top: "20%", size: 2, duration: 15, delay: 1 },
  { left: "72%", top: "65%", size: 3, duration: 14, delay: 2 },
  { left: "20%", top: "75%", size: 2, duration: 18, delay: 0.5 },
  { left: "50%", top: "40%", size: 2, duration: 16, delay: 3 },
  { left: "35%", top: "25%", size: 3, duration: 13, delay: 1.5 },
  { left: "92%", top: "45%", size: 2, duration: 17, delay: 2.5 },
  { left: "12%", top: "55%", size: 2, duration: 19, delay: 4 },
];

const CTA_STARS = [
  { left: "6%", top: "12%", size: 3, delay: 0, duration: 2.2 },
  { left: "18%", top: "28%", size: 2, delay: 0.4, duration: 1.8 },
  { left: "32%", top: "8%", size: 4, delay: 0.8, duration: 2.6 },
  { left: "45%", top: "22%", size: 2, delay: 1.2, duration: 2 },
  { left: "58%", top: "15%", size: 3, delay: 0.2, duration: 2.4 },
  { left: "72%", top: "35%", size: 2, delay: 1.6, duration: 1.9 },
  { left: "88%", top: "18%", size: 3, delay: 0.6, duration: 2.1 },
  { left: "94%", top: "42%", size: 2, delay: 1, duration: 2.3 },
  { left: "8%", top: "58%", size: 2, delay: 1.4, duration: 2 },
  { left: "22%", top: "72%", size: 3, delay: 0.3, duration: 2.5 },
  { left: "38%", top: "65%", size: 2, delay: 1.8, duration: 1.7 },
  { left: "52%", top: "78%", size: 4, delay: 0.7, duration: 2.8 },
  { left: "65%", top: "55%", size: 2, delay: 1.1, duration: 2.2 },
  { left: "78%", top: "68%", size: 3, delay: 0.5, duration: 2.4 },
  { left: "90%", top: "82%", size: 2, delay: 1.5, duration: 1.9 },
  { left: "48%", top: "48%", size: 2, delay: 2, duration: 2.1 },
  { left: "15%", top: "38%", size: 2, delay: 2.2, duration: 2.3 },
  { left: "82%", top: "8%", size: 2, delay: 0.9, duration: 2 },
  { left: "28%", top: "88%", size: 3, delay: 1.3, duration: 2.6 },
  { left: "62%", top: "38%", size: 2, delay: 0.15, duration: 1.85 },
  { left: "4%", top: "85%", size: 2, delay: 1.7, duration: 2.15 },
  { left: "96%", top: "62%", size: 3, delay: 0.55, duration: 2.35 },
  { left: "42%", top: "32%", size: 2, delay: 1.95, duration: 1.95 },
  { left: "55%", top: "88%", size: 2, delay: 0.25, duration: 2.05 },
];

function FloatingMotes({ motes, glow = "accent" }) {
  const shadow =
    glow === "cream"
      ? "shadow-[0_0_16px_rgba(247,243,235,0.5)]"
      : "shadow-[0_0_14px_rgba(184,149,106,0.45)]";
  const bg = glow === "cream" ? "bg-cream/90" : "bg-accent/80";

  return motes.map((mote, i) => (
    <motion.span
      key={i}
      className={`absolute rounded-full ${bg} ${shadow}`}
      style={{
        left: mote.left,
        top: mote.top,
        width: mote.size,
        height: mote.size,
      }}
      animate={{
        y: [0, -20, 12, 0],
        x: [0, 14, -8, 0],
        opacity: [0.2, 0.65, 0.35, 0.2],
        scale: [0.8, 1.2, 0.9, 0.8],
      }}
      transition={{
        duration: mote.duration,
        repeat: Infinity,
        delay: mote.delay,
        ease: "easeInOut",
      }}
    />
  ));
}

function SprinklingStars() {
  return CTA_STARS.map((star, i) => (
    <motion.span
      key={i}
      className="cta-star absolute"
      style={{
        left: star.left,
        top: star.top,
        width: star.size,
        height: star.size,
      }}
      animate={{
        opacity: [0.15, 0.95, 0.25, 0.7, 0.15],
        scale: [0.5, 1.2, 0.7, 1, 0.5],
        rotate: [0, 45, 90, 135, 180],
      }}
      transition={{
        duration: star.duration,
        repeat: Infinity,
        delay: star.delay,
        ease: "easeInOut",
      }}
    />
  ));
}

function SectionThreads({ threadGradientId, isParchment }) {
  const opacity = isParchment ? "0.4" : "0.32";
  return (
    <svg
      className="absolute inset-0 h-full w-full"
      viewBox="0 0 800 500"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
    >
      <defs>
        <linearGradient id={threadGradientId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#b8956a" stopOpacity="0" />
          <stop offset="50%" stopColor="#b8956a" stopOpacity={opacity} />
          <stop offset="100%" stopColor="#4a3728" stopOpacity="0.15" />
        </linearGradient>
      </defs>
      <path
        className={`section-silk-thread ${isParchment ? "section-silk-thread--slow" : ""}`}
        d="M-50 80 C 200 40, 300 200, 150 320 S 50 380, 200 420"
        stroke={`url(#${threadGradientId})`}
        strokeWidth="1.1"
      />
      <path
        className="section-silk-thread section-silk-thread--reverse"
        d="M 750 50 C 550 150, 650 280, 500 350"
        stroke={`url(#${threadGradientId})`}
        strokeWidth="0.85"
        opacity="0.55"
      />
      <path
        className="section-silk-thread section-silk-thread--delay"
        d="M 400 500 C 500 350, 350 200, 450 80 S 600 20, 700 120"
        stroke={`url(#${threadGradientId})`}
        strokeWidth="0.7"
        opacity="0.4"
      />
      <path
        className="section-silk-thread section-silk-thread--slow section-silk-thread--reverse"
        d="M 100 0 C 180 120, 80 220, 200 300"
        stroke={`url(#${threadGradientId})`}
        strokeWidth="0.65"
        opacity="0.35"
      />
    </svg>
  );
}

/**
 * @param {"cream" | "parchment" | "brand" | "marquee"} variant
 */
export default function SectionAnimatedBackground({ variant = "cream", className = "" }) {
  const reduceMotion = useReducedMotion();
  const threadGradientId = `sectionThread-${useId().replace(/:/g, "")}`;

  if (reduceMotion) {
    return (
      <div
        className={`absolute inset-0 pointer-events-none ${VARIANT_STATIC[variant]} ${className}`}
        aria-hidden="true"
      />
    );
  }

  if (variant === "marquee") {
    return (
      <div
        className={`absolute inset-0 pointer-events-none overflow-hidden ${className}`}
        aria-hidden="true"
      >
        <div className="absolute inset-0 bg-parchment/60" />
        <div className="section-weave section-weave--light absolute inset-0" />
        <div className="section-weave section-weave--diag absolute inset-0" />
        <div className="section-marquee-shine absolute inset-0" />
        <div className="section-marquee-shine section-marquee-shine--alt absolute inset-0" />
        <FloatingMotes
          motes={SECTION_MOTES.slice(0, 4).map((m) => ({
            ...m,
            top: `${15 + parseInt(m.top, 10) % 50}%`,
          }))}
        />
      </div>
    );
  }

  if (variant === "brand") {
    return (
      <div
        className={`absolute inset-0 pointer-events-none overflow-hidden ${className}`}
        aria-hidden="true"
      >
        <motion.div
          className="absolute -left-[20%] top-[-30%] h-[85%] w-[75%] rounded-full blur-[100px]"
          style={{
            background:
              "radial-gradient(ellipse, rgba(212, 196, 168, 0.35) 0%, transparent 70%)",
          }}
          animate={{
            x: [0, 45, 10, 0],
            y: [0, 35, 5, 0],
            opacity: [0.45, 0.8, 0.5, 0.45],
          }}
          transition={{ duration: 16, repeat: Infinity, ease: BLOB_EASE }}
        />
        <motion.div
          className="absolute -right-[15%] bottom-[-25%] h-[75%] w-[65%] rounded-full blur-[95px]"
          style={{
            background:
              "radial-gradient(ellipse, rgba(247, 243, 235, 0.18) 0%, transparent 65%)",
          }}
          animate={{
            x: [0, -40, 15, 0],
            y: [0, -20, 10, 0],
            opacity: [0.35, 0.65, 0.4, 0.35],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: BLOB_EASE, delay: 2 }}
        />
        <motion.div
          className="absolute left-[25%] top-[20%] h-[50%] w-[50%] rounded-full blur-[80px]"
          style={{
            background:
              "radial-gradient(circle, rgba(184, 149, 106, 0.2) 0%, transparent 70%)",
          }}
          animate={{ scale: [1, 1.15, 0.95, 1], opacity: [0.3, 0.55, 0.35, 0.3] }}
          transition={{ duration: 12, repeat: Infinity, ease: BLOB_EASE, delay: 1 }}
        />

        <div className="section-brand-gleam absolute inset-0" />
        <div className="section-brand-gleam section-brand-gleam--alt absolute inset-0" />
        <div className="section-weave section-weave--on-dark absolute inset-0" />

        <SprinklingStars />

        <svg
          className="absolute inset-0 h-full w-full opacity-60"
          viewBox="0 0 800 300"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
        >
          <defs>
            <linearGradient id={`${threadGradientId}-cta`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#f7f3eb" stopOpacity="0" />
              <stop offset="50%" stopColor="#d4c4a8" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#f7f3eb" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            className="section-silk-thread section-silk-thread--on-dark"
            d="M-20 150 C 200 80, 400 220, 600 120 S 750 200, 820 150"
            stroke={`url(#${threadGradientId}-cta)`}
            strokeWidth="0.8"
          />
        </svg>
      </div>
    );
  }

  const isParchment = variant === "parchment";

  return (
    <div
      className={`absolute inset-0 pointer-events-none overflow-hidden ${className}`}
      aria-hidden="true"
    >
      <div
        className={`absolute inset-0 ${
          isParchment
            ? "bg-gradient-to-b from-parchment/85 via-cream to-parchment/50"
            : "bg-gradient-to-b from-cream via-parchment/30 to-cream"
        }`}
      />

      <div
        className={`section-weave absolute inset-0 ${
          isParchment ? "section-weave--parchment" : ""
        }`}
      />
      <div className="section-weave section-weave--diag absolute inset-0" />

      <motion.div
        className="absolute -left-[10%] top-[8%] h-[52%] w-[58%] rounded-full blur-[90px]"
        style={{
          background: isParchment
            ? "radial-gradient(ellipse, rgba(184, 149, 106, 0.45) 0%, transparent 70%)"
            : "radial-gradient(ellipse, rgba(212, 196, 168, 0.55) 0%, transparent 68%)",
        }}
        animate={{
          x: [0, 28, -12, 0],
          y: [0, -20, 12, 0],
          scale: [1, 1.08, 0.96, 1],
        }}
        transition={{ duration: isParchment ? 20 : 24, repeat: Infinity, ease: BLOB_EASE }}
      />
      <motion.div
        className="absolute right-[-8%] bottom-[8%] h-[48%] w-[52%] rounded-full blur-[85px]"
        style={{
          background:
            "radial-gradient(ellipse, rgba(74, 55, 40, 0.28) 0%, transparent 68%)",
        }}
        animate={{
          x: [0, -25, 18, 0],
          y: [0, 18, -10, 0],
        }}
        transition={{
          duration: isParchment ? 26 : 30,
          repeat: Infinity,
          ease: BLOB_EASE,
          delay: 1.5,
        }}
      />
      <motion.div
        className="absolute left-[25%] top-[35%] h-[38%] w-[42%] rounded-full blur-[75px]"
        style={{
          background:
            "radial-gradient(circle, rgba(237, 230, 218, 0.7) 0%, transparent 72%)",
        }}
        animate={{
          opacity: [0.4, 0.75, 0.45, 0.4],
          scale: [1, 1.12, 0.94, 1],
        }}
        transition={{ duration: 13, repeat: Infinity, ease: BLOB_EASE, delay: 0.8 }}
      />
      {isParchment && (
        <motion.div
          className="absolute top-[5%] right-[10%] h-[35%] w-[40%] rounded-full blur-[70px]"
          style={{
            background:
              "radial-gradient(ellipse, rgba(107, 61, 61, 0.12) 0%, transparent 70%)",
          }}
          animate={{ opacity: [0.25, 0.5, 0.3, 0.25] }}
          transition={{ duration: 15, repeat: Infinity, ease: BLOB_EASE, delay: 2 }}
        />
      )}

      <div className={`section-soft-gleam absolute inset-0 ${isParchment ? "section-soft-gleam--slow" : ""}`} />
      <div className="section-soft-gleam section-soft-gleam--alt absolute inset-0" />

      <SectionThreads threadGradientId={threadGradientId} isParchment={isParchment} />

      <FloatingMotes motes={SECTION_MOTES} />

      <motion.div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 55% 45% at 50% 50%, rgba(255, 247, 235, 0.35) 0%, transparent 70%)",
        }}
        animate={{
          x: ["-5%", "8%", "-3%", "-5%"],
          y: ["-3%", "5%", "-2%", "-3%"],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: BLOB_EASE }}
      />

      <div className="section-grain absolute inset-0" />
    </div>
  );
}
