"use client";

import { motion } from "framer-motion";

const THREATS = [
  {
    code: "01",
    name: "Doctor Doom",
    classification: "OMEGA",
    level: 100,
    color: "#14b85a",
    description:
      "Armed with cosmic siphons and Latverian magic, Victor Von Doom intends to forge a single Battleworld from the ashes.",
  },
  {
    code: "02",
    name: "Incursion Singularity",
    classification: "EXTREME",
    level: 98,
    color: "#a855f7",
    description:
      "Gravitational and dimensional collapse triggered when two Earths occupy the same spatial coordinates.",
  },
  {
    code: "03",
    name: "The Doombots Legion",
    classification: "CRITICAL",
    level: 86,
    color: "#94a3b8",
    description:
      "Autonomous vibranium-plated duplicates equipped with identical arc weaponry and hive-mind tactical protocols.",
  },
  {
    code: "04",
    name: "Void Sentinels",
    classification: "HIGH",
    level: 82,
    color: "#f59e0b",
    description:
      "Reality-pruning constructs unleashed from the end of time to erase unstable branches and survivors alike.",
  },
  {
    code: "05",
    name: "Darkhold Cabal",
    classification: "HIGH",
    level: 78,
    color: "#ef4444",
    description:
      "Rogue multiversal sorcerers aligned with Doom to harness forbidden chaos magic across collapsing dimensions.",
  },
  {
    code: "06",
    name: "Latverian Iron Guard",
    classification: "MODERATE",
    level: 68,
    color: "#38bdf8",
    description:
      "Elite armored enforcers fortified with reverse-engineered Stark and Wakandan tech defending Castle Doom.",
  },
];

export default function VillainsSection() {
  return (
    <section className="relative overflow-hidden bg-[#030604] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
        {/* Header */}
        <div className="mb-14 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="mb-4 font-sans text-[11px] font-bold uppercase tracking-[0.45em] text-[#14b85a]">
              GLOBAL THREAT MATRIX
            </p>
            <h2 className="font-sans text-5xl sm:text-6xl lg:text-7xl font-black uppercase leading-[0.9] tracking-[-0.04em]">
              <span className="block text-white">Every</span>
              <span className="block text-white">Universe</span>
              <span className="doom-gradient block">At Risk.</span>
            </h2>
          </div>

          <p className="max-w-md font-serif italic text-base sm:text-lg leading-relaxed text-[#cbd5e1]/80">
            As realities collide, six catastrophic forces converge on the
            battleground. One throne. Zero mercy.
          </p>
        </div>

        {/* Snap-Scrolling Horizontal Dossier Cards */}
        <div
          className="villain-scroll flex gap-5 overflow-x-auto pb-6 scroll-smooth"
          style={{ scrollSnapType: "x mandatory" }}
        >
          {THREATS.map((threat, idx) => (
            <motion.article
              key={threat.code}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: idx * 0.06 }}
              className="group relative flex shrink-0 flex-col justify-between overflow-hidden border border-white/10 bg-[#070b08]/95 p-7 backdrop-blur-md"
              style={{
                width: "clamp(280px, 30vw, 380px)",
                scrollSnapAlign: "start",
                borderTop: `2px solid ${threat.color}`,
              }}
            >
              {/* Hover Top Glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{
                  background: `radial-gradient(circle at 50% 0%, ${threat.color}28, transparent 65%)`,
                }}
              />

              <div className="relative z-10">
                <div className="flex items-center justify-between">
                  <span
                    className="inline-flex items-center border px-2.5 py-1 font-sans text-[11px] font-black tracking-[0.28em]"
                    style={{
                      color: threat.color,
                      borderColor: `${threat.color}55`,
                      backgroundColor: `${threat.color}14`,
                    }}
                  >
                    {threat.code}
                  </span>
                  <span className="font-sans text-[10px] font-bold uppercase tracking-[0.3em] text-[#cbd5e1]/45">
                    TVA // S.W.O.R.D.
                  </span>
                </div>

                <h3 className="mt-5 font-sans text-2xl font-black tracking-tight text-white">
                  {threat.name}
                </h3>
                <p className="mt-3 font-serif text-sm leading-relaxed text-[#cbd5e1]/80">
                  {threat.description}
                </p>
              </div>

              {/* Classification + Animated Fill Meter */}
              <div className="relative z-10 mt-8 border-t border-white/10 pt-5">
                <div className="mb-2.5 flex items-baseline justify-between font-sans">
                  <span
                    className="text-[11px] font-black uppercase tracking-[0.28em]"
                    style={{ color: threat.color }}
                  >
                    {threat.classification}
                  </span>
                  <span className="text-xs font-bold tabular-nums text-white/85">
                    {threat.level}/100
                  </span>
                </div>

                <div className="h-1.5 w-full overflow-hidden bg-white/10">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${threat.level}%` }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{
                      duration: 0.9,
                      delay: 0.15 + idx * 0.05,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="h-full"
                    style={{
                      backgroundColor: threat.color,
                      boxShadow: `0 0 12px ${threat.color}`,
                    }}
                  />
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
