"use client";

import { useEffect, useRef, type RefObject } from "react";

const TOTAL_FRAMES = 60;
const PRELOAD_CONCURRENCY = 2;

function getFrameSrc(index: number): string {
  const frameNumber = String(index + 1).padStart(3, "0");
  return `/frames/ezgif-frame-${frameNumber}.png`;
}

function buildProgressiveOrder(): number[] {
  const seen = new Set<number>([0]);
  const order: number[] = [];

  // Prioritize evenly spaced keyframes so rapid scrubbing always has a crisp nearby frame
  const milestones = [59, 10, 20, 30, 40, 50, 5, 15, 25, 35, 45, 55];
  for (const idx of milestones) {
    if (!seen.has(idx)) {
      seen.add(idx);
      order.push(idx);
    }
  }

  for (let i = 1; i < TOTAL_FRAMES; i += 1) {
    if (!seen.has(i)) {
      seen.add(i);
      order.push(i);
    }
  }

  return order;
}

function findNearestLoaded(
  frames: (HTMLImageElement | null)[],
  targetIndex: number
): HTMLImageElement | null {
  if (frames[targetIndex]) return frames[targetIndex];
  for (let offset = 1; offset < TOTAL_FRAMES; offset += 1) {
    const forward = targetIndex + offset;
    if (forward < TOTAL_FRAMES && frames[forward]) return frames[forward];
    const backward = targetIndex - offset;
    if (backward >= 0 && frames[backward]) return frames[backward];
  }
  return null;
}

function drawImageCover(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  canvasWidth: number,
  canvasHeight: number
): void {
  const iw = img.naturalWidth;
  const ih = img.naturalHeight;
  if (!iw || !ih || !canvasWidth || !canvasHeight) return;

  const imgRatio = iw / ih;
  const canvasRatio = canvasWidth / canvasHeight;

  let drawW = canvasWidth;
  let drawH = canvasHeight;
  let offsetX = 0;
  let offsetY = 0;

  if (canvasRatio > imgRatio) {
    drawW = canvasWidth;
    drawH = canvasWidth / imgRatio;
    offsetY = (canvasHeight - drawH) * 0.5;
  } else {
    drawH = canvasHeight;
    drawW = canvasHeight * imgRatio;
    offsetX = (canvasWidth - drawW) * 0.5;
  }

  ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
}

interface ScrollSequenceCanvasProps {
  containerRef: RefObject<HTMLDivElement | null>;
}

export default function ScrollSequenceCanvas({
  containerRef,
}: ScrollSequenceCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    let cancelled = false;
    const frames: (HTMLImageElement | null)[] = new Array(TOTAL_FRAMES).fill(
      null
    );

    let canvasWidth = 0;
    let canvasHeight = 0;
    let targetFrame = 0;
    let currentFrame = 0;
    let lastDrawnFrame = -1;
    let needsRedraw = true;
    let rafId = 0;
    let lastTime = performance.now();

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let prefersReducedMotion = motionQuery.matches;

    const computeScrollTarget = (): number => {
      const container = containerRef.current;
      if (!container) return 0;
      const rect = container.getBoundingClientRect();
      const scrollable = Math.max(1, container.offsetHeight - window.innerHeight);
      const scrolled = Math.min(scrollable, Math.max(0, -rect.top));
      const progress = scrolled / scrollable;
      return progress * (TOTAL_FRAMES - 1);
    };

    const syncCanvasSize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const nextW = Math.max(1, Math.floor(rect.width * dpr));
      const nextH = Math.max(1, Math.floor(rect.height * dpr));
      if (canvas.width !== nextW || canvas.height !== nextH) {
        canvas.width = nextW;
        canvas.height = nextH;
      }
      canvasWidth = nextW;
      canvasHeight = nextH;
      needsRedraw = true;
    };

    const renderFrame = (frameFloat: number) => {
      if (!canvasWidth || !canvasHeight) return;

      const clamped = Math.min(TOTAL_FRAMES - 1, Math.max(0, frameFloat));
      const baseIndex = Math.floor(clamped);
      const nextIndex = Math.min(TOTAL_FRAMES - 1, baseIndex + 1);
      const blend = clamped - baseIndex;

      const baseImg = findNearestLoaded(frames, baseIndex);
      if (!baseImg) return;

      ctx.globalAlpha = 1;
      ctx.fillStyle = "#000000";
      ctx.fillRect(0, 0, canvasWidth, canvasHeight);
      drawImageCover(ctx, baseImg, canvasWidth, canvasHeight);

      if (blend > 0.01 && nextIndex !== baseIndex) {
        const nextImg = frames[nextIndex];
        if (nextImg) {
          ctx.globalAlpha = blend;
          drawImageCover(ctx, nextImg, canvasWidth, canvasHeight);
          ctx.globalAlpha = 1;
        }
      }

      lastDrawnFrame = clamped;
      needsRedraw = false;
    };

    const loadSingleFrame = (index: number): Promise<void> =>
      new Promise((resolve) => {
        if (cancelled) {
          resolve();
          return;
        }
        const img = new Image();
        img.decoding = "async";
        img.src = getFrameSrc(index);

        const commit = () => {
          if (cancelled) {
            resolve();
            return;
          }
          frames[index] = img;
          needsRedraw = true;
          if (prefersReducedMotion) {
            renderFrame(currentFrame);
          }
          resolve();
        };

        img.onload = () => {
          if (typeof img.decode === "function") {
            img.decode().then(commit).catch(commit);
          } else {
            commit();
          }
        };
        img.onerror = () => resolve();
      });

    // Load Frame 1 immediately, then progressively preload frames 2..60
    const startPreload = async () => {
      await loadSingleFrame(0);
      const queue = buildProgressiveOrder();
      let cursor = 0;

      const worker = async () => {
        while (!cancelled) {
          const nextPos = cursor;
          cursor += 1;
          if (nextPos >= queue.length) return;
          await loadSingleFrame(queue[nextPos]);
          await new Promise<void>((r) => setTimeout(r, 16));
        }
      };

      const workers = Array.from({ length: PRELOAD_CONCURRENCY }, () =>
        worker()
      );
      await Promise.all(workers);
    };

    const handleScroll = () => {
      targetFrame = computeScrollTarget();
      if (prefersReducedMotion) {
        currentFrame = targetFrame;
        renderFrame(currentFrame);
      }
    };

    const handleResize = () => {
      syncCanvasSize();
      targetFrame = computeScrollTarget();
      if (prefersReducedMotion) {
        currentFrame = targetFrame;
        renderFrame(currentFrame);
      }
    };

    const tick = (now: number) => {
      if (cancelled) return;

      targetFrame = computeScrollTarget();
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      const diff = targetFrame - currentFrame;
      if (Math.abs(diff) < 0.001) {
        currentFrame = targetFrame;
      } else {
        const ease = 1 - Math.exp(-12 * dt);
        currentFrame += diff * ease;
      }

      if (
        needsRedraw ||
        Math.abs(currentFrame - lastDrawnFrame) > 0.0008
      ) {
        renderFrame(currentFrame);
      }

      rafId = window.requestAnimationFrame(tick);
    };

    const handleMotionChange = (e: MediaQueryListEvent) => {
      prefersReducedMotion = e.matches;
      window.cancelAnimationFrame(rafId);
      if (prefersReducedMotion) {
        currentFrame = computeScrollTarget();
        renderFrame(currentFrame);
      } else {
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(tick);
      }
    };

    syncCanvasSize();
    targetFrame = computeScrollTarget();
    currentFrame = targetFrame;

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });
    motionQuery.addEventListener("change", handleMotionChange);

    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(handleResize)
        : null;
    if (resizeObserver) {
      resizeObserver.observe(canvas);
    }

    void startPreload();

    if (!prefersReducedMotion) {
      lastTime = performance.now();
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
      motionQuery.removeEventListener("change", handleMotionChange);
      resizeObserver?.disconnect();
    };
  }, [containerRef]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full block"
    />
  );
}
