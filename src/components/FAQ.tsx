"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { SectionReveal } from "@/components/SectionReveal";
import { faqItems } from "@/lib/data";

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  const reduce = useReducedMotion();

  return (
    <SectionReveal
      id="faq"
      className="scroll-mt-24 mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16"
    >
      <div className="text-center">
        <p className="text-sm font-black uppercase tracking-widest text-orange-500">
          FAQ
        </p>
        <h2 className="mt-2 text-3xl font-black text-slate-900 sm:text-4xl uppercase tracking-tight">
          Common Questions
        </h2>
      </div>

      <div className="mt-12 space-y-4">
        {faqItems.map((item, i) => {
          const isOpen = open === i;
          return (
            <div
              key={item.q}
              className={`overflow-hidden rounded-2xl border bg-white transition-all duration-300 ${
                isOpen 
                  ? "border-orange-300 shadow-lg shadow-orange-500/10" 
                  : "border-orange-100 shadow-sm hover:shadow-md hover:border-orange-200"
              }`}
            >
              <button
                type="button"
                className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors duration-200 hover:bg-orange-50/60 focus:outline-none focus:bg-orange-50"
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
              >
                <span className={`text-base font-bold transition-colors duration-200 ${isOpen ? "text-orange-700" : "text-slate-900"}`}>
                  {item.q}
                </span>
                <span
                  className={`flex h-8 w-8 items-center justify-center rounded-full text-lg font-bold transition-all duration-200 ${
                    isOpen 
                      ? "bg-orange-500 text-white rotate-0" 
                      : "bg-orange-100 text-orange-600"
                  }`}
                  aria-hidden
                >
                  {isOpen ? "−" : "+"}
                </span>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    className="overflow-hidden"
                    initial={reduce ? false : { height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={reduce ? undefined : { height: 0, opacity: 0 }}
                    transition={{ duration: 0.28 }}
                  >
                    <div className="border-t border-orange-100 px-6 pb-5 pt-4">
                      <p className="text-sm font-medium leading-relaxed text-slate-600 pl-4 border-l-2 border-orange-300">
                        {item.a}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </SectionReveal>
  );
}
