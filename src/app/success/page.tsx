"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import Image from "next/image";

export default function SuccessPage() {
  const [sessionId, setSessionId] = useState<string | null>(null);

  useEffect(() => {
    const url = new URL(window.location.href);
    setSessionId(url.searchParams.get("session_id"));
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full text-center"
      >
        {/* Success Icon */}
        <div className="mx-auto w-24 h-24 rounded-full bg-green-100 flex items-center justify-center mb-6">
          <svg className="w-12 h-12 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>

        <h1 className="text-3xl font-black text-slate-900 mb-4">
          Order Confirmed!
        </h1>
        <p className="text-slate-600 mb-6">
          Thank you for your order! Your DinoCosplay costume is being prepared for shipment. You will receive a confirmation email shortly with your order details and tracking information.
        </p>

        {sessionId && (
          <div className="bg-slate-100 rounded-xl p-4 mb-6">
            <p className="text-sm text-slate-500">Order Reference</p>
            <p className="font-mono text-sm text-slate-900">{sessionId.slice(-12)}</p>
          </div>
        )}

        <div className="space-y-3">
          <Link
            href="/"
            className="block w-full rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 py-4 text-lg font-black text-white shadow-lg shadow-orange-500/30 transition-all duration-200 hover:shadow-xl hover:shadow-orange-500/40 hover:-translate-y-0.5"
          >
            Continue Shopping
          </Link>
          <Link
            href="/product"
            className="block w-full rounded-2xl border-2 border-slate-200 bg-white py-4 text-lg font-bold text-slate-700 transition-all duration-200 hover:border-orange-300 hover:text-orange-600"
          >
            View Product
          </Link>
        </div>

        {/* Trust Badges */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4 text-sm text-slate-500">
          <span className="flex items-center gap-1.5">
            <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            Free Shipping
          </span>
          <span className="flex items-center gap-1.5">
            <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
            Secure Payment
          </span>
        </div>
      </motion.div>
    </div>
  );
}
