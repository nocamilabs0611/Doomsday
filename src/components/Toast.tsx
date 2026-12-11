"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export interface DoomToastDetail {
  text: string;
  sub?: string;
}

interface ToastItem extends DoomToastDetail {
  id: number;
}

export function showToast(text: string, sub?: string) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent<DoomToastDetail>("doom-toast", {
      detail: { text, sub },
    })
  );
}

export default function Toast() {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  useEffect(() => {
    let counter = 0;

    const handleToast = (event: Event) => {
      const customEvent = event as CustomEvent<DoomToastDetail>;
      if (!customEvent.detail?.text) return;

      const id = Date.now() + ++counter;
      const item: ToastItem = {
        id,
        text: customEvent.detail.text,
        sub: customEvent.detail.sub,
      };

      setToasts((prev) => [...prev.slice(-3), item]);

      window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 3400);
    };

    window.addEventListener("doom-toast", handleToast);
    return () => window.removeEventListener("doom-toast", handleToast);
  }, []);

  return (
    <div
      className="fixed bottom-6 right-6 z-[99999] flex flex-col gap-3 pointer-events-none max-w-sm w-[calc(100vw-3rem)]"
      aria-live="polite"
    >
      <AnimatePresence mode="popLayout">
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            layout
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 60 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto relative overflow-hidden bg-[#0a0e0b]/95 backdrop-blur-md border border-white/10 border-l-[3px] border-l-[#14b85a] shadow-[0_16px_40px_rgba(0,0,0,0.8),0_0_24px_rgba(20,184,90,0.18)] px-4 py-3.5"
          >
            <div className="flex items-start gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/doom-logo.png"
                alt="Avengers: Doomsday"
                className="w-7 h-7 object-contain shrink-0 mt-0.5 drop-shadow-[0_0_10px_rgba(20,184,90,0.55)]"
              />
              <div className="min-w-0 flex-1 font-sans">
                <p className="text-sm font-bold tracking-wide text-white leading-snug">
                  {toast.text}
                </p>
                {toast.sub ? (
                  <p className="mt-0.5 text-xs text-[#cbd5e1]/80 leading-relaxed">
                    {toast.sub}
                  </p>
                ) : null}
              </div>
            </div>

            <motion.div
              initial={{ scaleX: 1 }}
              animate={{ scaleX: 0 }}
              transition={{ duration: 3.2, ease: "linear" }}
              style={{ transformOrigin: "left center" }}
              className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#14b85a] shadow-[0_0_8px_rgba(20,184,90,0.8)]"
            />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
