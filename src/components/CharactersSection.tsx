"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

interface CharacterItem {
  id: string;
  name: string;
  color: string;
  image: string;
  scale: number;
  bio: string;
}

const CHARACTERS: CharacterItem[] = [
  {
    id: "doom",
    name: "Doctor Doom",
    color: "#14b85a",
    image: "/characters/doom.png",
    scale: 0.8,
    bio: "Supreme ruler of Latveria and master of both arcane sorcery and hyper-advanced science. Wearing a face that haunts Earth's greatest heroes, Victor Von Doom believes only his iron rule can save the multiverse from total annihilation.",
  },
  {
    id: "thor",
    name: "Thor",
    color: "#ffcc34",
    image: "/characters/thor.png",
    scale: 0.8,
    bio: "God of Thunder and battle-scarred survivor of cosmic wars. Armed with Stormbreaker, Thor enters the fray knowing this battle will test the limits of immortality itself.",
  },
  {
    id: "steve-rogers",
    name: "Steve Rogers",
    color: "#494a4b",
    image: "/characters/steve-rogers.png",
    scale: 0.8,
    bio: "The first Avenger, pulled back from the quiet life he earned when the multiverse begins to unravel. Even without the mantle, Steve Rogers stands as the moral compass of a fractured world.",
  },
  {
    id: "sam-cap",
    name: "Captain Falcon",
    color: "#3b82f6",
    image: "/characters/sam-cap.png",
    scale: 0.8,
    bio: "Carrying the shield in a fractured world, Sam Wilson must rally a scattered generation of heroes — and bridge divided teams — before the incursion reaches Earth-616.",
  },
  {
    id: "reed",
    name: "Mister Fantastic",
    color: "#06b6d4",
    image: "/characters/reed.png",
    scale: 0.78,
    bio: "The sharpest scientific mind across realities. Having witnessed the collapse of worlds firsthand, Reed Richards races against time to decode Doom's dimensional architecture.",
  },
  {
    id: "wanda",
    name: "Scarlet Witch",
    color: "#f02f21",
    image: "/characters/wanda.png",
    scale: 0.78,
    bio: "Wielder of Chaos Magic and nexus being of Earth-616. As reality itself splinters under Doom's incursion, Wanda Maximoff's unstable power may be the only force capable of rewriting fate.",
  },
];

const SOCIAL_LINKS = [
  {
    name: "Facebook",
    href: "https://www.facebook.com/MarvelStudios",
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5H16.7V5c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1V11H7.6v3h2.7v8h3.2z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/marvelstudios",
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
      </svg>
    ),
  },
  {
    name: "X",
    href: "https://x.com/MarvelStudios",
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/@marvel",
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.2 31.2 0 0 0 0 12a31.2 31.2 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.2 31.2 0 0 0 24 12a31.2 31.2 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z" />
      </svg>
    ),
  },
];

export default function CharactersSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [interactionTick, setInteractionTick] = useState(0);

  const active = CHARACTERS[activeIndex];

  // Preload all 4 character cutout PNGs on mount
  useEffect(() => {
    CHARACTERS.forEach((char) => {
      const img = new Image();
      img.src = char.image;
    });
  }, []);

  const selectCharacter = useCallback((index: number) => {
    setActiveIndex((index + CHARACTERS.length) % CHARACTERS.length);
    setInteractionTick((t) => t + 1);
  }, []);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % CHARACTERS.length);
    setInteractionTick((t) => t + 1);
  }, []);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + CHARACTERS.length) % CHARACTERS.length);
    setInteractionTick((t) => t + 1);
  }, []);

  // Auto-advance every 2000ms (resets on manual click or dot selection)
  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % CHARACTERS.length);
    }, 2000);
    return () => window.clearInterval(timer);
  }, [interactionTick]);

  // ArrowLeft / ArrowRight keyboard navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        handlePrev();
      } else if (e.key === "ArrowRight") {
        handleNext();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleNext, handlePrev]);

  return (
    <section
      id="cast"
      className="relative h-[100svh] min-h-[600px] md:min-h-[680px] w-full overflow-hidden bg-[#030604]"
    >
      {/* Dynamic Radial Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-all duration-700"
        style={{
          background: `radial-gradient(circle at 72% 48%, ${active.color}2e 0%, ${active.color}0d 35%, rgba(3,6,4,0.96) 72%)`,
        }}
      />

      {/* Right-Edge Diagonal Clipped Polygon Accent Stripe */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-[46%] md:block transition-colors duration-700"
        style={{
          clipPath: "polygon(34% 0%, 100% 0%, 100% 100%, 4% 100%)",
          background: `linear-gradient(155deg, ${active.color}30 0%, ${active.color}0f 55%, rgba(3,6,4,0.92) 100%)`,
        }}
      />

      {/* Desktop Layout */}
      <div className="relative z-10 hidden h-full w-full md:flex flex-col justify-between px-12 lg:px-16 py-10">
        {/* Giant Faint MARVEL Watermark Behind Left Side */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-8 top-1/2 -translate-y-1/2 select-none font-sans text-[clamp(8rem,18vw,17rem)] font-black uppercase tracking-[-0.06em] leading-none text-white/[0.03]"
        >
          MARVEL
        </div>

        {/* Top Header */}
        <div className="relative z-20 flex items-center justify-between pt-8">
          <span
            className="font-sans text-xl font-black uppercase tracking-[0.22em] transition-colors duration-500 px-2.5 py-0.5 text-[#030604]"
            style={{ backgroundColor: active.color }}
          >
            MARVEL
          </span>

          {/* 3 Stacked Horizontal Lines */}
          <div className="flex flex-col items-end gap-1.5" aria-hidden="true">
            <span className="h-[2px] w-7 bg-white/80" />
            <span
              className="h-[2px] w-5 transition-colors duration-500"
              style={{ backgroundColor: active.color }}
            />
            <span className="h-[2px] w-7 bg-white/80" />
          </div>
        </div>

        {/* Main Split Area */}
        <div className="relative z-20 grid flex-1 min-h-0 grid-cols-12 items-end gap-8 pb-2">
          {/* Bottom-Left Info Block */}
          <div className="col-span-6 lg:col-span-5 pb-4">
            <p className="font-sans text-[11px] font-bold uppercase tracking-[0.34em] text-[#cbd5e1]/60 mb-3">
              Home / <span className="text-white/90">CHARACTERS</span>
            </p>

            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <h2
                  className="font-sans text-5xl lg:text-6xl font-black uppercase tracking-[-0.03em] leading-[0.95] transition-colors duration-500"
                  style={{
                    color: active.color,
                    textShadow: `0 0 36px ${active.color}40`,
                  }}
                >
                  {active.name}
                </h2>
                <p className="mt-5 font-serif text-base lg:text-lg leading-relaxed text-[#f0f2f0]/85 max-w-lg">
                  {active.bio}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* External Marvel Studios Social Links */}
            <div className="mt-8 flex items-center gap-3">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Marvel Studios on ${social.name}`}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-[#cbd5e1] transition-all duration-300 hover:border-white/40 hover:text-white hover:scale-105"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Right Character Cutout Frame + Controls */}
          <div className="col-span-6 lg:col-span-7 relative flex h-full flex-col justify-end items-center">
            <div className="relative h-[68vh] w-full flex items-end justify-center overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.img
                  key={active.id}
                  src={active.image}
                  alt={active.name}
                  initial={{ opacity: 0, y: 24, scale: active.scale * 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: active.scale }}
                  exit={{ opacity: 0, y: -16, scale: active.scale * 0.98 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  style={{ transformOrigin: "bottom center" }}
                  className="h-full w-auto max-w-full object-contain object-bottom select-none drop-shadow-[0_20px_50px_rgba(0,0,0,0.9)]"
                />
              </AnimatePresence>
            </div>

            {/* Bottom Control Bar Aligned Under Character Frame */}
            <div className="mt-2 flex items-center gap-5">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous character"
                className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/[0.06] backdrop-blur-md text-white transition-all hover:bg-white/15 hover:scale-105"
              >
                ←
              </button>

              <div className="flex items-center gap-2">
                {CHARACTERS.map((char, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={char.id}
                      type="button"
                      onClick={() => selectCharacter(idx)}
                      aria-label={`Select ${char.name}`}
                      className="h-2 cursor-pointer rounded-full transition-all duration-300"
                      style={{
                        width: isActive ? "28px" : "8px",
                        backgroundColor: isActive
                          ? active.color
                          : "rgba(255,255,255,0.28)",
                      }}
                    />
                  );
                })}
              </div>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Next character"
                className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full font-sans font-black text-[#030604] transition-all duration-300 hover:scale-105"
                style={{
                  backgroundColor: active.color,
                  boxShadow: `0 0 22px ${active.color}66`,
                }}
              >
                →
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Layout (max-width: 767px) */}
      <div className="relative z-10 flex h-full w-full flex-col md:hidden">
        {/* Top 55% Hero Image Pane */}
        <div className="relative h-[55%] w-full overflow-hidden flex items-end justify-center pt-16">
          <AnimatePresence mode="wait">
            <motion.img
              key={active.id}
              src={active.image}
              alt={active.name}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: active.scale }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.35 }}
              style={{ transformOrigin: "bottom center" }}
              className="h-full w-auto object-contain object-bottom"
            />
          </AnimatePresence>
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#030604] to-transparent" />
        </div>

        {/* Bottom 45% Info + Full-Width Bottom Nav Bar */}
        <div className="flex h-[45%] flex-col justify-between px-6 pb-6 pt-2">
          <div>
            <p className="font-sans text-[10px] font-bold uppercase tracking-[0.34em] text-[#cbd5e1]/65">
              Home / CHARACTERS
            </p>
            <h2
              className="mt-1.5 font-sans text-3xl font-black uppercase tracking-[-0.03em] transition-colors duration-500"
              style={{ color: active.color }}
            >
              {active.name}
            </h2>
            <p className="mt-2 font-serif text-sm leading-relaxed text-[#f0f2f0]/85 line-clamp-3">
              {active.bio}
            </p>
          </div>

          <div className="flex w-full items-center justify-between border-t border-white/10 pt-4">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous character"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white"
            >
              ←
            </button>

            <div className="flex items-center gap-2">
              {CHARACTERS.map((char, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={char.id}
                    type="button"
                    onClick={() => selectCharacter(idx)}
                    aria-label={`Select ${char.name}`}
                    className="h-2 rounded-full transition-all duration-300"
                    style={{
                      width: isActive ? "24px" : "8px",
                      backgroundColor: isActive
                        ? active.color
                        : "rgba(255,255,255,0.28)",
                    }}
                  />
                );
              })}
            </div>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next character"
              className="flex h-10 w-10 items-center justify-center rounded-full font-black text-[#030604]"
              style={{ backgroundColor: active.color }}
            >
              →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
