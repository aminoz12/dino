"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { PricingTier } from "@/lib/data";
import { singleProductOffer } from "@/lib/data";
import { useCartStore } from "@/lib/store/use-cart-store";

function formatMoney(n: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(n);
}

type ProductCardProps = {
  tier: PricingTier;
  index: number;
};

export function ProductCard({ tier, index }: ProductCardProps) {
  const addTier = useCartStore((s) => s.addTier);
  const reduce = useReducedMotion();
  const option = singleProductOffer.options.find(o => o.id === `size-${tier.id === 'kids' ? '75' : '115'}`)!;

  return (
    <motion.article
      initial={reduce ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.06, duration: 0.45 }}
      className={`relative flex flex-col rounded-[2rem] border p-6 transition-all duration-300 bg-white ${
        tier.highlight
          ? "border-orange-500 shadow-xl shadow-orange-500/15 ring-2 ring-orange-500/20 md:scale-[1.05] hover:shadow-2xl hover:shadow-orange-500/25"
          : "border-slate-200 shadow-lg shadow-slate-500/5 hover:shadow-xl hover:shadow-slate-500/10 hover:-translate-y-1"
      }`}
    >
      {tier.badge && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 px-4 py-1.5 text-xs font-black uppercase tracking-wide text-white shadow-lg shadow-orange-500/30">
          {tier.badge}
        </span>
      )}
      <h3 className="text-xl font-bold text-slate-900">
        {tier.label}
      </h3>
      <p className="text-sm font-semibold text-slate-500">{tier.size}</p>
      <div className="mt-4 flex items-baseline gap-2">
        <span className="text-4xl font-black text-slate-900">
          {formatMoney(tier.price)}
        </span>
        {tier.compareAt != null && (
          <span className="text-sm font-bold text-slate-400 line-through">
            {formatMoney(tier.compareAt)}
          </span>
        )}
      </div>

      <ul className="mt-4 flex-1 space-y-2.5 text-sm font-semibold text-slate-600">
        <li className="flex items-center gap-2">
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-orange-100 text-orange-600 text-xs">✓</span>
          Ultra-Soft Micro-Fleece
        </li>
        <li className="flex items-center gap-2">
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-orange-100 text-orange-600 text-xs">✓</span>
          {tier.id === 'adult' ? 'Adult (115cm) Comfort Fit' : 'Kids (75cm) Adventure Ready'}
        </li>
        <li className="flex items-center gap-2">
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-orange-100 text-orange-600 text-xs">✓</span>
          Reinforced Soft Spikes
        </li>
        <li className="flex items-center gap-2">
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-orange-100 text-orange-600 text-xs">✓</span>
          Fast Worldwide Shipping
        </li>
      </ul>

      <div className="mt-8 flex flex-col gap-2">
        <button
          type="button"
          onClick={() =>
            addTier({
              id: option.id,
              name: `DinoCosplay ${tier.label} (${tier.size})`,
              unitPriceUsd: tier.price,
            })
          }
          className="w-full rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 py-4 text-center text-sm font-black uppercase tracking-wider text-white shadow-lg shadow-orange-500/25 transition-all duration-200 hover:shadow-xl hover:shadow-orange-500/35 hover:-translate-y-0.5 active:translate-y-0 focus:outline-none focus:ring-4 focus:ring-orange-300 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Add to adventure
        </button>
      </div>
    </motion.article>
  );
}
