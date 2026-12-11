"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { showToast } from "@/components/Toast";

gsap.registerPlugin(ScrollTrigger);

const NAV_LINKS = [
  { label: "Story", href: "#story" },
  { label: "Heroes", href: "#cast" },
  { label: "Gallery", href: "#gallery" },
  { label: "Trailer", href: "#trailers" },
  { label: "Tickets", href: "#tickets" },
];

export default function Navbar() {
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = navRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.set(el, {
        backgroundColor: "rgba(3,6,4,0)",
        borderBottomColor: "rgba(20,184,90,0)",
      });

      ScrollTrigger.create({
        start: 60,
        end: "max",
        onEnter: () => {
          gsap.to(el, {
            backgroundColor: "rgba(3,6,4,0.94)",
            borderBottomColor: "rgba(20,184,90,0.22)",
            duration: 0.35,
            ease: "power2.out",
          });
        },
        onLeaveBack: () => {
          gsap.to(el, {
            backgroundColor: "rgba(3,6,4,0)",
            borderBottomColor: "rgba(20,184,90,0)",
            duration: 0.35,
            ease: "power2.out",
          });
        },
      });
    }, navRef);

    return () => ctx.revert();
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollToSection = (href: string) => {
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleGetTickets = () => {
    scrollToSection("#tickets");
    showToast("Tickets Available!", "Book your seats for December 18, 2026");
  };

  return (
    <motion.header
      ref={navRef}
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 right-0 z-50 h-20 border-b border-transparent backdrop-blur-sm transition-[backdrop-filter]"
    >
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-5 sm:px-8">
        {/* Left Logo Button */}
        <button
          type="button"
          onClick={scrollToTop}
          className="group flex items-center gap-3 text-left focus:outline-none cursor-pointer"
          aria-label="Scroll to top"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/doom-logo.png"
            alt="Avengers: Doomsday Crest"
            width={36}
            height={36}
            className="h-9 w-9 object-contain transition-transform duration-300 group-hover:scale-105 drop-shadow-[0_0_10px_rgba(20,184,90,0.65)]"
          />
          <div className="hidden sm:flex flex-col font-sans leading-none">
            <span className="text-[11px] font-black tracking-[0.28em] text-white uppercase">
              AVENGERS
            </span>
            <span className="mt-0.5 text-[11px] font-black tracking-[0.28em] text-[#14b85a] uppercase drop-shadow-[0_0_8px_rgba(20,184,90,0.45)]">
              DOOMSDAY
            </span>
          </div>
        </button>

        {/* Center Nav Links */}
        <nav className="hidden md:flex items-center gap-8 font-sans">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                scrollToSection(link.href);
              }}
              className="text-xs font-bold uppercase tracking-[0.26em] text-[#f0f2f0]/80 transition-colors duration-200 hover:text-[#14b85a]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right CTA Button */}
        <motion.button
          type="button"
          onClick={handleGetTickets}
          whileHover={{
            scale: 1.05,
            boxShadow: "0 0 24px rgba(20, 184, 90, 0.55)",
          }}
          whileTap={{ scale: 0.97 }}
          className="cursor-pointer rounded-none bg-[#14b85a] px-5 py-2.5 font-sans text-[11px] font-black uppercase tracking-[0.24em] text-[#030604] transition-colors hover:bg-[#19d167]"
        >
          Get Tickets
        </motion.button>
      </div>
    </motion.header>
  );
}
