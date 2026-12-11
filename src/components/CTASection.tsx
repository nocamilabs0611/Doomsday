"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { showToast } from "@/components/Toast";

gsap.registerPlugin(ScrollTrigger);

const TOTAL_FOOTER_FRAMES = 277;
const FORMAT_BADGES = ["PG-13", "IMAX", "4DX", "Dolby Cinema"];

function getFooterFramePath(index: number): string {
  const padded = String(index + 1).padStart(3, "0");
  return `/footer-frames/frame-${padded}.jpg`;
}

export default function CTASection() {
  const containerRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const framesRef = useRef<HTMLImageElement[]>([]);
  const currentFrameRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const context = canvas.getContext("2d");
    if (!context) return;

    const drawFrame = (index: number) => {
      const clampedIndex = Math.max(0, Math.min(TOTAL_FOOTER_FRAMES - 1, index));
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

    const images: HTMLImageElement[] = [];
    for (let i = 0; i < TOTAL_FOOTER_FRAMES; i++) {
      const img = new Image();
      img.src = getFooterFramePath(i);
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
        frame: TOTAL_FOOTER_FRAMES - 1,
        ease: "none",
        scrollTrigger: {
          trigger: container,
          start: "top top",
          end: "bottom bottom",
          scrub: 1.5,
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

  const handleGetTickets = () => {
    showToast("Tickets Available!", "Book your seats for December 18, 2026");
  };

  const handleWatchTrailer = () => {
    const el = document.querySelector("#trailers");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="tickets"
      ref={containerRef}
      className="relative h-[350vh] md:h-[500vh] w-full bg-[#030604]"
      aria-label="Get Tickets Call to Action"
    >
      <div className="sticky top-0 flex h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#010201]">
        {/* Scrubbed Canvas */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 h-full w-full block"
        />

        {/* Atmospheric Overlays */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at center, rgba(3,6,4,0.35) 20%, rgba(1,2,1,0.82) 75%, #010201 100%)",
          }}
        />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#030604] to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#010201] to-transparent" />
        <div className="hex-bg pointer-events-none absolute inset-0" />

        {/* Faint Concentric Geometric Latverian / Multiverse Crest SVG (5 concentric rings + 12 radial spokes) */}
        <svg
          aria-hidden="true"
          viewBox="0 0 600 600"
          className="pointer-events-none absolute left-1/2 top-1/2 h-[76vmin] w-[76vmin] -translate-x-1/2 -translate-y-1/2 opacity-[0.12]"
        >
          {[90, 140, 190, 240, 290].map((r) => (
            <circle
              key={r}
              cx="300"
              cy="300"
              r={r}
              fill="none"
              stroke="#14b85a"
              strokeWidth="1"
            />
          ))}
          {Array.from({ length: 12 }).map((_, i) => {
            const angle = (i * 30 * Math.PI) / 180;
            const x1 = Number((300 + Math.cos(angle) * 60).toFixed(2));
            const y1 = Number((300 + Math.sin(angle) * 60).toFixed(2));
            const x2 = Number((300 + Math.cos(angle) * 295).toFixed(2));
            const y2 = Number((300 + Math.sin(angle) * 295).toFixed(2));
            return (
              <line
                key={i}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="#14b85a"
                strokeWidth="0.8"
              />
            );
          })}
        </svg>

        {/* Top h-12 Cinema Bar */}
        <div className="relative z-10 h-12 w-full bg-black/75 border-b border-[#14b85a]/20" />

        {/* Centered Call-To-Action Stack */}
        <div className="relative z-20 mx-auto flex max-w-3xl flex-col items-center px-6 text-center">
          <div className="mb-5 border border-[#14b85a]/50 bg-[#14b85a]/10 px-4 py-1.5 font-sans text-[10px] font-black uppercase tracking-[0.45em] text-[#14b85a]">
            MARVEL STUDIOS
          </div>

          <h2 className="font-sans font-black uppercase leading-[0.88] tracking-[-0.04em]">
            <span className="block text-[clamp(3rem,9vw,6.75rem)] text-white">
              AVENGERS
            </span>
            <span
              className="block italic text-[clamp(3rem,9vw,6.75rem)] text-[#14b85a]"
              style={{
                textShadow: "0 0 38px rgba(20, 184, 90, 0.55)",
              }}
            >
              DOOMSDAY
            </span>
          </h2>

          <p className="mt-5 font-sans text-[11px] sm:text-xs font-bold uppercase tracking-[0.42em] text-[#cbd5e1]/85">
            ONLY IN CINEMAS · DECEMBER 18, 2026
          </p>

          {/* Stacked Action Buttons */}
          <div className="mt-8 flex flex-col gap-3 w-full max-w-xs">
            <button
              type="button"
              onClick={handleGetTickets}
              className="w-full cursor-pointer bg-[#14b85a] px-8 py-4 font-sans text-xs font-black uppercase tracking-[0.28em] text-[#030604] transition-all duration-300 hover:bg-[#19d167] hover:shadow-[0_0_28px_rgba(20,184,90,0.65)]"
            >
              GET TICKETS NOW
            </button>
            <button
              type="button"
              onClick={handleWatchTrailer}
              className="w-full cursor-pointer border border-[#14b85a]/60 bg-transparent px-8 py-3.5 font-sans text-xs font-black uppercase tracking-[0.28em] text-white transition-all duration-300 hover:border-[#14b85a] hover:bg-[#14b85a]/12"
            >
              WATCH TRAILER
            </button>
          </div>

          {/* Format Badges Row */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
            {FORMAT_BADGES.map((badge) => (
              <span
                key={badge}
                className="border border-white/15 bg-black/50 px-3 py-1 font-sans text-[10px] font-bold uppercase tracking-[0.25em] text-[#cbd5e1]/80"
              >
                {badge}
              </span>
            ))}
          </div>
        </div>

        {/* Bottom h-12 Cinema Bar + Pinned Inline Footer Bar */}
        <footer className="relative z-20 flex min-h-12 w-full flex-wrap items-center justify-between gap-3 border-t border-[#14b85a]/25 bg-[#010201]/95 px-6 py-2.5 sm:px-10">
          <div className="flex items-center gap-2.5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/doom-logo.png"
              alt="Avengers: Doomsday"
              width={22}
              height={22}
              className="h-[22px] w-[22px] object-contain drop-shadow-[0_0_8px_rgba(20,184,90,0.6)]"
            />
            <span className="font-sans text-[10px] font-black uppercase tracking-[0.26em] text-white">
              AVENGERS: DOOMSDAY
            </span>
          </div>

          <p className="font-sans text-[10px] tracking-wider text-[#cbd5e1]/55">
            © 2026 Marvel Characters, Inc. Fan tribute.
          </p>

          <div className="hidden sm:flex items-center gap-5 font-sans text-[10px] font-bold uppercase tracking-[0.22em] text-[#cbd5e1]/70">
            <button
              type="button"
              onClick={() =>
                showToast(
                  "Privacy Policy",
                  "This is a fan tribute site. No personal data is collected."
                )
              }
              className="cursor-pointer transition-colors hover:text-[#14b85a]"
            >
              Privacy
            </button>
            <button
              type="button"
              onClick={() =>
                showToast(
                  "Terms of Use",
                  "Fan content. Not affiliated with Marvel Studios."
                )
              }
              className="cursor-pointer transition-colors hover:text-[#14b85a]"
            >
              Terms
            </button>
            <button
              type="button"
              onClick={() =>
                showToast("Contact", "doomsdayfan@marvel2026.com")
              }
              className="cursor-pointer transition-colors hover:text-[#14b85a]"
            >
              Contact
            </button>
          </div>
        </footer>
      </div>
    </section>
  );
}
