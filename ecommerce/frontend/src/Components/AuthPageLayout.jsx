import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { SITE } from "../config/site";
import SectionAnimatedBackground from "./SectionAnimatedBackground";
import AuthSidePanel from "./AuthSidePanel";

export const AUTH_INPUT =
  "w-full px-4 py-3.5 bg-cream border border-brand/30 text-ink placeholder:text-muted/60 focus:outline-none focus:border-accent text-sm";

export const AUTH_LABEL =
  "block text-[10px] uppercase tracking-[0.25em] text-muted-dark mb-2";

export const SWAL_BOUTIQUE = {
  background: "#f7f3eb",
  color: "#2a2420",
  confirmButtonColor: "#4a3728",
  cancelButtonColor: "#9a8f84",
  customClass: {
    popup: "border border-parchment shadow-xl",
    confirmButton: "text-xs uppercase tracking-wider",
  },
};

function AuthBrandHeader({ title, subtitle, compact }) {
  return (
    <div className={`shrink-0 text-center lg:text-left ${compact ? "mb-4" : "mb-6"}`}>
      <Link
        to="/"
        className={`inline-block font-display text-ink tracking-tight ${
          compact ? "text-2xl" : "text-3xl"
        }`}
      >
        {SITE.name}
      </Link>
      <p className="text-[10px] uppercase tracking-[0.35em] text-accent-dark font-medium mt-1">
        {SITE.tagline}
      </p>
      <h1
        className={`font-display text-ink mt-3 ${
          compact ? "text-xl sm:text-2xl" : "text-2xl sm:text-3xl"
        }`}
      >
        {title}
      </h1>
      {subtitle && (
        <p className="text-sm text-muted-dark mt-1.5 leading-relaxed line-clamp-2">
          {subtitle}
        </p>
      )}
      <div className="w-12 h-px bg-accent mt-3 mx-auto lg:mx-0" />
    </div>
  );
}

export default function AuthPageLayout({
  title,
  subtitle,
  panelHeadline,
  panelSubhead,
  panelFeatures,
  children,
  footer,
  allowScroll = false,
  compact = false,
}) {
  useEffect(() => {
    const html = document.documentElement;
    const body = document.body;
    const prevHtml = html.style.overflow;
    const prevBody = body.style.overflow;
    html.style.overflow = "hidden";
    body.style.overflow = "hidden";
    return () => {
      html.style.overflow = prevHtml;
      body.style.overflow = prevBody;
    };
  }, []);

  return (
    <div className="h-[100dvh] max-h-[100dvh] flex flex-col lg:flex-row bg-cream text-ink overflow-hidden">
      <div
        className={`relative flex flex-1 flex-col min-h-0 min-w-0 px-5 sm:px-8 py-5 sm:py-6 lg:py-8 overflow-hidden ${
          allowScroll ? "overflow-y-auto overscroll-contain" : ""
        }`}
      >
        <SectionAnimatedBackground variant="cream" />
        <div className="relative z-10 flex flex-col min-h-0 flex-1 w-full max-w-md mx-auto justify-center">
          <AuthBrandHeader title={title} subtitle={subtitle} compact={compact} />
          <div className="border border-parchment bg-cream/90 backdrop-blur-sm p-5 sm:p-6 shadow-sm shrink-0">
            {children}
            {footer && <div className="mt-5 pt-4 border-t border-parchment">{footer}</div>}
          </div>
          <Link
            to="/"
            className="mt-4 shrink-0 inline-flex items-center justify-center lg:justify-start gap-2 text-xs uppercase tracking-[0.2em] text-muted-dark hover:text-brand transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to home
          </Link>
        </div>
      </div>

      <div className="hidden lg:block lg:w-[46%] xl:w-[44%] shrink-0 h-[100dvh] overflow-hidden">
        <AuthSidePanel
          headline={panelHeadline}
          subhead={panelSubhead}
          features={panelFeatures}
        />
      </div>
    </div>
  );
}
