"use client";

import Image from "next/image";

export default function BentoShowcaseSection() {
  return (
    <section
      aria-label="Dreamframe capabilities"
      className="relative w-full overflow-hidden bg-[#04030a] pt-6 pb-24 sm:pt-10 sm:pb-28 lg:pb-32"
    >
      {/* Ambient cosmic purple/pink/lavender glow behind the Bento Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 55% 48% at 22% 32%, rgba(124, 58, 237, 0.14) 0%, transparent 70%), radial-gradient(ellipse 50% 45% at 78% 72%, rgba(236, 72, 153, 0.11) 0%, transparent 72%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-10">
        {/* Asymmetric 4-col x 6-row Bento Grid matching exact structural proportions */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4 lg:grid-rows-6 lg:h-[660px] xl:h-[700px]">
          {/* 1. Top-Left Brand Emblem Tile (Col 1, Rows 1-2) */}
          <div className="group relative flex min-h-[190px] items-center justify-center overflow-hidden rounded-[28px] border border-purple-300/25 bg-gradient-to-br from-[#7C3AED]/85 via-[#5B21B6]/80 to-[#24104E]/95 p-6 backdrop-blur-xl shadow-[0_18px_50px_rgba(109,40,217,0.28)] transition-transform duration-300 hover:-translate-y-0.5 lg:col-start-1 lg:col-span-1 lg:row-start-1 lg:row-span-2 lg:min-h-0">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-12 -right-10 h-36 w-36 rounded-full bg-pink-400/25 blur-2xl"
            />
            <div className="relative flex items-start gap-1">
              <span className="text-[2rem] sm:text-[2.25rem] font-semibold tracking-[-0.04em] bg-gradient-to-b from-white via-[#F5EFFF] to-[#DFC4FF] bg-clip-text text-transparent">
                dreamframe
              </span>
              <span className="mt-1.5 h-2.5 w-2.5 rounded-full bg-gradient-to-tr from-[#FF6B1A] to-[#F472B6] shadow-[0_0_12px_rgba(244,114,182,0.9)]" />
            </div>
          </div>

          {/* 4. Mid-Left Visual Showcase Tile (Col 1, Rows 3-4) */}
          <div className="group relative flex min-h-[190px] flex-col justify-between overflow-hidden rounded-[28px] border border-white/[0.11] bg-[#090612] p-6 backdrop-blur-xl shadow-[0_16px_44px_rgba(0,0,0,0.45)] transition-transform duration-300 hover:-translate-y-0.5 lg:col-start-1 lg:col-span-1 lg:row-start-3 lg:row-span-2 lg:min-h-0">
            <Image
              src="/images/frames-rendered-bg.jpg"
              alt="Luminous glowing figure on hillside at twilight"
              fill
              sizes="(max-width: 1024px) 100vw, 280px"
              className="pointer-events-none object-cover object-[50%_72%] transition-transform duration-500 group-hover:scale-105"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#090512]/70 via-transparent to-[#090512]/35"
            />
            <span className="relative z-10 text-[13px] font-normal text-white/85 drop-shadow-[0_1px_6px_rgba(0,0,0,0.65)]">
              Frames rendered
            </span>
          </div>

          {/* 2. Top-Center Wide Studio Device Tile (Cols 2-3, Rows 1-2) */}
          <div className="group relative flex min-h-[210px] flex-col justify-between overflow-hidden rounded-[28px] border border-white/[0.11] bg-gradient-to-br from-white/[0.06] via-[#120b24]/90 to-[#080511]/95 p-6 backdrop-blur-xl shadow-[0_16px_48px_rgba(0,0,0,0.48)] transition-transform duration-300 hover:-translate-y-0.5 sm:col-span-2 lg:col-start-2 lg:col-span-2 lg:row-start-1 lg:row-span-2 lg:min-h-0">
            {/* Background nebula artwork from Reference Image 1 */}
            <Image
              src="/images/studio-app-bg.jpg"
              alt="Cosmic starry nebula clouds"
              fill
              sizes="(max-width: 1024px) 100vw, 560px"
              className="pointer-events-none object-cover object-center transition-transform duration-500 group-hover:scale-105"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#090512]/80 via-[#120b24]/45 to-[#090512]/20"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-8 top-6 h-40 w-40 rounded-full bg-purple-500/20 blur-3xl"
            />

            {/* Top-left platform / capability icons */}
            <div className="relative z-10 flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/25 backdrop-blur-sm text-white/90">
                <svg width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path d="M10 2.5L12.2 7.8L17.5 10L12.2 12.2L10 17.5L7.8 12.2L2.5 10L7.8 7.8L10 2.5Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
                </svg>
              </span>
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/25 backdrop-blur-sm text-white/90">
                <svg width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <rect x="3" y="4" width="14" height="12" rx="2.5" stroke="currentColor" strokeWidth="1.4" />
                  <circle cx="7.5" cy="8.5" r="1.3" fill="currentColor" />
                  <path d="M4.5 14L8.8 10.2L11.8 12.8L14 11L16.5 14" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </div>

            {/* Bottom-left title */}
            <div className="relative z-10 mt-10 sm:mt-0 drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)]">
              <p className="text-[15px] font-medium text-white">
                Studio App
              </p>
              <p className="mt-0.5 text-[12px] font-light text-white/75">
                Prompt &amp; upscale anywhere
              </p>
            </div>

            {/* Tilted glassy device bleeding in from the right */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-4 sm:right-5 -bottom-10 w-[185px] sm:w-[215px] rotate-[-14deg] rounded-[30px] border-[3px] border-white/20 bg-gradient-to-b from-[#4C1D95] via-[#2E1065] to-[#0B0617] p-3 shadow-[0_20px_60px_rgba(124,58,237,0.45)] transition-transform duration-500 group-hover:rotate-[-11deg] group-hover:translate-y-[-4px]"
            >
              {/* Dynamic Island notch */}
              <div className="mx-auto mb-3 h-3 w-14 rounded-full bg-black/80" />
              {/* Mini app tiles inside device */}
              <div className="grid grid-cols-3 gap-2">
                <div className="flex aspect-square items-center justify-center rounded-xl bg-black/85 border border-white/15">
                  <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-tr from-[#FF6B1A] to-[#C084FC]" />
                </div>
                <div className="aspect-square rounded-xl bg-gradient-to-br from-pink-400/75 to-purple-600/80 border border-white/20" />
                <div className="aspect-square rounded-xl bg-gradient-to-br from-violet-300/70 to-indigo-600/80 border border-white/20" />
                <div className="col-span-2 h-11 rounded-xl bg-white/10 border border-white/15 p-1.5">
                  <div className="h-1.5 w-10 rounded-full bg-white/60" />
                  <div className="mt-1.5 h-1.5 w-16 rounded-full bg-purple-200/40" />
                </div>
                <div className="h-11 rounded-xl bg-gradient-to-tr from-[#FF6B1A]/85 to-[#A855F7]/90 border border-white/25" />
              </div>
            </div>
          </div>

          {/* 5. Mid-Center Rating Tile (Col 2, Rows 3-4) */}
          <div className="group relative flex min-h-[190px] flex-col justify-between overflow-hidden rounded-[28px] border border-white/[0.11] bg-[#090612] p-6 backdrop-blur-xl shadow-[0_16px_44px_rgba(0,0,0,0.45)] transition-transform duration-300 hover:-translate-y-0.5 lg:col-start-2 lg:col-span-1 lg:row-start-3 lg:row-span-2 lg:min-h-0">
            <Image
              src="/images/rating-planet-bg.jpg"
              alt="Silhouette in sunlit grass field under giant blue planet"
              fill
              sizes="(max-width: 1024px) 100vw, 280px"
              className="pointer-events-none object-cover object-[50%_70%] transition-transform duration-500 group-hover:scale-105"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#090512]/55 via-transparent to-[#090512]/55"
            />
            <div className="relative z-10 flex items-start justify-between">
              <span className="text-[2.5rem] xl:text-[2.75rem] font-semibold leading-none tracking-[-0.03em] bg-gradient-to-b from-white to-[#DFC4FF] bg-clip-text text-transparent drop-shadow-[0_2px_10px_rgba(0,0,0,0.7)]">
                4.9
              </span>
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/35 backdrop-blur-sm text-white/90 transition-colors duration-300 group-hover:border-purple-400/50 group-hover:text-white">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                  <path d="M3.5 10.5L10.5 3.5M10.5 3.5H5M10.5 3.5V9" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </div>

            {/* 3 overlapping cosmic creator avatars */}
            <div className="relative z-10 flex items-center">
              {[
                "from-emerald-400/80 via-teal-500/70 to-indigo-700",
                "from-purple-400/85 via-fuchsia-500/75 to-violet-800",
                "from-amber-400/85 via-pink-500/75 to-purple-800",
              ].map((grad, idx) => (
                <div
                  key={grad}
                  className={`relative flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#120c21] bg-gradient-to-br ${grad} shadow-md ${
                    idx > 0 ? "-ml-2.5" : ""
                  }`}
                >
                  <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                    <circle cx="10" cy="7.5" r="3.2" fill="white" fillOpacity="0.9" />
                    <path d="M4.5 16.5C5.5 13.7 7.5 12.5 10 12.5C12.5 12.5 14.5 13.7 15.5 16.5" stroke="white" strokeOpacity="0.9" strokeWidth="1.6" strokeLinecap="round" />
                  </svg>
                </div>
              ))}
            </div>
          </div>

          {/* 3. Top-Right Tall Visual Showcase Tile (Col 4, Rows 1-3) */}
          <div className="group relative flex min-h-[290px] flex-col items-center justify-center overflow-hidden rounded-[28px] border border-white/[0.11] bg-gradient-to-b from-[#17102b]/90 via-[#100a1f]/90 to-[#090612]/95 p-6 backdrop-blur-xl shadow-[0_18px_50px_rgba(0,0,0,0.5)] transition-transform duration-300 hover:-translate-y-0.5 lg:col-start-4 lg:col-span-1 lg:row-start-1 lg:row-span-3 lg:min-h-0">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(168,85,247,0.22),transparent_65%)]"
            />
            {/* Organic glowing purple blob with astronaut artwork */}
            <div className="relative flex h-44 w-44 items-center justify-center">
              <div
                aria-hidden="true"
                className="absolute inset-0 rounded-[48%_52%_44%_56%/54%_42%_58%_46%] bg-gradient-to-tr from-[#7C3AED] via-[#C084FC] to-[#F472B6] opacity-85 blur-[1px]"
              />
              <div className="relative h-[88%] w-[88%] overflow-hidden rounded-[46%_54%_46%_54%/52%_44%_56%_48%] border border-white/25 bg-[#090512]">
                <Image
                  src="/images/v4pro-astronaut.jpg"
                  alt="Astronaut reading on a flower hill under pink clouds"
                  width={736}
                  height={920}
                  className="h-full w-full object-cover object-[50%_54%] scale-[1.2] transition-transform duration-500 group-hover:scale-[1.28]"
                />
              </div>
              {/* Circular floating glass badge overlapping bottom-right of blob */}
              <div className="absolute -right-1 bottom-1 flex h-16 w-16 items-center justify-center rounded-full border border-purple-200/35 bg-[#120b24]/95 shadow-[0_8px_24px_rgba(168,85,247,0.4)] backdrop-blur-md">
                <span className="text-[13px] font-semibold tracking-tight bg-gradient-to-r from-white to-pink-200 bg-clip-text text-transparent">
                  v4 Pro
                </span>
              </div>
            </div>
          </div>

          {/* 7. Bottom-Left Wide Layered Wave Chart Tile (Cols 1-2, Rows 5-6) */}
          <div className="group relative flex min-h-[205px] flex-col justify-between overflow-hidden rounded-[28px] border border-purple-300/20 bg-gradient-to-br from-[#5B21B6]/80 via-[#4338CA]/65 to-[#1E103C]/95 p-6 backdrop-blur-xl shadow-[0_18px_50px_rgba(91,33,182,0.3)] transition-transform duration-300 hover:-translate-y-0.5 sm:col-span-2 lg:col-start-1 lg:col-span-2 lg:row-start-5 lg:row-span-2 lg:min-h-0">
            {/* Background aurora artwork from Reference Image 1 */}
            <Image
              src="/images/aurora-render-bg.jpg"
              alt="Aurora borealis over snowy forest"
              fill
              sizes="(max-width: 1024px) 100vw, 560px"
              className="pointer-events-none object-cover object-center transition-transform duration-500 group-hover:scale-105"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#0e0720]/50 via-[#1a0d38]/35 to-[#090514]/75"
            />

            {/* Top legend */}
            <div className="relative z-10 flex items-center justify-center gap-6 text-[12px] font-normal text-white/90 drop-shadow-[0_1px_6px_rgba(0,0,0,0.65)]">
              <span className="inline-flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-sky-300" />
                Turbo
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-pink-300" />
                Ultra 8K
              </span>
            </div>

            {/* Layered translucent lavender wave curves */}
            <svg
              aria-hidden="true"
              viewBox="0 0 460 150"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 z-[1] h-full w-full"
            >
              <defs>
                <linearGradient id="waveA" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#E9D5FF" stopOpacity="0.34" />
                  <stop offset="100%" stopColor="#7C3AED" stopOpacity="0.08" />
                </linearGradient>
                <linearGradient id="waveB" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#F5D0FE" stopOpacity="0.24" />
                  <stop offset="100%" stopColor="#6D28D9" stopOpacity="0.05" />
                </linearGradient>
              </defs>
              <path
                d="M0 32 C65 26, 95 65, 160 62 C230 59, 265 92, 345 92 C400 92, 430 96, 460 96 L460 150 L0 150 Z"
                fill="url(#waveA)"
              />
              <path
                d="M0 58 C55 48, 95 85, 165 78 C225 72, 275 104, 355 100 C405 97, 435 104, 460 104 L460 150 L0 150 Z"
                fill="url(#waveB)"
              />
              <path
                d="M0 84 C70 76, 110 106, 185 96 C250 88, 290 112, 370 108 C415 106, 440 110, 460 110"
                stroke="#F3E8FF"
                strokeOpacity="0.55"
                strokeWidth="1.5"
                fill="none"
              />
            </svg>

            {/* Bottom-right metric */}
            <div className="relative z-10 mt-auto self-end text-right drop-shadow-[0_2px_10px_rgba(0,0,0,0.75)]">
              <p className="text-[12px] font-normal text-white/85">
                Avg. Render
              </p>
              <p className="mt-0.5 text-[1.95rem] sm:text-[2.25rem] font-semibold leading-none tracking-[-0.03em] text-white">
                1.8s
              </p>
            </div>
          </div>

          {/* 6. Tall Center-Right Feature + 3D Sculpture Tile (Col 3, Rows 3-6) */}
          <div className="group relative flex min-h-[340px] flex-col justify-between overflow-hidden rounded-[28px] border border-purple-300/18 bg-[#090612] p-6 backdrop-blur-xl shadow-[0_20px_55px_rgba(0,0,0,0.55)] transition-transform duration-300 hover:-translate-y-0.5 lg:col-start-3 lg:col-span-1 lg:row-start-3 lg:row-span-4 lg:min-h-0">
            <Image
              src="/images/shape-frame-bg.jpg"
              alt="Luminous doorway in blue wildflower meadow"
              fill
              sizes="(max-width: 1024px) 100vw, 280px"
              className="pointer-events-none object-cover object-[50%_55%] transition-transform duration-500 group-hover:scale-105"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#090512]/75 via-[#090512]/15 to-[#090512]/50"
            />
            <h3 className="relative z-10 text-[1.55rem] xl:text-[1.7rem] font-medium leading-[1.15] tracking-[-0.025em] bg-gradient-to-b from-white via-[#F3E8FF] to-[#C4B5FD] bg-clip-text text-transparent drop-shadow-[0_2px_10px_rgba(0,0,0,0.75)]">
              Shape
              <br />
              every
              <br />
              visual
              <br />
              frame
            </h3>

            {/* Glossy 3D purple/pink/lavender sculptural star */}
            <div className="relative z-10 mt-6 flex flex-1 items-end justify-center pb-0.5">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-2 h-24 w-24 rounded-full bg-fuchsia-500/30 blur-2xl transition-transform duration-500 group-hover:scale-125"
              />
              <svg
                viewBox="0 0 180 180"
                className="relative h-24 w-24 xl:h-28 xl:w-28 drop-shadow-[0_18px_28px_rgba(124,58,237,0.55)] transition-transform duration-500 group-hover:rotate-12 group-hover:scale-105"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="sculptMain" x1="20" y1="15" x2="160" y2="165" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#F5D0FE" />
                    <stop offset="38%" stopColor="#A855F7" />
                    <stop offset="78%" stopColor="#5B21B6" />
                    <stop offset="100%" stopColor="#2E1065" />
                  </linearGradient>
                  <linearGradient id="sculptRim" x1="30" y1="20" x2="140" y2="150" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.85" />
                    <stop offset="50%" stopColor="#E879F9" stopOpacity="0.35" />
                    <stop offset="100%" stopColor="#7C3AED" stopOpacity="0.1" />
                  </linearGradient>
                </defs>
                {/* 3D depth back-shadow layer */}
                <g transform="translate(4 6) rotate(12 90 90)" opacity="0.45">
                  <rect x="74" y="18" width="32" height="144" rx="16" fill="#1E0B3B" />
                  <rect x="74" y="18" width="32" height="144" rx="16" transform="rotate(60 90 90)" fill="#1E0B3B" />
                  <rect x="74" y="18" width="32" height="144" rx="16" transform="rotate(120 90 90)" fill="#1E0B3B" />
                </g>
                {/* Main glossy 3D asterisk sculpture */}
                <g transform="rotate(12 90 90)">
                  <rect x="74" y="18" width="32" height="144" rx="16" fill="url(#sculptMain)" stroke="url(#sculptRim)" strokeWidth="1.4" />
                  <rect x="74" y="18" width="32" height="144" rx="16" transform="rotate(60 90 90)" fill="url(#sculptMain)" stroke="url(#sculptRim)" strokeWidth="1.4" />
                  <rect x="74" y="18" width="32" height="144" rx="16" transform="rotate(120 90 90)" fill="url(#sculptMain)" stroke="url(#sculptRim)" strokeWidth="1.4" />
                  <circle cx="90" cy="90" r="18" fill="url(#sculptMain)" />
                </g>
              </svg>
            </div>
          </div>

          {/* 8. Bottom-Right Radial Donut Metric Tile (Col 4, Rows 4-6) */}
          <div className="group relative flex min-h-[260px] flex-col justify-end overflow-hidden rounded-[28px] border border-purple-300/25 bg-gradient-to-br from-[#6D28D9]/85 via-[#4C1D95]/85 to-[#220D4A]/95 p-6 backdrop-blur-xl shadow-[0_18px_52px_rgba(109,40,217,0.35)] transition-transform duration-300 hover:-translate-y-0.5 lg:col-start-4 lg:col-span-1 lg:row-start-4 lg:row-span-3 lg:min-h-0">
            {/* Background artwork from Reference Image 1 */}
            <Image
              src="/images/creators-showcase.jpg"
              alt="Cosmic sunset meadow artwork"
              fill
              sizes="(max-width: 1024px) 100vw, 280px"
              className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
            />
            {/* Subtle cosmic purple & bottom contrast overlay */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#13062b]/90 via-[#2e1065]/30 to-[#4c1d95]/20"
            />

            {/* Chunky translucent radial arc overflowing top-right */}
            <svg
              aria-hidden="true"
              viewBox="0 0 220 220"
              className="pointer-events-none absolute -top-12 -right-12 z-[2] h-56 w-56"
            >
              <circle
                cx="110"
                cy="110"
                r="74"
                fill="none"
                stroke="rgba(255,255,255,0.16)"
                strokeWidth="38"
              />
              <circle
                cx="110"
                cy="110"
                r="74"
                fill="none"
                stroke="#F0ABFC"
                strokeOpacity="0.88"
                strokeWidth="38"
                strokeDasharray="150 465"
                strokeDashoffset="-95"
              />
            </svg>

            {/* Floating +42% pill */}
            <span className="relative z-10 mb-auto ml-6 mt-12 inline-flex w-fit items-center rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold text-[#3B0764] shadow-[0_6px_20px_rgba(240,171,252,0.45)]">
              +42%
            </span>

            {/* Bottom metric */}
            <div className="relative z-10 drop-shadow-[0_2px_12px_rgba(0,0,0,0.65)]">
              <p className="text-[13px] font-normal text-white/85">
                Active creators
              </p>
              <p className="mt-1 text-[2.2rem] xl:text-[2.45rem] font-semibold leading-none tracking-[-0.03em] text-white">
                184,900
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
