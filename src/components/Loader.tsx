"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function Loader() {
  const [split, setSplit] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const splitTimer = window.setTimeout(() => setSplit(true), 1600);
    const doneTimer = window.setTimeout(() => setDone(true), 2800);

    return () => {
      window.clearTimeout(splitTimer);
      window.clearTimeout(doneTimer);
    };
  }, []);

  if (done) return null;

  const splitEase: [number, number, number, number] = [0.76, 0, 0.24, 1];

  return (
    <div
      className="fixed inset-0 z-[9999] pointer-events-none overflow-hidden"
      aria-hidden="true"
    >
      {/* Left Split Curtain */}
      <motion.div
        initial={{ x: "0%" }}
        animate={{ x: split ? "-100%" : "0%" }}
        transition={{ duration: 0.95, ease: splitEase }}
        className="fixed inset-y-0 left-0 w-1/2 bg-[#030604] flex items-center justify-end overflow-hidden"
      >
        <motion.img
          src="/left-doom-logo.png"
          alt=""
          initial={{ scale: 0.75, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="h-32 sm:h-44 w-auto object-contain object-right select-none drop-shadow-[0_0_24px_rgba(20,184,90,0.65)]"
        />
      </motion.div>

      {/* Right Split Curtain */}
      <motion.div
        initial={{ x: "0%" }}
        animate={{ x: split ? "100%" : "0%" }}
        transition={{ duration: 0.95, ease: splitEase }}
        className="fixed inset-y-0 right-0 w-1/2 bg-[#030604] flex items-center justify-start overflow-hidden"
      >
        <motion.img
          src="/right-doom-logo.png"
          alt=""
          initial={{ scale: 0.75, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="h-32 sm:h-44 w-auto object-contain object-left select-none drop-shadow-[0_0_24px_rgba(20,184,90,0.65)]"
        />
      </motion.div>

      {/* Blurred Radial Emerald Center Glow */}
      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{
          opacity: split ? 0 : 1,
          scale: split ? 1.1 : 1,
        }}
        transition={{ duration: split ? 0.35 : 0.7, ease: "easeOut" }}
        className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-[#14b85a]/25 blur-[75px]"
      />

      {/* Vertical 1px Green Gradient Center Seam */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: split ? 0 : 1 }}
        transition={{ duration: split ? 0.25 : 0.6 }}
        className="fixed inset-y-0 left-1/2 -translate-x-1/2 w-px bg-gradient-to-b from-transparent via-[#14b85a] to-transparent shadow-[0_0_16px_rgba(20,184,90,0.7)]"
      />
    </div>
  );
}
