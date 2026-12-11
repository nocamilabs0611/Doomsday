"use client";

import { motion } from "framer-motion";

const TRAILERS = [
  {
    id: "teaser",
    title: 'Official Teaser ("Doomsday Reveal")',
    label: "OFFICIAL TEASER · DOOMSDAY REVEAL",
    src: "https://www.youtube.com/embed/DOOMSDAY_TRAILER_1?rel=0&modestbranding=1&color=white",
  },
  {
    id: "trailer-2",
    title: 'Official Trailer 2 ("Final Stand")',
    label: "OFFICIAL TRAILER 2 · FINAL STAND",
    src: "https://www.youtube.com/embed/DOOMSDAY_TRAILER_2?rel=0&modestbranding=1&color=white",
  },
];

export default function TrailersSection() {
  return (
    <section
      id="trailers"
      className="relative bg-[#030604] px-6 py-24 sm:px-10 lg:px-16 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-14">
          <p className="mb-4 font-sans text-[11px] font-bold uppercase tracking-[0.45em] text-[#14b85a]">
            MARVEL STUDIOS
          </p>
          <h2 className="font-sans text-5xl sm:text-6xl lg:text-7xl font-black uppercase leading-[0.9] tracking-[-0.04em]">
            <span className="block text-white">Watch the</span>
            <span className="doom-gradient block">Trailers.</span>
          </h2>
        </div>

        {/* Responsive 2-Column Grid */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {TRAILERS.map((trailer, idx) => (
            <motion.div
              key={trailer.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: idx * 0.12 }}
              className="group"
            >
              <div
                className="relative aspect-video w-full overflow-hidden bg-[#060b07]"
                style={{
                  borderLeft: "2px solid rgba(20, 184, 90, 0.4)",
                }}
              >
                {/* Top 2px Emerald Bar */}
                <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[2px] bg-[#14b85a]" />

                <iframe
                  src={trailer.src}
                  title={trailer.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              </div>

              {/* Green Hairline Caption Below */}
              <div className="mt-4 flex items-center gap-4">
                <span className="h-px w-8 bg-[#14b85a]/70" />
                <p className="font-sans text-[11px] font-bold uppercase tracking-[0.32em] text-[#cbd5e1]/85">
                  {trailer.label}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
