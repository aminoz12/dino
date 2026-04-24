"use client";

import { SectionReveal } from "@/components/SectionReveal";
import { motion } from "framer-motion";

const reels = [
  { id: 1, video: "/vid1.mp4", title: "Kids Love It!" },
  { id: 2, video: "/vid2.mp4", title: "Perfect Gift" },
  { id: 3, video: "/vid3.mp4", title: "Halloween Ready" },
  { id: 4, video: "/vid4.mp4", title: "Family Fun" },
  { id: 5, video: "/vid5.mp4", title: "Cosplay Events" },
];

export function Pricing() {
  return (
    <SectionReveal
      id="pricing"
      className="scroll-mt-24 py-12 sm:py-16 bg-gradient-to-b from-white to-amber-50/50"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header Text */}
        <div className="text-center mb-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 rounded-full bg-orange-100 border border-orange-200 px-4 py-2 mb-6"
          >
            <span className="flex h-2 w-2 rounded-full bg-orange-500 animate-pulse" />
            <span className="text-sm font-bold text-orange-700">
              🔥 Over 15,000 Happy Customers!
            </span>
          </motion.div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 uppercase tracking-tight">
            See Why Everyone is Going{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-500">
              Dino-Crazy!
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg font-medium text-slate-600">
            Watch real customers transform into their favorite prehistoric creatures. 
            The ultimate costume for Halloween, birthdays, and unforgettable moments!
          </p>
        </div>

        {/* Videos Grid - 5 videos in one row */}
        <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide justify-center">
          {reels.map((reel, index) => (
            <motion.div
              key={reel.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
              className="relative flex-shrink-0 w-[180px] sm:w-[200px] aspect-[9/16] rounded-2xl overflow-hidden bg-slate-900 shadow-xl cursor-pointer group"
            >
              {/* Video Element - Autoplay */}
              <video
                src={reel.video}
                className="absolute inset-0 w-full h-full object-cover"
                muted
                loop
                playsInline
                autoPlay
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              {/* Title */}
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <p className="text-white font-bold text-sm">{reel.title}</p>
              </div>
              {/* Video Badge */}
              <div className="absolute top-3 left-3">
                <span className="px-2 py-1 bg-orange-500 text-white text-[10px] font-black uppercase tracking-wide rounded">
                  VIDEO
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-12 text-center"
        >
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 sm:gap-6 bg-white rounded-3xl shadow-xl shadow-orange-500/10 border border-orange-100 p-6 sm:p-8">
            <div className="text-center sm:text-left">
              <p className="text-sm font-bold text-orange-500 uppercase tracking-wide">
                Limited Time Offer
              </p>
              <p className="text-2xl sm:text-3xl font-black text-slate-900">
                Get Yours Today — 30% OFF!
              </p>
            </div>
            <a
              href="/product"
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 px-8 py-4 text-lg font-black text-white shadow-lg shadow-orange-500/30 transition-all duration-300 hover:shadow-xl hover:shadow-orange-500/40 hover:-translate-y-0.5 hover:scale-105 whitespace-nowrap"
            >
              BUY NOW
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </a>
          </div>
          <p className="mt-4 text-sm font-semibold text-slate-500">
            ✓ Free Shipping  ✓ 30-Day Returns  ✓ Premium Quality Guaranteed
          </p>
        </motion.div>
      </div>
    </SectionReveal>
  );
}
