"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import GlbModelViewer from "@/components/GlbModelViewer";

const AUDIO_PLAYLIST_BY_ID: Record<string, readonly string[]> = {
  "obsidian-muse": ["/audio/dream-track-1.mp3", "/audio/astronaut-track.mp3"],
  "cosmic-meadow": ["/audio/astronaut-track.mp3", "/audio/dream-track-1.mp3"],
  "portal-door": ["/audio/nebula-express-track.mp3", "/audio/dream-track-1.mp3"],
  "cloud-express": ["/audio/endless-skies-track.mp3", "/audio/dream-track-1.mp3"],
  "astral-voyager": ["/audio/skyward-journey-track.mp3", "/audio/dream-track-1.mp3"],
};

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${String(secs).padStart(2, "0")}`;
}

interface ModelItem {
  id: string;
  title: string;
  meta: string;
  thumb: string;
  category: "models" | "presets";
}

const STUDIO_ITEMS: ModelItem[] = [
  {
    id: "obsidian-muse",
    title: "Dream",
    meta: "9.8/10 · 48k polys",
    thumb: "/images/dreamframe-hero.jpg",
    category: "models",
  },
  {
    id: "cosmic-meadow",
    title: "Astronaut",
    meta: "9.4/10 · 36k polys",
    thumb: "/images/creators-showcase.jpg",
    category: "models",
  },
  {
    id: "portal-door",
    title: "Nebula Express",
    meta: "9.1/10 · 54k polys",
    thumb: "/frames/ezgif-frame-001.png",
    category: "models",
  },
  {
    id: "cloud-express",
    title: "Endless Skies",
    meta: "9.5/10 · 72k polys",
    thumb: "/frames/ezgif-frame-030.png",
    category: "models",
  },
  {
    id: "astral-voyager",
    title: "Skyward Journey",
    meta: "9.7/10 · 64k polys",
    thumb: "/frames/ezgif-frame-060.png",
    category: "models",
  },
];

const MODEL_URLS_BY_ID: Record<string, string> = {
  "cosmic-meadow": "/Astronaut%203D%20Model%201/Astronaut%203D%20Character.glb",
  "portal-door": "/3D%20BUS%20Model/3D%20BUS.glb",
  "cloud-express": "/Sky%203D%20Model/Sky%203d.glb",
  "astral-voyager": "/Ladder%203D%20Model/Ladder%203D.glb",
};
const DEFAULT_MODEL_URL = "/3d%20Model/My%20first%203D%20model.glb";

const RENDER_MODES = [
  { id: "clay", label: "Clay" },
  { id: "wire", label: "Wire" },
  { id: "studio", label: "Studio" },
] as const;

export default function ModelCreatorSection() {
  const [ambience, setAmbience] = useState(70);
  const [ambiencePreset, setAmbiencePreset] = useState(3);
  const [detailLevel, setDetailLevel] = useState(24);
  const [renderMode, setRenderMode] = useState<"clay" | "wire" | "studio">("studio");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedId, setSelectedId] = useState("obsidian-muse");
  const [isPlaying, setIsPlaying] = useState(true);
  const [trackIndex, setTrackIndex] = useState(0);
  const [audioTime, setAudioTime] = useState(0);
  const [audioDuration, setAudioDuration] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const activePlaylist = AUDIO_PLAYLIST_BY_ID[selectedId] ?? null;
  const hasAudio = activePlaylist !== null;

  const handleSelectModel = (id: string, autoplayAudio = false) => {
    setSelectedId(id);
    setTrackIndex(0);
    setAudioTime(0);
    setAudioDuration(0);

    const audio = audioRef.current;
    if (!audio) return;

    const nextPlaylist = AUDIO_PLAYLIST_BY_ID[id];
    if (nextPlaylist && nextPlaylist.length > 0) {
      setIsPlaying(true);
      if (autoplayAudio) {
        const nextSrc = nextPlaylist[0];
        if (audio.getAttribute("src") !== nextSrc) {
          audio.src = nextSrc;
        } else {
          audio.currentTime = 0;
        }
        void audio.play().catch(() => {});
      }
    } else {
      audio.pause();
    }
  };

  const handleTogglePlayback = () => {
    const nextPlaying = !isPlaying;
    setIsPlaying(nextPlaying);
    const audio = audioRef.current;
    if (!audio || !hasAudio || !activePlaylist) return;

    if (nextPlaying) {
      const targetSrc = activePlaylist[trackIndex] ?? activePlaylist[0];
      if (audio.getAttribute("src") !== targetSrc) {
        audio.src = targetSrc;
      }
      void audio.play().catch(() => {});
    } else {
      audio.pause();
    }
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (!audio.getAttribute("src")) {
      audio.src = AUDIO_PLAYLIST_BY_ID["obsidian-muse"][0];
    }
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (!hasAudio || !isPlaying) {
      audio.pause();
    }
  }, [hasAudio, isPlaying]);

  const visibleItems = STUDIO_ITEMS.filter((item) =>
    item.title.toLowerCase().includes(searchQuery.trim().toLowerCase())
  );

  const activeItem =
    STUDIO_ITEMS.find((item) => item.id === selectedId) ?? STUDIO_ITEMS[0];

  const activeModelUrl = MODEL_URLS_BY_ID[selectedId] ?? DEFAULT_MODEL_URL;

  // Arc thumb angle from 195deg (left) to 345deg (right)
  const arcAngleDeg = 195 + (ambience / 100) * 150;
  const arcRad = (arcAngleDeg * Math.PI) / 180;
  const thumbX = 100 + 68 * Math.cos(arcRad);
  const thumbY = 98 + 68 * Math.sin(arcRad);

  return (
    <section
      aria-label="3D Model Creator"
      className="relative w-full overflow-hidden bg-[#0e081a] py-14 sm:py-20 lg:py-24 text-zinc-900"
    >
      {/* Fit-covered background image */}
      <Image
        src="/images/model-creator-bg.jpg"
        alt=""
        fill
        sizes="100vw"
        className="pointer-events-none object-cover object-center"
      />
      {/* Darkening overlay for element visibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-black/45 bg-gradient-to-b from-[#0b0618]/50 via-black/30 to-[#0b0618]/55"
      />

      <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
        {/* Outer glassy light-violet-to-light-gray frame */}
        <div className="rounded-[34px] border border-white/35 bg-gradient-to-br from-[#EDE9FE]/28 via-[#F3EFFE]/18 to-[#E5E7EB]/24 p-4 sm:p-5 lg:p-6 backdrop-blur-xl shadow-[0_24px_70px_rgba(10,5,24,0.45),inset_0_1px_0_rgba(255,255,255,0.45)]">
          <div className="grid grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-[260px_1fr_300px] xl:grid-cols-[280px_1fr_320px] lg:h-[640px]">
            {/* LEFT COLUMN: Ambience Gauge + Detail/Steps Dial */}
            <div className="flex flex-col gap-4 sm:gap-5">
              {/* Top-left card: Lighting Ambience */}
              <div className="flex flex-1 flex-col items-center justify-between rounded-[24px] border border-white/50 bg-gradient-to-br from-[#EDE9FE]/72 via-[#F3EFFE]/62 to-[#E5E7EB]/68 p-5 backdrop-blur-xl shadow-[0_12px_36px_rgba(15,10,30,0.18),inset_0_1px_0_rgba(255,255,255,0.65)]">
                <p className="self-start text-[13px] font-medium tracking-[-0.01em] text-zinc-800">
                  Lighting Ambience
                </p>

                {/* Semi-circular gauge */}
                <div className="relative my-2 flex h-[126px] w-[200px] items-center justify-center">
                  <svg
                    viewBox="0 0 200 120"
                    className="h-full w-full"
                    aria-hidden="true"
                  >
                    <path
                      d="M 32 98 A 68 68 0 0 1 168 98"
                      fill="none"
                      stroke="#DDD6FE"
                      strokeOpacity="0.65"
                      strokeWidth="22"
                      strokeLinecap="round"
                    />
                    <path
                      d="M 32 98 A 68 68 0 0 1 168 98"
                      fill="none"
                      stroke="#F5F3FF"
                      strokeOpacity="0.92"
                      strokeWidth="16"
                      strokeLinecap="round"
                    />
                    <circle
                      cx={thumbX}
                      cy={thumbY}
                      r="7.5"
                      fill="#FFFFFF"
                      stroke="#8B5CF6"
                      strokeWidth="3"
                    />
                  </svg>

                  {/* Center readout circle */}
                  <div className="absolute bottom-2 flex h-[62px] w-[62px] flex-col items-center justify-center rounded-full bg-gradient-to-br from-[#F5F3FF]/92 to-[#E5E7EB]/88 shadow-[0_6px_18px_rgba(15,23,42,0.1)]">
                    <span className="text-[9px] font-medium uppercase tracking-wider text-zinc-500">
                      Intensity
                    </span>
                    <span className="text-[16px] font-semibold text-zinc-900">
                      {ambience}%
                    </span>
                  </div>
                </div>

                {/* Preset step pills 1-4 */}
                <div className="flex flex-col items-center gap-2.5">
                  <div className="flex items-center gap-2">
                    {[1, 2, 3, 4].map((step) => {
                      const active = ambiencePreset === step;
                      return (
                        <button
                          key={step}
                          type="button"
                          onClick={() => {
                            setAmbiencePreset(step);
                            setAmbience(step * 20 + 10);
                          }}
                          className={`flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-medium transition-all cursor-pointer ${
                            active
                              ? "bg-zinc-900 text-white shadow-sm"
                              : "border border-white/60 bg-gradient-to-br from-[#F5F3FF]/75 to-[#E5E7EB]/70 text-zinc-700 hover:text-zinc-950"
                          }`}
                        >
                          {step}
                        </button>
                      );
                    })}
                  </div>
                  <span className="text-[11px] font-normal text-zinc-600 underline decoration-zinc-400/70 underline-offset-4">
                    Adjust Rim Lighting
                  </span>
                </div>
              </div>

              {/* Bottom-left card: Mesh Density / Detail Dial + 3 Mode Buttons */}
              <div className="flex flex-1 flex-col items-center justify-between rounded-[24px] border border-white/50 bg-gradient-to-br from-[#EDE9FE]/72 via-[#F3EFFE]/62 to-[#E5E7EB]/68 p-5 backdrop-blur-xl shadow-[0_12px_36px_rgba(15,10,30,0.18),inset_0_1px_0_rgba(255,255,255,0.65)]">
                <p className="self-start text-[13px] font-medium tracking-[-0.01em] text-zinc-800">
                  Subdivision steps
                </p>

                {/* Rotary dial */}
                <button
                  type="button"
                  onClick={() =>
                    setDetailLevel((prev) => (prev >= 48 ? 16 : prev + 8))
                  }
                  aria-label="Cycle subdivision steps"
                  className="group relative my-2 flex h-28 w-28 items-center justify-center rounded-full border border-white/65 bg-gradient-to-br from-[#EDE9FE]/80 to-[#E5E7EB]/80 shadow-[inset_0_2px_8px_rgba(15,23,42,0.08),0_10px_24px_rgba(15,23,42,0.1)] cursor-pointer"
                >
                  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-[#F5F3FF]/95 to-[#F3F4F6]/90 shadow-[0_6px_16px_rgba(15,23,42,0.08)] transition-transform group-hover:scale-[1.03]">
                    <span className="text-[19px] font-medium tracking-tight text-zinc-900">
                      {detailLevel}x
                    </span>
                  </div>
                  <span className="absolute top-3 right-5 h-2 w-2 rounded-full bg-[#EF4444] shadow-[0_0_8px_rgba(239,68,68,0.65)]" />
                </button>

                {/* 3 Mode tiles */}
                <div className="grid w-full grid-cols-3 gap-2">
                  {RENDER_MODES.map((mode) => {
                    const active = renderMode === mode.id;
                    return (
                      <button
                        key={mode.id}
                        type="button"
                        onClick={() => setRenderMode(mode.id)}
                        className={`flex flex-col items-center justify-center gap-1 rounded-2xl border py-2.5 text-[11px] font-medium transition-all cursor-pointer ${
                          active
                            ? "border-white/80 bg-gradient-to-br from-[#F5F3FF]/95 to-[#E5E7EB]/90 text-zinc-950 shadow-sm"
                            : "border-white/45 bg-gradient-to-br from-[#EDE9FE]/45 to-[#E5E7EB]/40 text-zinc-700 hover:from-[#F5F3FF]/75 hover:to-[#E5E7EB]/70 hover:text-zinc-900"
                        }`}
                      >
                        {mode.id === "clay" && (
                          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                            <circle cx="8" cy="8" r="5" stroke="currentColor" strokeWidth="1.4" />
                          </svg>
                        )}
                        {mode.id === "wire" && (
                          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                            <path d="M8 2L13.5 5.2V10.8L8 14L2.5 10.8V5.2L8 2Z" stroke="currentColor" strokeWidth="1.3" />
                            <path d="M8 2V14M2.5 5.2L13.5 10.8M13.5 5.2L2.5 10.8" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.1" />
                          </svg>
                        )}
                        {mode.id === "studio" && (
                          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                            <path d="M8 2L9.5 6.5L14 8L9.5 9.5L8 14L6.5 9.5L2 8L6.5 6.5L8 2Z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
                          </svg>
                        )}
                        <span>{mode.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* CENTER COLUMN: Open empty stage hosting interactive 3D GLB model */}
            <div className="relative flex min-h-[360px] lg:min-h-0 items-center justify-center">
              <GlbModelViewer
                key={activeModelUrl}
                modelUrl={activeModelUrl}
                ambience={ambience}
                renderMode={renderMode}
                autoRotate={isPlaying}
                impulseTrigger={selectedId}
              />
            </div>

            {/* RIGHT COLUMN: Search Bar + Model/Preset List + Render Playback Bar */}
            <div className="flex flex-col gap-4 sm:gap-5">
              {/* Top search & profile row */}
              <div className="flex items-center gap-2.5">
                <div className="flex flex-1 items-center justify-between rounded-full border border-white/50 bg-gradient-to-r from-[#EDE9FE]/72 to-[#E5E7EB]/68 px-4 py-2.5 backdrop-blur-xl shadow-[0_8px_24px_rgba(15,10,30,0.14)]">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search..."
                    aria-label="Search 3D models"
                    className="w-full bg-transparent text-[13px] text-zinc-800 placeholder-zinc-500 outline-none"
                  />
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 16 16"
                    fill="none"
                    className="ml-2 shrink-0 text-zinc-600"
                    aria-hidden="true"
                  >
                    <circle cx="7" cy="7" r="4.5" stroke="currentColor" strokeWidth="1.4" />
                    <path d="M10.5 10.5L13.5 13.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                  </svg>
                </div>

                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Model library"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-white/50 bg-gradient-to-br from-[#EDE9FE]/72 to-[#E5E7EB]/68 text-zinc-700 backdrop-blur-xl shadow-[0_8px_24px_rgba(15,10,30,0.14)] transition-colors hover:from-[#F5F3FF]/85 hover:to-[#E5E7EB]/85 cursor-pointer"
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <rect x="2.5" y="4" width="11" height="9" rx="2" stroke="currentColor" strokeWidth="1.3" />
                    <path d="M5.5 4V3C5.5 2.4 5.9 2 6.5 2H9.5C10.1 2 10.5 2.4 10.5 3V4" stroke="currentColor" strokeWidth="1.3" />
                  </svg>
                </button>

                <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-2xl border border-white/75 shadow-[0_8px_24px_rgba(15,10,30,0.18)]">
                  <Image
                    src="/images/dreamframe-hero.jpg"
                    alt="Creator workspace profile"
                    width={80}
                    height={80}
                    className="h-full w-full object-cover object-[50%_24%] scale-150"
                  />
                  <span className="absolute top-1 left-1 h-2 w-2 rounded-full bg-emerald-400 ring-2 ring-white" />
                </div>
              </div>

              {/* Middle list card: 3D Models */}
              <div className="flex flex-1 flex-col justify-between rounded-[24px] border border-white/50 bg-gradient-to-br from-[#EDE9FE]/72 via-[#F3EFFE]/62 to-[#E5E7EB]/68 p-4 backdrop-blur-xl shadow-[0_12px_36px_rgba(15,10,30,0.18),inset_0_1px_0_rgba(255,255,255,0.65)] overflow-hidden">
                {/* Header */}
                <div className="flex items-center justify-center border-b border-zinc-400/25 pb-3 text-[12px] font-medium">
                  <div className="flex items-center gap-1.5 text-zinc-950">
                    <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <path d="M8 2L13.5 5.2V10.8L8 14L2.5 10.8V5.2L8 2Z" stroke="currentColor" strokeWidth="1.3" />
                    </svg>
                    <span>3D Models</span>
                  </div>
                </div>

                {/* Items list */}
                <div className="my-3 flex flex-1 flex-col justify-center gap-2">
                  {visibleItems.map((item) => {
                    const selected = item.id === selectedId;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() =>
                          handleSelectModel(item.id, Boolean(AUDIO_PLAYLIST_BY_ID[item.id]))
                        }
                        className={`flex items-center gap-3 rounded-full p-1.5 pr-4 text-left transition-all cursor-pointer ${
                          selected
                            ? "bg-gradient-to-r from-[#F5F3FF]/92 to-[#E5E7EB]/88 shadow-[0_6px_18px_rgba(15,23,42,0.08)] ring-1 ring-purple-500/35"
                            : "bg-gradient-to-r from-[#EDE9FE]/48 to-[#E5E7EB]/42 hover:from-[#F5F3FF]/75 hover:to-[#E5E7EB]/70"
                        }`}
                      >
                        <span className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full border border-white/80">
                          <Image
                            src={item.thumb}
                            alt={item.title}
                            width={72}
                            height={72}
                            className="h-full w-full object-cover"
                          />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-[12px] font-medium text-zinc-900">
                            {item.title}
                          </span>
                          <span className="block truncate text-[10px] font-normal text-zinc-600">
                            {item.meta}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                  {visibleItems.length === 0 && (
                    <p className="py-6 text-center text-xs text-zinc-500">
                      No matching assets
                    </p>
                  )}
                </div>
              </div>

              {/* Bottom-right playback / turntable bar */}
              <div className="flex flex-col justify-between rounded-[24px] border border-white/50 bg-gradient-to-br from-[#EDE9FE]/72 via-[#F3EFFE]/62 to-[#E5E7EB]/68 p-4 backdrop-blur-xl shadow-[0_12px_36px_rgba(15,10,30,0.18),inset_0_1px_0_rgba(255,255,255,0.65)]">
                <audio
                  ref={audioRef}
                  preload="metadata"
                  onTimeUpdate={(e) => setAudioTime(e.currentTarget.currentTime)}
                  onLoadedMetadata={(e) => setAudioDuration(e.currentTarget.duration)}
                  onEnded={() => {
                    if (!activePlaylist || activePlaylist.length === 0) return;
                    const nextIdx = (trackIndex + 1) % activePlaylist.length;
                    setTrackIndex(nextIdx);
                    const audio = audioRef.current;
                    if (audio && isPlaying) {
                      audio.src = activePlaylist[nextIdx];
                      void audio.play().catch(() => {});
                    }
                  }}
                />
                <p className="truncate text-center text-[13px] font-medium text-zinc-900">
                  {activeItem.title}
                </p>

                {/* Progress bar */}
                <div className="my-3 flex items-center gap-2 text-[10px] font-medium text-zinc-600">
                  <span>{hasAudio ? formatTime(audioTime) : "0:48"}</span>
                  <div
                    role="slider"
                    aria-label="Audio playback progress"
                    aria-valuemin={0}
                    aria-valuemax={Math.round(audioDuration) || 100}
                    aria-valuenow={Math.round(audioTime)}
                    tabIndex={0}
                    onClick={(e) => {
                      const audio = audioRef.current;
                      if (!audio || !hasAudio || !audioDuration) return;
                      const rect = e.currentTarget.getBoundingClientRect();
                      const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
                      audio.currentTime = ratio * audioDuration;
                      setAudioTime(audio.currentTime);
                    }}
                    className="relative h-1.5 flex-1 rounded-full bg-zinc-400/40 cursor-pointer"
                  >
                    {(() => {
                      const pct =
                        hasAudio && audioDuration > 0
                          ? Math.min(100, (audioTime / audioDuration) * 100)
                          : hasAudio
                            ? 0
                            : 42;
                      return (
                        <>
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-[#EF4444] to-[#A855F7]"
                            style={{ width: `${pct}%` }}
                          />
                          <span
                            className="absolute top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#EF4444] ring-2 ring-white"
                            style={{ left: `${pct}%` }}
                          />
                        </>
                      );
                    })()}
                  </div>
                  <span>{hasAudio && audioDuration > 0 ? formatTime(audioDuration) : "1:54"}</span>
                </div>

                {/* Transport controls */}
                <div className="flex items-center justify-center gap-5 text-zinc-800">
                  <button
                    type="button"
                    aria-label="Previous model"
                    onClick={() => {
                      const idx = STUDIO_ITEMS.findIndex((i) => i.id === selectedId);
                      const prev =
                        STUDIO_ITEMS[(idx - 1 + STUDIO_ITEMS.length) % STUDIO_ITEMS.length];
                      handleSelectModel(prev.id, Boolean(AUDIO_PLAYLIST_BY_ID[prev.id]));
                    }}
                    className="hover:text-zinc-950 cursor-pointer"
                  >
                    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <path d="M4 3.5V12.5M12 4L6.5 8L12 12V4Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    aria-label="Toggle turntable"
                    onClick={handleTogglePlayback}
                    className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-[#F5F3FF]/95 to-[#E5E7EB]/90 text-zinc-900 shadow-sm hover:scale-105 transition-transform cursor-pointer"
                  >
                    {isPlaying ? (
                      <svg width="12" height="12" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                        <path d="M4.5 3V11M9.5 3V11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                      </svg>
                    ) : (
                      <svg width="12" height="12" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                        <path d="M4 3L11 7L4 11V3Z" fill="currentColor" />
                      </svg>
                    )}
                  </button>
                  <button
                    type="button"
                    aria-label="Next model"
                    onClick={() => {
                      const idx = STUDIO_ITEMS.findIndex((i) => i.id === selectedId);
                      const next = STUDIO_ITEMS[(idx + 1) % STUDIO_ITEMS.length];
                      handleSelectModel(next.id, Boolean(AUDIO_PLAYLIST_BY_ID[next.id]));
                    }}
                    className="hover:text-zinc-950 cursor-pointer"
                  >
                    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <path d="M12 3.5V12.5M4 4L9.5 8L4 12V4Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
