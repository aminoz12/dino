"use client";

import { SectionReveal } from "@/components/SectionReveal";
import { reviews } from "@/lib/data";

function Stars({ value }: { value: number }) {
  return (
    <span className="text-orange-500" aria-label={`${value} out of 5 stars`}>
      {"★".repeat(value)}
      <span className="text-orange-100">{"★".repeat(5 - value)}</span>
    </span>
  );
}

export function Reviews() {
  return (
    <SectionReveal className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="mb-12 text-center">
        <p className="text-sm font-black uppercase tracking-widest text-orange-500">
          PARENT APPROVED
        </p>
        <h2 className="mt-2 text-3xl font-black text-slate-900 sm:text-4xl uppercase tracking-tight">
          Real Life Adventures
        </h2>
      </div>

      <ul className="grid gap-6 sm:grid-cols-2">
        {reviews.map((r) => (
          <li
            key={r.name}
            className="group rounded-[2rem] border border-orange-100 bg-white p-8 shadow-lg shadow-slate-500/5 transition-all duration-300 hover:shadow-xl hover:shadow-orange-500/10 hover:-translate-y-1 hover:border-orange-200"
          >
            <Stars value={r.rating} />
            <p className="mt-4 text-lg font-medium leading-relaxed text-slate-800">
              “{r.text}”
            </p>
            <p className="mt-6 text-sm font-bold text-slate-500 uppercase tracking-wide">
              {r.name} · {r.location}
            </p>
          </li>
        ))}
      </ul>
    </SectionReveal>
  );
}
