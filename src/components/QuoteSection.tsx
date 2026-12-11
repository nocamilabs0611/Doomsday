"use client";

import { motion } from "framer-motion";
import { useCountdown } from "@/hooks/useCountdown";

function SplitCard({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <div className="relative flex h-20 w-18 sm:h-28 sm:w-24 items-center justify-center overflow-hidden border border-white/10 bg-[#070b08] shadow-[0_16px_40px_rgba(0,0,0,0.8)]">
        {/* 2px green top bar */}
        <div className="absolute inset-x-0 top-0 h-[2px] bg-[#14b85a]" />

        {/* Inner radial glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at center, rgba(20, 184, 90, 0.16), transparent 72%)",
          }}
        />

        {/* Animated digit */}
        <motion.span
          key={value}
          initial={{ scaleY: 0.88, opacity: 0.7 }}
          animate={{ scaleY: 1, opacity: 1 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className="relative z-10 font-sans text-3xl sm:text-5xl font-black tabular-nums text-white"
        >
          {value}
        </motion.span>

        {/* Horizontal split-seam across the center */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 z-20 h-px -translate-y-1/2 bg-black/80 shadow-[0_1px_0_rgba(20,184,90,0.18)]"
        />
      </div>

      <span className="mt-2.5 font-sans text-[10px] font-bold uppercase tracking-[0.34em] text-[#cbd5e1]/65">
        {label}
      </span>
    </div>
  );
}

export default function QuoteSection() {
  const time = useCountdown();

  const units = [
    { value: time.days, label: "Days" },
    { value: time.hours, label: "Hours" },
    { value: time.minutes, label: "Minutes" },
    { value: time.seconds, label: "Seconds" },
  ];

  return (
    <section className="relative overflow-hidden bg-[#030604] px-6 py-28 sm:px-10 lg:px-16 lg:py-36">
      {/* Top radial emerald glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[520px]"
        style={{
          background:
            "radial-gradient(ellipse at 50% 0%, rgba(20, 184, 90, 0.16) 0%, transparent 65%)",
        }}
      />

      {/* Subtle diagonal green SVG geometric lines */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.045]"
        preserveAspectRatio="none"
      >
        <defs>
          <pattern
            id="quote-geom"
            width="100"
            height="100"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(-30)"
          >
            <line
              x1="0"
              y1="0"
              x2="0"
              y2="100"
              stroke="#14b85a"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#quote-geom)" />
      </svg>

      <div className="relative z-10 mx-auto max-w-5xl text-center">
        {/* Live Split-Card Countdown */}
        <p className="mb-6 font-sans text-[11px] font-bold uppercase tracking-[0.55em] text-[#14b85a]">
          RELEASING IN
        </p>

        <div className="flex flex-wrap items-start justify-center gap-2 sm:gap-4">
          {units.map((unit, idx) => (
            <div key={unit.label} className="flex items-center gap-2 sm:gap-4">
              <SplitCard value={unit.value} label={unit.label} />
              {idx < units.length - 1 && (
                <div className="mb-6 flex flex-col gap-2" aria-hidden="true">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#14b85a] shadow-[0_0_8px_rgba(20,184,90,0.85)]" />
                  <span className="h-1.5 w-1.5 rounded-full bg-[#14b85a] shadow-[0_0_8px_rgba(20,184,90,0.85)]" />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Closing Quote Block */}
        <div className="relative mt-24 sm:mt-32">
          {/* Oversized decorative Georgia serif " watermark */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 -top-16 sm:-top-24 -translate-x-1/2 select-none font-serif text-[12rem] sm:text-[18rem] leading-none"
            style={{ color: "rgba(20, 184, 90, 0.1)" }}
          >
            &ldquo;
          </span>

          <blockquote className="relative z-10 space-y-2 sm:space-y-3">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6 }}
              className="font-sans text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white"
            >
              Heroes fight to save a world.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7, delay: 0.14 }}
              className="font-sans text-4xl sm:text-6xl lg:text-8xl font-black uppercase tracking-[-0.04em] text-[#14b85a]"
              style={{
                textShadow: "0 0 48px rgba(20, 184, 90, 0.55)",
              }}
            >
              Victor Von Doom
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.65, delay: 0.28 }}
              className="font-serif italic text-2xl sm:text-4xl lg:text-5xl font-light text-[#f0f2f0]/85"
            >
              will remake them all.&rdquo;
            </motion.p>
          </blockquote>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-10 flex items-center justify-center gap-4"
          >
            <span className="h-px w-10 bg-[#14b85a]" />
            <span className="font-sans text-[11px] font-bold uppercase tracking-[0.4em] text-[#cbd5e1]/75">
              AVENGERS: DOOMSDAY · DECEMBER 18, 2026
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
