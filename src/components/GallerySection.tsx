"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

interface StillItem {
  id: number;
  src: string;
  alt: string;
  objectPosition?: string;
}

const STILLS: StillItem[] = [
  {
    id: 1,
    src: "/gallery/still-1.jpg",
    alt: "Avengers: Doomsday Official Still 1 — Incursion Over New York",
  },
  {
    id: 2,
    src: "/gallery/still-2.jpg",
    alt: "Avengers: Doomsday Official Still 2 — Sovereign of Latveria",
  },
  {
    id: 3,
    src: "/gallery/still-3.jpg",
    alt: "Avengers: Doomsday Official Still 3 — Captain America Flight",
  },
  {
    id: 4,
    src: "/gallery/still-4.jpg",
    alt: "Avengers: Doomsday Official Still 4 — Dimensional Calculations",
  },
  {
    id: 5,
    src: "/gallery/still-5.jpg",
    alt: "Avengers: Doomsday Official Still 5 — Battleworld Confrontation",
    objectPosition: "center 35%",
  },
];

function StillCard({
  still,
  className = "",
  style,
  onSelect,
}: {
  still: StillItem;
  className?: string;
  style?: React.CSSProperties;
  onSelect: (still: StillItem) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onSelect(still)}
      style={style}
      className={`group relative overflow-hidden bg-[#060b07] border border-white/10 text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#14b85a] ${className}`}
      aria-label={`Expand ${still.alt}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={still.src}
        alt={still.alt}
        style={{
          objectPosition: still.objectPosition ?? "center center",
        }}
        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
      />

      {/* Soft Emerald Tint Overlay */}
      <div className="pointer-events-none absolute inset-0 bg-[#14b85a]/12 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      {/* Sliding Left-to-Right Green Top Border Bar */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-[#14b85a] to-[#a7f3d0] transition-transform duration-500 ease-out group-hover:scale-x-100" />

      {/* Top-Right Expand Icon */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-3 right-3 flex h-8 w-8 items-center justify-center border border-white/15 bg-[#030604]/75 font-sans text-sm text-white/85 backdrop-blur-sm transition-all duration-300 group-hover:border-[#14b85a] group-hover:text-[#14b85a]"
      >
        ⤢
      </span>
    </button>
  );
}

export default function GallerySection() {
  const [selectedStill, setSelectedStill] = useState<StillItem | null>(null);

  useEffect(() => {
    if (!selectedStill) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedStill(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedStill]);

  return (
    <section
      id="gallery"
      className="relative bg-[#030604] px-6 py-24 sm:px-10 lg:px-16 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-12 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-4 font-sans text-[11px] font-bold uppercase tracking-[0.45em] text-[#14b85a]">
              GALLERY
            </p>
            <h2 className="font-sans text-5xl sm:text-6xl lg:text-7xl font-black uppercase leading-[0.9] tracking-[-0.04em]">
              <span className="block text-white">Behind the</span>
              <span className="doom-gradient block">Mask.</span>
            </h2>
          </div>

          <p className="font-serif italic text-sm sm:text-base text-[#cbd5e1]/80 max-w-sm">
            Official stills from Avengers: Doomsday. Click any image to expand.
          </p>
        </div>

        {/* Desktop 12-col, 2-row Bento Grid + Full-width Banner */}
        <div className="hidden md:block">
          <div
            className="grid grid-cols-12 gap-[8px]"
            style={{ gridTemplateRows: "42vh 32vh" }}
          >
            <StillCard
              still={STILLS[0]}
              onSelect={setSelectedStill}
              style={{ gridColumn: "1 / 8", gridRow: "1" }}
            />
            <StillCard
              still={STILLS[1]}
              onSelect={setSelectedStill}
              style={{ gridColumn: "8 / 13", gridRow: "1 / 3" }}
            />
            <StillCard
              still={STILLS[2]}
              onSelect={setSelectedStill}
              style={{ gridColumn: "1 / 5", gridRow: "2" }}
            />
            <StillCard
              still={STILLS[3]}
              onSelect={setSelectedStill}
              style={{ gridColumn: "5 / 8", gridRow: "2" }}
            />
          </div>

          <div className="mt-[8px]">
            <StillCard
              still={STILLS[4]}
              onSelect={setSelectedStill}
              className="w-full"
              style={{ height: "28vh" }}
            />
          </div>
        </div>

        {/* Mobile Stacked Grid (< 768px) */}
        <div className="grid grid-cols-2 gap-2 md:hidden">
          <StillCard
            still={STILLS[0]}
            onSelect={setSelectedStill}
            className="col-span-2 aspect-video"
          />
          <StillCard
            still={STILLS[2]}
            onSelect={setSelectedStill}
            className="aspect-square"
          />
          <StillCard
            still={STILLS[3]}
            onSelect={setSelectedStill}
            className="aspect-square"
          />
          <StillCard
            still={STILLS[1]}
            onSelect={setSelectedStill}
            className="col-span-2 aspect-[3/4]"
          />
          <StillCard
            still={STILLS[4]}
            onSelect={setSelectedStill}
            className="col-span-2 h-44"
          />
        </div>

        {/* Bottom Label */}
        <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
          <p className="font-sans text-[10px] font-bold uppercase tracking-[0.38em] text-[#cbd5e1]/65">
            5 OFFICIAL STILLS · AVENGERS: DOOMSDAY 2026
          </p>
          <span className="h-px w-16 bg-[#14b85a]/50" />
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedStill && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setSelectedStill(null)}
            className="fixed inset-0 z-[1000] flex items-center justify-center p-4 sm:p-8"
            style={{
              backgroundColor: "rgba(3, 6, 4, 0.95)",
              backdropFilter: "blur(16px)",
            }}
            role="dialog"
            aria-modal="true"
            aria-label={selectedStill.alt}
          >
            <button
              type="button"
              onClick={() => setSelectedStill(null)}
              aria-label="Close lightbox"
              className="fixed top-6 right-6 z-20 flex h-11 w-11 cursor-pointer items-center justify-center border border-white/20 bg-black/70 font-sans text-2xl text-white transition-colors hover:border-[#14b85a] hover:text-[#14b85a]"
            >
              ×
            </button>

            <motion.img
              src={selectedStill.src}
              alt={selectedStill.alt}
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[88vh] max-w-[90vw] object-contain border border-white/10 shadow-[0_24px_80px_rgba(0,0,0,0.95)]"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
