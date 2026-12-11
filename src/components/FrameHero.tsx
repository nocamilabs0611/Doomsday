"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useCountdown } from "@/hooks/useCountdown";

gsap.registerPlugin(ScrollTrigger);

const TOTAL_FRAMES = 256;

const STORY_CAPTIONS = [
  {
    start: 0.05,
    end: 0.21,
    quote: "The multiverse is collapsing.",
    sub: "TIMELINES SHATTER. REALITIES COLLIDE.",
  },
  {
    start: 0.28,
    end: 0.44,
    quote: "A familiar face returns.",
    sub: "BEHIND AN IRON MASK. WITH ABSOLUTE WILL.",
  },
  {
    start: 0.52,
    end: 0.68,
    quote: "Earth's mightiest stand divided.",
    sub: "NO SHIELD. NO SENTRY. NO GUARANTEES.",
  },
  {
    start: 0.76,
    end: 0.92,
    quote: "Doomsday has arrived",
    sub: "ONLY ONE RULER CAN SAVE WHAT REMAINS.",
  },
];

function getFramePath(index: number): string {
  const padded = String(index + 1).padStart(4, "0");
  return `/frames/frame_${padded}.jpg`;
}

export default function FrameHero() {
  const containerRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const framesRef = useRef<HTMLImageElement[]>([]);
  const currentFrameRef = useRef(0);
  const [progress, setProgress] = useState(0);
  const countdown = useCountdown();

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const context = canvas.getContext("2d");
    if (!context) return;

    const drawFrame = (index: number) => {
      const clampedIndex = Math.max(0, Math.min(TOTAL_FRAMES - 1, index));
      const img = framesRef.current[clampedIndex];
      if (!img || !img.complete || img.naturalWidth === 0) return;

      const cw = canvas.width;
      const ch = canvas.height;
      if (cw === 0 || ch === 0) return;

      const scale = Math.max(cw / img.naturalWidth, ch / img.naturalHeight);
      const drawWidth = img.naturalWidth * scale;
      const drawHeight = img.naturalHeight * scale;
      const offsetX = (cw - drawWidth) / 2;
      const offsetY = (ch - drawHeight) / 2;

      context.clearRect(0, 0, cw, ch);
      context.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    };

    const handleResize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const vw = canvas.clientWidth || window.innerWidth;
      const vh = canvas.clientHeight || window.innerHeight;
      canvas.width = Math.floor(vw * dpr);
      canvas.height = Math.floor(vh * dpr);
      drawFrame(currentFrameRef.current);
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    // Preload all 134 JPEG frames
    const images: HTMLImageElement[] = [];
    for (let i = 0; i < TOTAL_FRAMES; i++) {
      const img = new Image();
      img.src = getFramePath(i);
      if (i === 0) {
        img.onload = () => {
          if (currentFrameRef.current === 0) {
            drawFrame(0);
          }
        };
      }
      images.push(img);
    }
    framesRef.current = images;

    const frameState = { frame: 0 };

    const ctx = gsap.context(() => {
      gsap.to(frameState, {
        frame: TOTAL_FRAMES - 1,
        ease: "none",
        scrollTrigger: {
          trigger: container,
          start: "top top",
          end: "bottom bottom",
          scrub: 3,
          onUpdate: (self) => {
            setProgress(self.progress);
          },
        },
        onUpdate: () => {
          const nextIndex = Math.round(frameState.frame);
          if (nextIndex !== currentFrameRef.current) {
            currentFrameRef.current = nextIndex;
            drawFrame(nextIndex);
          } else if (nextIndex === 0) {
            drawFrame(0);
          }
        },
      });
    }, containerRef);

    return () => {
      window.removeEventListener("resize", handleResize);
      ctx.revert();
    };
  }, []);

  // Initial title block fades out & lifts -40px around scroll 0.06
  const titleOpacity = Math.max(0, Math.min(1, 1 - progress / 0.06));
  const titleTranslateY = Math.min(1, progress / 0.06) * -40;

  // Countdown overlay fades in around scroll 0.5
  const countdownOpacity = Math.max(
    0,
    Math.min(1, (progress - 0.5) / 0.08)
  );

  const tickerText = "◆ Avengers: Doomsday — December 18, 2026 — Only In Cinemas ◆";

  return (
    <section
      ref={containerRef}
      className="relative h-[1200vh] md:h-[1600vh] w-full bg-[#030604]"
      aria-label="Avengers: Doomsday Cinematic Hero"
    >
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden bg-[#030604]">
        {/* Scrubbed Full-Screen Canvas */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 h-full w-full block"
        />

        {/* Atmospheric Radial Dark Vignette */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at center, transparent 35%, rgba(3, 6, 4, 0.72) 80%, rgba(3, 6, 4, 0.96) 100%)",
          }}
        />

        {/* Top & Bottom Dark Fades */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-[#030604] via-[#030604]/50 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-[#030604] via-[#030604]/65 to-transparent" />

        {/* Hex Grid Overlay */}
        <div className="hex-bg pointer-events-none absolute inset-0" />

        {/* Subtle Animated Horizontal Emerald Scanline Sweep */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div
            className="absolute inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#14b85a]/40 to-transparent shadow-[0_0_24px_rgba(20,184,90,0.45)]"
            style={{
              animation: "scanSweep 7s linear infinite",
            }}
          />
        </div>

        {/* Top h-14 Semi-Transparent Black Letterbox Bar */}
        <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-14 bg-black/55 border-b border-[#14b85a]/10" />

        {/* Initial Centered Title Block */}
        <div
          className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center px-6 text-center"
          style={{
            opacity: titleOpacity,
            transform: `translate3d(0, ${titleTranslateY}px, 0)`,
          }}
        >
          <p className="mb-4 font-sans text-[11px] sm:text-xs font-bold uppercase tracking-[0.55em] text-[#cbd5e1]">
            MARVEL STUDIOS PRESENTS
          </p>
          <h1 className="font-sans font-black uppercase leading-[0.86] tracking-[-0.04em]">
            <span className="block text-[clamp(3.25rem,11vw,9rem)] text-white">
              AVENGERS
            </span>
            <span
              className="block italic text-[clamp(3.25rem,11vw,9rem)] text-[#14b85a]"
              style={{
                textShadow:
                  "0 0 42px rgba(20, 184, 90, 0.55), 0 0 90px rgba(20, 184, 90, 0.25)",
              }}
            >
              DOOMSDAY
            </span>
          </h1>
          <div className="mt-7 flex items-center gap-4 sm:gap-6">
            <span className="h-px w-10 sm:w-20 bg-[#14b85a]/70" />
            <span className="font-sans text-[10px] sm:text-xs font-bold uppercase tracking-[0.38em] text-[#f0f2f0]/90">
              IN CINEMAS DECEMBER 18, 2026
            </span>
            <span className="h-px w-10 sm:w-20 bg-[#14b85a]/70" />
          </div>
        </div>

        {/* 4 Scroll-Driven Bottom-Left Story Captions */}
        <div className="pointer-events-none absolute bottom-24 left-6 right-6 sm:left-12 sm:right-auto z-20 max-w-xl">
          {STORY_CAPTIONS.map((caption) => {
            const fadeWindow = 0.04;
            let opacity = 0;
            if (progress >= caption.start && progress <= caption.end) {
              const fadeIn = Math.min(1, (progress - caption.start) / fadeWindow);
              const fadeOut = Math.min(1, (caption.end - progress) / fadeWindow);
              opacity = Math.min(fadeIn, fadeOut);
            }

            return (
              <div
                key={caption.sub}
                className="absolute bottom-0 left-0 transition-transform duration-300"
                style={{
                  opacity,
                  transform: `translate3d(0, ${(1 - opacity) * 14}px, 0)`,
                }}
              >
                <p className="font-serif italic text-2xl sm:text-4xl text-white leading-tight drop-shadow-[0_4px_20px_rgba(0,0,0,0.9)]">
                  &ldquo;{caption.quote}&rdquo;
                </p>
                <p className="mt-2 font-sans text-[10px] sm:text-xs font-black uppercase tracking-[0.32em] text-[#14b85a]">
                  {caption.sub}
                </p>
              </div>
            );
          })}
        </div>

        {/* Top-Right Countdown Overlay (fades in at scroll 0.5) */}
        <div
          className="pointer-events-none absolute top-24 right-6 sm:right-10 z-20 transition-transform duration-300"
          style={{
            opacity: countdownOpacity,
            transform: `translate3d(0, ${(1 - countdownOpacity) * -12}px, 0)`,
          }}
        >
          <p className="mb-2 text-right font-sans text-[10px] font-bold uppercase tracking-[0.42em] text-[#14b85a]">
            RELEASING IN
          </p>
          <div className="flex items-center gap-1.5 sm:gap-2 font-sans tabular-nums">
            {[
              { label: "D", value: countdown.days },
              { label: "H", value: countdown.hours },
              { label: "M", value: countdown.minutes },
              { label: "S", value: countdown.seconds },
            ].map((item, idx) => (
              <div key={item.label} className="flex items-center gap-1.5 sm:gap-2">
                <div className="min-w-[46px] sm:min-w-[54px] border border-white/10 border-t-2 border-t-[#14b85a] bg-[#030604]/80 backdrop-blur-md px-2.5 py-2 text-center shadow-[0_8px_24px_rgba(0,0,0,0.6)]">
                  <div className="text-lg sm:text-xl font-black text-white leading-none">
                    {item.value}
                  </div>
                  <div className="mt-1 text-[9px] font-bold tracking-[0.25em] text-[#cbd5e1]/70">
                    {item.label}
                  </div>
                </div>
                {idx < 3 && (
                  <span className="text-sm font-black text-[#14b85a]/75">:</span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Center Scroll Cue */}
        <div
          className="pointer-events-none absolute bottom-16 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 transition-opacity duration-300"
          style={{ opacity: Math.max(0, 1 - progress * 8) }}
        >
          <span className="animate-pulse font-sans text-[9px] font-bold uppercase tracking-[0.55em] text-[#cbd5e1]/80">
            SCROLL
          </span>
          <span className="h-8 w-px bg-gradient-to-b from-[#14b85a] to-transparent" />
        </div>

        {/* Bottom h-14 Letterbox Ticker Bar */}
        <div className="absolute inset-x-0 bottom-0 z-30 flex h-14 items-center overflow-hidden border-t border-[#14b85a]/45 bg-[#000000]">
          <div className="ticker-track flex w-max items-center whitespace-nowrap font-sans text-[11px] font-bold uppercase tracking-[0.34em] text-[#f0f2f0]/85">
            {Array.from({ length: 8 }).map((_, i) => (
              <span key={i} className="px-6 text-[#cbd5e1]">
                <span className="text-[#14b85a]">◆</span>{" "}
                {tickerText.replace(/^◆\s*/, "").replace(/\s*◆$/, "")}{" "}
                <span className="text-[#14b85a]">◆</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes scanSweep {
          0% {
            top: -5%;
            opacity: 0;
          }
          15% {
            opacity: 0.7;
          }
          85% {
            opacity: 0.7;
          }
          100% {
            top: 105%;
            opacity: 0;
          }
        }
      `}</style>
    </section>
  );
}
