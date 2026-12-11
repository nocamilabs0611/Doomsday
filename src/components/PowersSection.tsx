"use client";

import { motion } from "framer-motion";

const ARSENAL_CARDS = [
  {
    index: "01",
    title: "Titanium Battle Armor",
    stat: "50T",
    statLabel: "Impact Resistance",
    description:
      "Nuclear-powered Latverian alloy forged with mystic runes. Capable of withstanding direct strikes from cosmic beings.",
  },
  {
    index: "02",
    title: "Eldritch Sorcery",
    stat: "Tier-1",
    statLabel: "Mystic Mastery",
    description:
      "Second only to the Sorcerer Supreme. Doom bends dimensional energy, astral shields, and ancient hexes at will.",
  },
  {
    index: "03",
    title: "Supreme Intellect",
    stat: "∞",
    statLabel: "Tactical Foresight",
    description:
      "Out-thinks supercomputers and cosmic entities alike. Every contingency is calculated ten moves in advance.",
  },
  {
    index: "04",
    title: "Arc-Plasma Gauntlets",
    stat: "10GW",
    statLabel: "Energy Output",
    description:
      "Focused concussive blasts and molecular disruptors integrated directly into his armored gauntlets.",
  },
  {
    index: "05",
    title: "Chronal Rift Engine",
    stat: "616+",
    statLabel: "Timelines Mapped",
    description:
      "Proprietary temporal displacement tech allowing Doom to navigate, anchor, and harvest collapsing universes.",
  },
  {
    index: "06",
    title: "Ovoid Mind Transfer",
    stat: "0.1s",
    statLabel: "Neural Override",
    description:
      "A forbidden psychic technique enabling Doom to project his consciousness across minds and armored proxies.",
  },
];

export default function PowersSection() {
  return (
    <section className="relative overflow-hidden bg-[#030604] py-24 sm:py-32">
      {/* Subtle 135deg diagonal faint emerald grid lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "repeating-linear-gradient(135deg, rgba(20, 184, 90, 0.04) 0px, rgba(20, 184, 90, 0.04) 1px, transparent 1px, transparent 56px)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
        {/* Header */}
        <div className="mb-14 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="mb-4 font-sans text-[11px] font-bold uppercase tracking-[0.45em] text-[#14b85a]">
              THE SOVEREIGN&apos;S ARSENAL
            </p>
            <h2 className="font-sans text-5xl sm:text-6xl lg:text-7xl font-black uppercase leading-[0.9] tracking-[-0.04em]">
              <span className="block text-white">Beyond</span>
              <span className="doom-gradient block">Mortal.</span>
            </h2>
          </div>

          <p className="max-w-md font-serif italic text-base sm:text-lg leading-relaxed text-[#cbd5e1]/80">
            Science perfected. Sorcery mastered. The weapons Victor Von Doom
            commands were built to rewrite reality itself.
          </p>
        </div>

        {/* Snap-Scrolling Horizontal Card Track */}
        <div
          className="no-scrollbar flex gap-5 overflow-x-auto pb-6 scroll-smooth"
          style={{ scrollSnapType: "x mandatory" }}
        >
          {ARSENAL_CARDS.map((card, i) => (
            <motion.article
              key={card.index}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="group relative flex shrink-0 flex-col justify-between overflow-hidden border border-white/10 bg-[#070c08]/90 p-7 backdrop-blur-md transition-colors duration-300 hover:border-[#14b85a]/45"
              style={{
                width: "clamp(260px, 28vw, 360px)",
                scrollSnapAlign: "start",
              }}
            >
              {/* Top Emerald Gradient Bar */}
              <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#0a5c2b] via-[#14b85a] to-[#a7f3d0]" />

              {/* Subtle Hover Top-Radial Emerald Glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{
                  background:
                    "radial-gradient(circle at 50% 0%, rgba(20, 184, 90, 0.22), transparent 65%)",
                }}
              />

              <div className="relative z-10">
                <span className="font-sans text-xs font-black tracking-[0.35em] text-[#14b85a]">
                  {card.index}
                </span>
                <h3 className="mt-4 font-sans text-2xl font-black tracking-tight text-white">
                  {card.title}
                </h3>
                <p className="mt-4 font-serif text-sm leading-relaxed text-[#cbd5e1]/80">
                  {card.description}
                </p>
              </div>

              {/* Bottom Separated Hero Stat */}
              <div className="relative z-10 mt-8 border-t border-white/10 pt-5">
                <div className="font-sans text-3xl sm:text-4xl font-black tracking-tight text-[#14b85a]">
                  {card.stat}
                </div>
                <div className="mt-1 font-sans text-[10px] font-bold uppercase tracking-[0.3em] text-[#cbd5e1]/65">
                  {card.statLabel}
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Footer Hint */}
        <div className="mt-4 flex items-center gap-4">
          <span className="h-px flex-1 bg-gradient-to-r from-[#14b85a]/50 to-transparent" />
          <span className="font-sans text-[10px] font-bold uppercase tracking-[0.45em] text-[#cbd5e1]/60">
            SCROLL TO EXPLORE
          </span>
        </div>
      </div>
    </section>
  );
}
