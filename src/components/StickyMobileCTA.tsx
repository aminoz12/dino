"use client";

import { motion, useReducedMotion } from "framer-motion";

/**
 * Mobile-only sticky bar: keeps conversion CTA visible while scrolling.
 */
export function StickyMobileCTA() {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className="fixed bottom-0 left-0 right-0 z-30 border-t border-orange-200 bg-white/95 p-3 shadow-[0_-8px_30px_rgba(249,115,22,0.15)] backdrop-blur-md md:hidden"
      initial={reduce ? false : { y: 80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.4, duration: 0.45 }}
    >
      <div className="mx-auto flex max-w-lg items-center gap-2">
        <a
          href="/product"
          className="flex-1 rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 py-3.5 text-center text-sm font-black uppercase tracking-wide text-white shadow-lg shadow-orange-500/30 transition-all duration-200 active:scale-[0.98] focus:outline-none focus:ring-4 focus:ring-orange-300"
        >
          Buy now — From $65
        </a>
        <a
          href="#faq"
          className="rounded-2xl border-2 border-orange-200 bg-white px-4 py-3.5 text-sm font-black uppercase text-slate-800 shadow-sm transition-all duration-200 hover:bg-orange-50 hover:border-orange-300 active:scale-[0.98] focus:outline-none focus:ring-4 focus:ring-orange-300"
        >
          FAQ
        </a>
      </div>
    </motion.div>
  );
}
