"use client";

import type { FormEvent } from "react";
import { useState } from "react";
import { motion } from "framer-motion";
import { SectionReveal } from "@/components/SectionReveal";

function isValidEmail(v: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());
}

export function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "done" | "error">("idle");

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("idle");
    if (!isValidEmail(email)) {
      setStatus("error");
      return;
    }
    setStatus("done");
    setEmail("");
  }

  return (
    <SectionReveal
      id="newsletter"
      className="scroll-mt-24 bg-gradient-to-br from-orange-500 via-orange-600 to-amber-600 py-12 sm:py-16 relative overflow-hidden"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          background:
            "radial-gradient(800px 400px at 10% 50%, rgba(255,255,255,0.15), transparent 50%), radial-gradient(600px 300px at 90% 50%, rgba(255,255,255,0.1), transparent 50%)",
        }}
      />
      <div className="mx-auto max-w-lg px-4 text-center sm:px-6">
        <p className="text-sm font-black uppercase tracking-[0.2em] text-orange-100">
          JOIN THE SQUAD
        </p>
        <h2 className="mt-2 text-3xl font-black tracking-tight text-white sm:text-5xl uppercase">
          ROAR WITH US
        </h2>
        <p className="mx-auto mt-4 max-w-sm text-lg font-medium text-orange-50 leading-relaxed">
          Be the first to know about new species and limited edition drops.
        </p>

        <div className="mt-10">
          <form
            onSubmit={onSubmit}
            className="flex flex-col gap-3 sm:flex-row sm:items-stretch sm:gap-2"
          >
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="Your email address"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (status !== "idle") setStatus("idle");
              }}
              className="min-h-[3.5rem] w-full flex-1 rounded-2xl bg-white px-6 text-sm font-bold text-slate-900 outline-none shadow-lg shadow-slate-900/10 transition-all duration-200 placeholder:text-slate-400 focus:ring-4 focus:ring-white/50 focus:shadow-xl"
            />
            <button
              type="submit"
              className="min-h-[3.5rem] shrink-0 rounded-2xl bg-slate-900 px-8 text-sm font-black uppercase tracking-wide text-white shadow-lg shadow-slate-900/30 transition-all duration-200 hover:bg-slate-800 hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 focus:outline-none focus:ring-4 focus:ring-white/30"
            >
              Subscribe
            </button>
          </form>

          {status === "done" && (
            <motion.p
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 rounded-xl bg-white/20 backdrop-blur-sm py-3 px-4 text-sm font-black text-white border border-white/30"
              role="status"
            >
              ✓ WELCOME TO THE PACK!
            </motion.p>
          )}
          {status === "error" && (
            <motion.p
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 rounded-xl bg-red-500/30 backdrop-blur-sm py-3 px-4 text-sm font-black text-white border border-red-300/30"
              role="alert"
            >
              ✗ Please enter a valid email address.
            </motion.p>
          )}
        </div>
      </div>
    </SectionReveal>
  );
}
