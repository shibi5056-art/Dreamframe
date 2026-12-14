"use client";

interface BrandLogo {
  name: string;
  glyph: "prism" | "orbit" | "aperture" | "monolith" | "spark" | "wave" | "frame" | "hex" | "rings" | "nova" | "grid" | "lens";
}

const TOP_ROW_LOGOS: BrandLogo[] = [
  { name: "AETHERIA", glyph: "prism" },
  { name: "LUMEN LABS", glyph: "orbit" },
  { name: "MONOLITH", glyph: "monolith" },
  { name: "KROMA", glyph: "aperture" },
  { name: "SYNTHESIS", glyph: "spark" },
  { name: "NEBULA AI", glyph: "nova" },
];

const BOTTOM_ROW_LOGOS: BrandLogo[] = [
  { name: "VORTEX STUDIO", glyph: "rings" },
  { name: "PRISM", glyph: "hex" },
  { name: "OBSIDIAN", glyph: "frame" },
  { name: "SOLARIS", glyph: "wave" },
  { name: "KINETIC", glyph: "grid" },
  { name: "VERGE LABS", glyph: "lens" },
];

function LogoGlyph({ type }: { type: BrandLogo["glyph"] }) {
  const common = "h-4 w-4 text-purple-300/90 transition-colors duration-300 group-hover:text-pink-300";

  switch (type) {
    case "prism":
      return (
        <svg viewBox="0 0 20 20" fill="none" className={common} aria-hidden="true">
          <path d="M10 2.5L17.5 16H2.5L10 2.5Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M10 2.5V16" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.2" />
        </svg>
      );
    case "orbit":
      return (
        <svg viewBox="0 0 20 20" fill="none" className={common} aria-hidden="true">
          <circle cx="10" cy="10" r="3" fill="currentColor" fillOpacity="0.85" />
          <ellipse cx="10" cy="10" rx="8" ry="3.5" transform="rotate(-28 10 10)" stroke="currentColor" strokeWidth="1.3" />
        </svg>
      );
    case "monolith":
      return (
        <svg viewBox="0 0 20 20" fill="none" className={common} aria-hidden="true">
          <rect x="4" y="2.5" width="5" height="15" rx="1.5" stroke="currentColor" strokeWidth="1.4" />
          <rect x="11" y="6" width="5" height="11.5" rx="1.5" fill="currentColor" fillOpacity="0.35" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      );
    case "aperture":
      return (
        <svg viewBox="0 0 20 20" fill="none" className={common} aria-hidden="true">
          <circle cx="10" cy="10" r="7" stroke="currentColor" strokeWidth="1.4" />
          <circle cx="10" cy="10" r="2.5" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      );
    case "spark":
      return (
        <svg viewBox="0 0 20 20" fill="none" className={common} aria-hidden="true">
          <path d="M10 2L12.1 7.9L18 10L12.1 12.1L10 18L7.9 12.1L2 10L7.9 7.9L10 2Z" stroke="currentColor" strokeWidth="1.35" strokeLinejoin="round" />
        </svg>
      );
    case "nova":
      return (
        <svg viewBox="0 0 20 20" fill="none" className={common} aria-hidden="true">
          <path d="M10 3V17M3 10H17M5.2 5.2L14.8 14.8M14.8 5.2L5.2 14.8" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" />
        </svg>
      );
    case "rings":
      return (
        <svg viewBox="0 0 20 20" fill="none" className={common} aria-hidden="true">
          <circle cx="8" cy="10" r="4.8" stroke="currentColor" strokeWidth="1.35" />
          <circle cx="12" cy="10" r="4.8" stroke="currentColor" strokeOpacity="0.6" strokeWidth="1.35" />
        </svg>
      );
    case "hex":
      return (
        <svg viewBox="0 0 20 20" fill="none" className={common} aria-hidden="true">
          <path d="M10 2.2L16.8 6.1V13.9L10 17.8L3.2 13.9V6.1L10 2.2Z" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      );
    case "frame":
      return (
        <svg viewBox="0 0 20 20" fill="none" className={common} aria-hidden="true">
          <rect x="3" y="3" width="14" height="14" rx="3.5" stroke="currentColor" strokeWidth="1.4" />
          <circle cx="13" cy="7" r="1.5" fill="currentColor" />
        </svg>
      );
    case "wave":
      return (
        <svg viewBox="0 0 20 20" fill="none" className={common} aria-hidden="true">
          <path d="M2.5 11.5C4.5 7 7 7 9 11.5C11 16 13.5 16 17.5 8.5" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" />
        </svg>
      );
    case "grid":
      return (
        <svg viewBox="0 0 20 20" fill="none" className={common} aria-hidden="true">
          <rect x="3.5" y="3.5" width="5" height="5" rx="1.2" stroke="currentColor" strokeWidth="1.35" />
          <rect x="11.5" y="3.5" width="5" height="5" rx="1.2" stroke="currentColor" strokeWidth="1.35" />
          <rect x="3.5" y="11.5" width="5" height="5" rx="1.2" stroke="currentColor" strokeWidth="1.35" />
          <rect x="11.5" y="11.5" width="5" height="5" rx="1.2" fill="currentColor" fillOpacity="0.4" stroke="currentColor" strokeWidth="1.35" />
        </svg>
      );
    case "lens":
      return (
        <svg viewBox="0 0 20 20" fill="none" className={common} aria-hidden="true">
          <path d="M10 3C13.866 3 17 6.13401 17 10C17 13.866 13.866 17 10 17" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M10 17C6.13401 17 3 13.866 3 10C3 6.13401 6.13401 3 10 3" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.4" strokeLinecap="round" />
          <circle cx="10" cy="10" r="2.2" fill="currentColor" />
        </svg>
      );
  }
}

function LogoPill({ item }: { item: BrandLogo }) {
  return (
    <div className="group inline-flex shrink-0 items-center gap-3 rounded-full border border-white/[0.08] bg-gradient-to-b from-white/[0.045] to-white/[0.015] px-5 py-2.5 backdrop-blur-md shadow-[0_0_24px_rgba(139,92,246,0.06)] transition-all duration-300 hover:border-purple-400/30 hover:shadow-[0_0_28px_rgba(192,132,252,0.18)]">
      <LogoGlyph type={item.glyph} />
      <span className="text-[12px] sm:text-[13px] font-medium tracking-[0.16em] text-white/75 transition-colors duration-300 group-hover:text-white whitespace-nowrap">
        {item.name}
      </span>
    </div>
  );
}

export default function LogoCarouselSection() {
  return (
    <section
      aria-label="Trusted creative studios"
      className="relative w-full overflow-hidden bg-[#04030a] py-16 sm:py-20 lg:py-24"
    >
      {/* Subtle cosmic top transition & soft purple/pink glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 65% 55% at 50% 50%, rgba(124, 58, 237, 0.12) 0%, rgba(236, 72, 153, 0.05) 45%, transparent 78%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-purple-400/20 to-transparent"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <p className="text-center text-[11px] font-normal uppercase tracking-[0.22em] text-white/45">
          Powering visual pipelines for next-gen studios
        </p>
      </div>

      {/* Masked dual-row infinite marquee */}
      <div
        className="relative z-10 mt-8 sm:mt-10 space-y-4 sm:space-y-5"
        style={{
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%)",
          maskImage:
            "linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%)",
        }}
      >
        {/* Row 1: Right -> Left */}
        <div className="group/row overflow-hidden">
          <div className="animate-marquee-rtl flex w-max group-hover/row:[animation-play-state:paused]">
            {[0, 1].map((dup) => (
              <div
                key={`top-${dup}`}
                aria-hidden={dup === 1}
                className="flex shrink-0 items-center gap-6 sm:gap-9 lg:gap-12 pr-6 sm:pr-9 lg:pr-12"
              >
                {TOP_ROW_LOGOS.map((item) => (
                  <LogoPill key={`top-${dup}-${item.name}`} item={item} />
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Row 2: Left -> Right with staggered spacing */}
        <div className="group/row overflow-hidden">
          <div className="animate-marquee-ltr flex w-max group-hover/row:[animation-play-state:paused]">
            {[0, 1].map((dup) => (
              <div
                key={`bottom-${dup}`}
                aria-hidden={dup === 1}
                className="flex shrink-0 items-center gap-8 sm:gap-11 lg:gap-14 pr-8 sm:pr-11 lg:pr-14"
              >
                {BOTTOM_ROW_LOGOS.map((item) => (
                  <LogoPill key={`bottom-${dup}-${item.name}`} item={item} />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
