"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const ACTS = [
  {
    act: "ACT I",
    title: "The Fracture",
    description:
      "Two universes collide at the edge of space-time. The Avengers realize the threat isn't coming from the stars — it's coming from every timeline at once.",
  },
  {
    act: "ACT II",
    title: "Sovereign of Latveria",
    description:
      "Victor Von Doom unveils his master design, uniting science and dark mysticism to dismantle Earth's defenses from within.",
  },
  {
    act: "ACT III",
    title: "Doomsday",
    description:
      "With worlds dying by the hour, the remaining Avengers, Fantastic Four, and X-Men make their final stand against an unstoppable ruler.",
  },
];

const STATS = [
  { value: "2026", label: "Release Year" },
  { value: "PG-13", label: "Rating" },
  { value: "MCU", label: "Multiverse Saga" },
];

const HEADLINE_WORDS = [
  { text: "ALL", accent: false },
  { text: "HOPE", accent: true },
  { text: "ENDS.", accent: false },
];

export default function OriginSection() {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const orbY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <section
      id="story"
      ref={sectionRef}
      className="relative min-h-screen overflow-hidden bg-[#030604] px-6 py-24 sm:px-10 lg:px-16 lg:py-32 flex items-center"
    >
      {/* Scroll-linked parallax blurred emerald orb */}
      <motion.div
        style={{ y: orbY }}
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/4 h-[520px] w-[520px] rounded-full bg-[#14b85a]/15 blur-[130px]"
      />

      {/* Vertical accent hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 bottom-0 hidden w-px bg-gradient-to-b from-transparent via-[#14b85a]/15 to-transparent lg:block"
      />

      {/* Faint diagonal green SVG lines */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.04]"
        preserveAspectRatio="none"
      >
        <defs>
          <pattern
            id="origin-diag-lines"
            width="80"
            height="80"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(35)"
          >
            <line
              x1="0"
              y1="0"
              x2="0"
              y2="80"
              stroke="#14b85a"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#origin-diag-lines)" />
      </svg>

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-20 items-center">
        {/* Left Column */}
        <div>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="mb-6 font-sans text-[11px] font-bold uppercase tracking-[0.45em] text-[#14b85a]"
          >
            THE FINAL INCURSION
          </motion.p>

          <h2 className="font-sans font-black uppercase leading-[0.88] tracking-[-0.04em] mb-8">
            {HEADLINE_WORDS.map((word, idx) => (
              <span key={word.text} className="block overflow-hidden">
                <motion.span
                  initial={{ y: "110%" }}
                  whileInView={{ y: "0%" }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{
                    duration: 0.75,
                    delay: idx * 0.12,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{
                    fontSize: "clamp(64px, 10vw, 130px)",
                    textShadow: word.accent
                      ? "0 0 40px rgba(20, 184, 90, 0.45)"
                      : undefined,
                  }}
                  className={`block ${
                    word.accent ? "text-[#14b85a]" : "text-white"
                  }`}
                >
                  {word.text}
                </motion.span>
              </span>
            ))}
          </h2>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="space-y-5 text-base sm:text-lg leading-relaxed text-[#f0f2f0]/80 max-w-xl"
          >
            <p className="font-serif italic">
              As incursions tear holes across the fabric of reality, Earth&apos;s
              fractured defenders face an adversary who does not seek
              destruction — he demands total dominion. Forged in Latverian
              sorcery and unmatched intellect, Victor Von Doom steps out of the
              shadows wearing a face the world once trusted.
            </p>
            <p className="font-serif text-[#cbd5e1]/85">
              Avengers: Doomsday is the reckoning of the Multiverse Saga — where
              heroes, mutants, and outcasts must unite before every universe is
              erased.
            </p>
          </motion.div>

          {/* 3-Column Stats Strip */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="mt-10 grid grid-cols-3 border-t border-b border-white/10 divide-x divide-white/10"
          >
            {STATS.map((stat) => (
              <div key={stat.label} className="py-5 px-3 sm:px-5 first:pl-0">
                <div className="font-sans text-2xl sm:text-3xl font-black tracking-tight text-white">
                  {stat.value}
                </div>
                <div className="mt-1 font-sans text-[10px] font-bold uppercase tracking-[0.26em] text-[#cbd5e1]/65">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right Column — Act Timeline */}
        <div className="relative pl-8 sm:pl-12 py-4">
          {/* Vertical Emerald Gradient Spine */}
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: "top center" }}
            className="absolute left-[7px] sm:left-[11px] top-6 bottom-6 w-px bg-gradient-to-b from-[#14b85a] via-[#14b85a]/50 to-transparent"
          />

          <div className="space-y-10 sm:space-y-12">
            {ACTS.map((item, idx) => (
              <motion.article
                key={item.act}
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.65,
                  delay: idx * 0.18,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative pl-6"
              >
                {/* Hollow green ring dot glowing emerald on hover */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[32px] sm:-left-[44px] top-1.5 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#14b85a] bg-[#030604] transition-all duration-300 group-hover:scale-125 group-hover:bg-[#14b85a]/25 group-hover:shadow-[0_0_16px_rgba(20,184,90,0.85)]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#14b85a] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                </span>

                <p className="font-sans text-[10px] font-black uppercase tracking-[0.4em] text-[#14b85a]">
                  {item.act}
                </p>
                <h3 className="mt-1.5 font-sans text-2xl sm:text-3xl font-black tracking-tight text-white transition-colors duration-300 group-hover:text-emerald-400">
                  {item.title}
                </h3>
                <p className="mt-3 font-serif text-sm sm:text-base leading-relaxed text-[#cbd5e1]/80">
                  {item.description}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
