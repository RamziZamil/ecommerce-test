import { Check } from "lucide-react";
import { SITE, HERO_IMAGE } from "../config/site";

export default function AuthSidePanel({ headline, subhead, features }) {
  return (
    <div className="relative w-full h-full min-h-[40vh] lg:min-h-screen overflow-hidden">
      <img
        src={HERO_IMAGE}
        alt="ThreadLine boutique"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-br from-ink/80 via-brand/45 to-ink/75" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,rgba(184,149,106,0.25)_0%,transparent_55%)]" />

      <div className="relative z-10 flex flex-col justify-center h-full p-10 xl:p-14">
        <p className="text-[10px] uppercase tracking-[0.35em] text-accent-light font-medium mb-4">
          {SITE.name} · {SITE.tagline}
        </p>
        <h2 className="font-display text-4xl xl:text-5xl text-cream font-semibold leading-[1.1]">
          {headline}
        </h2>
        <p className="text-cream/85 mt-4 text-base leading-relaxed max-w-md">{subhead}</p>

        <ul className="mt-10 space-y-4">
          {features.map((item) => (
            <li key={item} className="flex items-start gap-3 text-cream/90 text-sm">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border border-accent/50 bg-accent/20">
                <Check className="w-3 h-3 text-accent-light" strokeWidth={2} />
              </span>
              {item}
            </li>
          ))}
        </ul>

        <div className="w-16 h-px bg-accent mt-10" />
        <p className="font-display text-lg text-cream/70 italic mt-6">
          &ldquo;Less clutter. More character.&rdquo;
        </p>
      </div>
    </div>
  );
}
