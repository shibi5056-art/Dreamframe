"use client";

import type { MouseEvent } from "react";

const NAVIGATION_LINKS = [
  { label: "About", target: 'section[aria-label="Dreamframe capabilities"]' },
  { label: "Prompt Studio", target: "top" },
  { label: "3D Creator", target: 'section[aria-label="3D Model Creator"]' },
  { label: "Showcase", target: 'section[aria-label="Dreamframe capabilities"]' },
  { label: "Partners", target: 'section[aria-label="Trusted partners"]' },
  { label: "FAQ", target: 'section[aria-label="Site footer"]' },
] as const;

const EXPLORE_LINKS = [
  { label: "All Releases", target: 'section[aria-label="Dreamframe capabilities"]' },
  { label: "For Studios", target: 'section[aria-label="3D Model Creator"]' },
  { label: "In Practice", target: "top" },
] as const;

const LEGAL_LINKS = [
  { label: "PRIVACY POLICY", href: "#privacy" },
  { label: "TERMS OF SERVICE", href: "#terms" },
  { label: "COOKIE SETTINGS", href: "#cookies" },
] as const;

export default function FooterSection() {
  const handleSmoothNavigate = (
    e: MouseEvent<HTMLAnchorElement>,
    target: string
  ) => {
    e.preventDefault();
    if (target === "top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const el = document.querySelector(target);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <footer
      aria-label="Site footer"
      className="relative w-full overflow-hidden bg-black text-white"
    >
      {/* Atmospheric bottom-left vivid magenta/violet radial glow blending into pitch black */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: [
            "radial-gradient(ellipse 52% 68% at 10% 96%, rgba(255, 68, 242, 0.96) 0%, rgba(232, 24, 228, 0.8) 24%, rgba(146, 14, 182, 0.46) 50%, rgba(48, 6, 70, 0.16) 72%, rgba(0, 0, 0, 0) 88%)",
            "radial-gradient(ellipse 74% 38% at 40% 104%, rgba(244, 28, 226, 0.85) 0%, rgba(178, 16, 188, 0.44) 46%, rgba(0, 0, 0, 0) 82%)",
            "radial-gradient(ellipse 42% 66% at 0% 38%, rgba(148, 20, 190, 0.48) 0%, rgba(72, 10, 108, 0.22) 45%, rgba(0, 0, 0, 0) 78%)",
          ].join(", "),
        }}
      />

      {/* Soft top edge blend so section transitions cleanly from black/dark canvas above */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-black via-black/50 to-transparent"
      />

      <div className="relative z-10 mx-auto flex min-h-[520px] w-full max-w-[1360px] flex-col justify-between px-6 pt-16 pb-11 sm:min-h-[560px] sm:px-10 sm:pt-20 sm:pb-12 lg:min-h-[600px] lg:px-14 lg:pt-24 lg:pb-14">
        {/* Top Row: Left tagline + Right 3-column navigation */}
        <div className="flex flex-col gap-14 lg:flex-row lg:items-start lg:justify-between">
          {/* Left Tagline */}
          <div className="max-w-[540px]">
            <h2 className="text-[22px] font-normal leading-[1.34] tracking-[-0.02em] text-white/95 sm:text-[25px] lg:text-[26px]">
              AI visual studio and 3D lab powering the
              <br />
              next{" "}
              <span className="font-semibold text-[#d946ef]">generation</span>{" "}
              of creators
            </h2>
          </div>

          {/* Right 3 Columns */}
          <div className="grid w-full grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3 lg:w-[50%] lg:gap-x-10">
            {/* Column 1: NAVIGATION */}
            <div>
              <h3 className="text-[11px] font-medium uppercase tracking-[0.16em] text-white/55">
                NAVIGATION
              </h3>
              <ul className="mt-5 space-y-2.5 text-[14.5px] font-normal leading-[1.45] text-white/90">
                {NAVIGATION_LINKS.map((item) => (
                  <li key={item.label}>
                    <a
                      href="#top"
                      onClick={(e) => handleSmoothNavigate(e, item.target)}
                      className="inline-block transition-colors duration-200 hover:text-white"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 2: EXPLORE */}
            <div>
              <h3 className="text-[11px] font-medium uppercase tracking-[0.16em] text-white/55">
                EXPLORE
              </h3>
              <ul className="mt-5 space-y-2.5 text-[14.5px] font-normal leading-[1.45] text-white/90">
                {EXPLORE_LINKS.map((item) => (
                  <li key={item.label}>
                    <a
                      href="#top"
                      onClick={(e) => handleSmoothNavigate(e, item.target)}
                      className="inline-block transition-colors duration-200 hover:text-white"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: CONNECT */}
            <div className="col-span-2 sm:col-span-1">
              <h3 className="text-[11px] font-medium uppercase tracking-[0.16em] text-white/55">
                CONNECT
              </h3>
              <div className="mt-5 flex flex-col gap-3.5">
                <a
                  href="mailto:hello@dreamframe.ai"
                  className="text-[14px] font-normal text-white/90 transition-colors duration-200 hover:text-white"
                >
                  hello@dreamframe.ai
                </a>

                <div className="flex items-center gap-3.5 text-white/90">
                  <span
                    aria-hidden="true"
                    className="h-3.5 w-px bg-white/30"
                  />
                  <a
                    href="https://x.com"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Dreamframe on X"
                    className="transition-opacity duration-200 hover:opacity-75"
                  >
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      aria-hidden="true"
                    >
                      <path
                        d="M4 4L10.7 13.1L4.1 20H5.9L11.5 14.1L15.9 20H20L12.9 10.4L19.1 4H17.3L12.1 9.4L8.1 4H4Z"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </a>

                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Dreamframe on LinkedIn"
                    className="transition-opacity duration-200 hover:opacity-75"
                  >
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      xmlns="http://www.w3.org/2000/svg"
                      aria-hidden="true"
                    >
                      <path d="M19.5 3H4.5C3.67 3 3 3.67 3 4.5V19.5C3 20.33 3.67 21 4.5 21H19.5C20.33 21 21 20.33 21 19.5V4.5C21 3.67 20.33 3 19.5 3ZM8.4 18.2H5.7V9.8H8.4V18.2ZM7.05 8.65C6.18 8.65 5.48 7.95 5.48 7.08C5.48 6.21 6.18 5.51 7.05 5.51C7.92 5.51 8.62 6.21 8.62 7.08C8.62 7.95 7.92 8.65 7.05 8.65ZM18.3 18.2H15.6V14.1C15.6 13.12 15.58 11.87 14.24 11.87C12.88 11.87 12.67 12.93 12.67 14.03V18.2H9.97V9.8H12.56V10.95H12.6C12.96 10.27 13.84 9.55 15.16 9.55C17.9 9.55 18.3 11.35 18.3 13.69V18.2Z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Row: Large Brand Lockup (left) + Copyright & Legal Bar (right) */}
        <div className="mt-20 flex flex-col gap-8 lg:mt-28 lg:flex-row lg:items-end lg:justify-between">
          {/* Geometric Emblem + Stacked DREAM frame Wordmark */}
          <a
            href="#top"
            onClick={(e) => handleSmoothNavigate(e, "top")}
            aria-label="Back to top — Dreamframe"
            className="group inline-flex items-center gap-5 sm:gap-6 focus:outline-none"
          >
            {/* Architectural sweeping vector mark */}
            <svg
              viewBox="0 0 112 104"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              className="h-[74px] w-[80px] shrink-0 text-white transition-transform duration-300 group-hover:scale-[1.02] sm:h-[94px] sm:w-[102px] lg:h-[104px] lg:w-[112px]"
            >
              <path
                d="M10 14C56 14 86 44 96 92"
                stroke="currentColor"
                strokeWidth="11"
                strokeLinecap="square"
              />
              <path
                d="M100 12V94"
                stroke="currentColor"
                strokeWidth="11"
                strokeLinecap="square"
              />
              <path
                d="M14 92L54 52"
                stroke="currentColor"
                strokeWidth="11"
                strokeLinecap="square"
              />
            </svg>

            {/* Stacked Wordmark */}
            <div className="flex flex-col justify-center select-none">
              <span className="text-[38px] font-normal uppercase leading-[0.86] tracking-[0.06em] text-white sm:text-[48px] lg:text-[52px]">
                DREAM
              </span>
              <span className="mt-1.5 text-[34px] font-light lowercase leading-[0.95] tracking-[0.065em] text-white sm:text-[42px] lg:text-[46px]">
                frame
              </span>
            </div>
          </a>

          {/* Legal & Copyright Row */}
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 pb-1 text-[10px] font-medium uppercase tracking-[0.08em] text-white/85 sm:gap-x-3 sm:text-[10.5px]">
            <span>© 2026 DREAMFRAME. ALL RIGHTS RESERVED.</span>
            {LEGAL_LINKS.map((item) => (
              <span key={item.label} className="inline-flex items-center gap-x-2.5 sm:gap-x-3">
                <span aria-hidden="true" className="text-white/40">
                  |
                </span>
                <a
                  href={item.href}
                  onClick={(e) => e.preventDefault()}
                  className="transition-colors duration-200 hover:text-white"
                >
                  {item.label}
                </a>
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
