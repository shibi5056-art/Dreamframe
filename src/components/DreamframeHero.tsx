"use client";

import { useState, useEffect, useRef } from "react";
import ScrollSequenceCanvas from "@/components/ScrollSequenceCanvas";

const STYLE_PRESETS = [
  "Obsidian Editorial",
  "Violet Noir",
  "Chrome Cybernetics",
  "Astral Prism",
] as const;

const SAMPLE_PROMPTS = [
  "Minimalist brutalist glass monolith in pure pitch black studio lighting",
  "Sculptural translucent prism refracting subtle violet light on black void",
  "Architectural monochrome silhouette with fine silver rim light, editorial",
];

export default function DreamframeHero() {
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [studioOpen, setStudioOpen] = useState(false);
  const [prompt, setPrompt] = useState(SAMPLE_PROMPTS[0]);
  const [selectedStyle, setSelectedStyle] = useState<string>(STYLE_PRESETS[0]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedNote, setGeneratedNote] = useState<string | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        setStudioOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim() || isGenerating) return;
    setIsGenerating(true);
    setGeneratedNote(null);
    setTimeout(() => {
      setIsGenerating(false);
      setGeneratedNote(
        `Queued "${prompt.trim()}" in ${selectedStyle} · 2048 × 1152px · Dreamframe v4`
      );
    }, 900);
  };

  return (
    <div ref={scrollContainerRef} className="relative h-[400vh] w-full bg-black">
      <div className="sticky top-0 h-[100dvh] w-full overflow-hidden">
        <ScrollSequenceCanvas containerRef={scrollContainerRef} />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1]"
          style={{
            background:
              "radial-gradient(ellipse 42% 62% at 18% 48%, rgba(4, 3, 10, 0.78) 0%, rgba(4, 3, 10, 0.45) 45%, rgba(4, 3, 10, 0) 85%), linear-gradient(90deg, rgba(4, 3, 10, 0.72) 0%, rgba(4, 3, 10, 0.62) 18%, rgba(4, 3, 10, 0.24) 38%, rgba(4, 3, 10, 0) 52%), linear-gradient(to top, rgba(4, 3, 10, 0.78) 0%, rgba(4, 3, 10, 0.3) 22%, rgba(4, 3, 10, 0) 44%), radial-gradient(ellipse 30% 42% at 86% 52%, rgba(4, 3, 10, 0.58) 0%, rgba(4, 3, 10, 0.24) 45%, rgba(4, 3, 10, 0) 78%)",
          }}
        />

        <section className="relative z-10 flex min-h-[100dvh] lg:h-[100dvh] lg:min-h-[640px] w-full flex-col justify-between overflow-hidden bg-transparent">
      {/* Top-left minimal floating pill navbar */}
      <header className="relative z-30 px-5 pt-6 sm:px-8 sm:pt-8 lg:px-12 lg:pt-9">
        <div className="relative inline-block">
          <nav
            aria-label="Primary Navigation"
            className="inline-flex items-center gap-3.5 rounded-full border border-white/12 bg-white/[0.03] py-1.5 pl-2 pr-3.5"
          >
            <a href="#" className="flex items-center gap-2.5 focus:outline-none">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/15 bg-black">
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 14 14"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <rect
                    x="2"
                    y="2"
                    width="10"
                    height="10"
                    rx="2.5"
                    stroke="white"
                    strokeOpacity="0.85"
                    strokeWidth="1.2"
                  />
                  <circle cx="9" cy="5" r="1.25" fill="#A855F7" />
                </svg>
              </span>
              <span className="text-[14px] font-normal tracking-[-0.01em] text-white/90">
                Dreamframe
              </span>
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
              className="ml-0.5 flex h-7 w-7 items-center justify-center rounded-full text-white/75 transition-colors hover:bg-white/[0.08] hover:text-white cursor-pointer"
            >
              <svg
                width="16"
                height="12"
                viewBox="0 0 16 12"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d={
                    menuOpen
                      ? "M2 1.5L14 10.5M14 1.5L2 10.5"
                      : "M1 1.5H15M1 6H15M1 10.5H15"
                  }
                  stroke="currentColor"
                  strokeWidth="1.25"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </nav>

          {/* Compact floating menu drawer */}
          {menuOpen && (
            <div className="absolute left-0 mt-2.5 w-52 rounded-2xl border border-white/12 bg-[#0a0a0a] p-1.5 shadow-2xl">
              <div className="flex flex-col gap-0.5 text-[13px] font-light">
                {[
                  { label: "Prompt Studio", tag: "v4" },
                  { label: "Model Engine", tag: "New" },
                  { label: "Editorial Gallery", tag: null },
                  { label: "Pricing & API", tag: null },
                ].map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      setStudioOpen(true);
                    }}
                    className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-white/80 transition-colors hover:bg-white/[0.06] hover:text-white cursor-pointer"
                  >
                    <span>{item.label}</span>
                    {item.tag && (
                      <span className="rounded-full border border-purple-400/25 px-2 py-0.5 text-[10px] font-normal uppercase tracking-wider text-purple-300">
                        {item.tag}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Middle Editorial Columns (Left: Badge + Light Headline; Right: Description + Minimal CTA) */}
      <div className="relative z-20 flex flex-1 items-center px-5 sm:px-8 lg:px-12 py-12 lg:py-0">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-9 lg:flex-row lg:items-end lg:justify-between">
          {/* Left Column */}
          <div className="max-w-[380px] sm:max-w-[440px]">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-white/15 px-3 py-1">
              <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-tr from-[#FF6B1A] to-[#A855F7]" />
              <span className="text-[11px] font-normal tracking-[0.1em] text-white/75 uppercase">
                AI Image Generator
              </span>
            </div>

            <h1
              className="mt-5 text-[2.2rem] sm:text-[2.95rem] lg:text-[3.2rem] xl:text-[3.55rem] font-medium leading-[1.1] tracking-[-0.025em] bg-gradient-to-b from-white via-[#F5EFFF] to-[#D8C2FF] bg-clip-text text-transparent"
              style={{
                filter:
                  "drop-shadow(0 6px 26px rgba(0, 0, 0, 0.78)) drop-shadow(0 0 24px rgba(196, 160, 255, 0.24))",
              }}
            >
              Create iconic
              <br />
              AI imagery
              <br />
              in seconds
            </h1>
          </div>

          {/* Right Column */}
          <div className="max-w-[300px]">
            <p className="text-[14px] sm:text-[15px] font-light leading-[1.65] text-white/60">
              Meet Dreamframe — a next-gen AI image studio crafted to turn raw
              prompts into cinematic, studio-grade visuals.
            </p>

            <div className="mt-6">
              <button
                type="button"
                onClick={() => setStudioOpen(true)}
                className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#FF6B1A] via-[#C026D3] to-[#7C3AED] p-1 pr-5 text-[14px] font-normal text-white transition-all duration-300 hover:opacity-90 active:scale-[0.99] cursor-pointer"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#8B2FC9] transition-transform duration-300 group-hover:translate-x-0.5">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 16 16"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M3 8H13M13 8L8.5 3.5M13 8L8.5 12.5"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <span>Start Creating</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Oversized Minimal Wordmark */}
      <div className="relative z-20 flex w-full justify-center px-3 sm:px-6 lg:px-10 pb-3 sm:pb-4 lg:pb-5 pointer-events-none select-none">
        <p
          aria-label="DREAMFRAME"
          className="text-center font-semibold uppercase leading-[0.84] tracking-[-0.025em] whitespace-nowrap bg-gradient-to-b from-white via-[#F6EFFF] to-[#DFB8FF] bg-clip-text text-transparent"
          style={{
            fontSize: "clamp(2.65rem, 13.3vw, 14.5rem)",
            filter:
              "drop-shadow(0 12px 28px rgba(0, 0, 0, 0.84)) drop-shadow(0 0 32px rgba(236, 72, 153, 0.48)) drop-shadow(0 0 64px rgba(192, 132, 252, 0.28))",
          }}
        >
          DREAMFRAME
        </p>
      </div>

      {/* Interactive Quick-Prompt Studio Modal */}
      {studioOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="dreamframe-studio-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setStudioOpen(false)}
        >
          <div
            className="w-full max-w-lg rounded-3xl border border-white/12 bg-[#080808] p-6 sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="h-2 w-2 rounded-full bg-gradient-to-tr from-[#FF6B1A] to-[#A855F7]" />
                <h2
                  id="dreamframe-studio-title"
                  className="text-base font-normal tracking-tight text-white"
                >
                  Dreamframe Studio
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setStudioOpen(false)}
                aria-label="Close studio modal"
                className="flex h-8 w-8 items-center justify-center rounded-full text-white/55 transition-colors hover:bg-white/[0.08] hover:text-white cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleGenerate} className="mt-5 space-y-4">
              <div>
                <label
                  htmlFor="prompt-input"
                  className="block text-[11px] font-normal uppercase tracking-[0.1em] text-white/50"
                >
                  Describe your frame
                </label>
                <textarea
                  id="prompt-input"
                  rows={3}
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="Describe lighting, subject, lens, and atmosphere..."
                  className="mt-2 w-full rounded-2xl border border-white/12 bg-black px-4 py-3 text-sm font-light text-white placeholder-white/30 outline-none transition-colors focus:border-white/35"
                />
              </div>

              <div>
                <span className="block text-[11px] font-normal uppercase tracking-[0.1em] text-white/50">
                  Aesthetic Preset
                </span>
                <div className="mt-2 flex flex-wrap gap-2">
                  {STYLE_PRESETS.map((preset) => {
                    const active = selectedStyle === preset;
                    return (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setSelectedStyle(preset)}
                        className={`rounded-full px-3.5 py-1.5 text-xs font-light transition-all cursor-pointer ${
                          active
                            ? "border border-purple-400/50 bg-purple-500/15 text-white"
                            : "border border-white/10 bg-transparent text-white/60 hover:border-white/25 hover:text-white"
                        }`}
                      >
                        {preset}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    const next =
                      SAMPLE_PROMPTS[
                        (SAMPLE_PROMPTS.indexOf(prompt) + 1) %
                          SAMPLE_PROMPTS.length
                      ];
                    setPrompt(next);
                  }}
                  className="text-xs font-light text-white/60 hover:text-white cursor-pointer"
                >
                  Shuffle sample prompt
                </button>

                <button
                  type="submit"
                  disabled={isGenerating}
                  className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#FF6B1A] via-[#C026D3] to-[#7C3AED] px-5 py-2 text-sm font-normal text-white transition-opacity hover:opacity-90 disabled:opacity-60 cursor-pointer"
                >
                  {isGenerating ? "Rendering Frame..." : "Generate Image"}
                </button>
              </div>
            </form>

            {generatedNote && (
              <div className="mt-4 rounded-2xl border border-white/12 bg-white/[0.03] px-4 py-3 text-xs font-light text-white/80">
                {generatedNote}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
      </div>
    </div>
  );
}
