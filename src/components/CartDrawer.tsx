"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useState } from "react";
import { qualifiesForFreeDeliverySubtotal } from "@/lib/delivery";
import { singleProductOffer } from "@/lib/data";
import { useCartStore } from "@/lib/store/use-cart-store";

function formatUsd(n: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(n);
}

export function CartDrawer() {
  const reduce = useReducedMotion();
  const isOpen = useCartStore((s) => s.isOpen);
  const closeCart = useCartStore((s) => s.closeCart);
  const items = useCartStore((s) => s.items);
  const removeLine = useCartStore((s) => s.removeLine);
  const setLineQuantity = useCartStore((s) => s.setLineQuantity);
  const clearCart = useCartStore((s) => s.clearCart);

  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const [checkoutError, setCheckoutError] = useState<string | null>(null);

  const subtotalUsd = items.reduce(
    (acc, line) => acc + line.unitPriceUsd * line.quantity,
    0,
  );
  const freeDelivery = qualifiesForFreeDeliverySubtotal(subtotalUsd);
  const deliveryUsd = freeDelivery ? 0 : singleProductOffer.deliveryUsd;
  const estimatedTotalUsd = subtotalUsd + deliveryUsd;

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCart();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, closeCart]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const startCheckout = useCallback(async () => {
    if (items.length === 0) return;
    
    setCheckoutError(null);
    setCheckoutLoading(true);
    
    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map((item) => ({
            id: item.id,
            name: item.name,
            quantity: item.quantity,
            unitPriceUsd: item.unitPriceUsd,
          })),
        }),
      });

      const contentType = response.headers.get("content-type");
      if (!contentType || !contentType.includes("application/json")) {
        const text = await response.text();
        console.error("Non-JSON response:", text.substring(0, 500));
        throw new Error(`Server returned ${response.status} - API route may be misconfigured`);
      }

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Checkout failed");
      }

      if (data.url) {
        clearCart();
        window.location.href = data.url;
      }
    } catch (err) {
      setCheckoutError(err instanceof Error ? err.message : "Something went wrong");
      setCheckoutLoading(false);
    }
  }, [items, clearCart]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.button
            type="button"
            aria-label="Close cart overlay"
            className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-title"
            className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col border-l border-orange-200 bg-white shadow-2xl"
            initial={reduce ? false : { x: "100%" }}
            animate={{ x: 0 }}
            exit={reduce ? undefined : { x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 320 }}
          >
            <div className="flex items-center justify-between border-b border-orange-100 px-5 py-4">
              <h2
                id="cart-title"
                className="text-xl font-bold text-slate-900"
              >
                Your adventure gear
              </h2>
              <button
                type="button"
                onClick={closeCart}
                className="rounded-xl border border-orange-200 px-3 py-1.5 text-sm font-bold bg-white transition-all duration-200 hover:bg-orange-50 hover:border-orange-300 focus:outline-none focus:ring-4 focus:ring-orange-300"
              >
                Close
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-4">
              {items.length === 0 ? (
                <p className="text-sm font-semibold text-slate-500">
                  Your cart is empty — pick a size and start your Jurassic journey.
                </p>
              ) : (
                <ul className="space-y-4">
                  {items.map((line) => (
                    <li
                      key={line.id}
                      className="rounded-2xl border border-orange-100 bg-orange-50/50 p-4"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="font-extrabold text-slate-900">
                            {line.name}
                          </p>
                          <p className="text-sm font-bold text-slate-500">
                            {formatUsd(line.unitPriceUsd)} each
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeLine(line.id)}
                          className="text-xs font-extrabold uppercase tracking-wide text-orange-600 transition-all duration-200 hover:text-orange-700 hover:underline focus:outline-none focus:ring-2 focus:ring-orange-300 rounded px-1"
                        >
                          Remove
                        </button>
                      </div>
                      <div className="mt-3 flex items-center justify-between">
                        <label className="text-xs font-extrabold text-slate-400 flex items-center">
                          Qty
                          <input
                            type="number"
                            min={1}
                            max={99}
                            value={line.quantity}
                            onChange={(e) =>
                              setLineQuantity(
                                line.id,
                                Number.parseInt(e.target.value, 10) || 0,
                              )
                            }
                            className="ml-2 w-16 rounded-lg border border-orange-200 px-2 py-1 text-sm font-bold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-orange-300 focus:border-orange-400"
                          />
                        </label>
                        <p className="text-sm font-extrabold">
                          {formatUsd(line.unitPriceUsd * line.quantity)}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="border-t border-orange-100 bg-white/90 p-5 backdrop-blur-sm">
              <div className="space-y-1 text-sm font-extrabold">
                <div className="flex items-center justify-between">
                  <span>Subtotal</span>
                  <span>{formatUsd(subtotalUsd)}</span>
                </div>
                <div className="flex items-center justify-between text-slate-500">
                  <span>Delivery</span>
                  <span className="font-extrabold text-orange-600">
                    {freeDelivery ? "Free" : formatUsd(deliveryUsd)}
                  </span>
                </div>
                <div className="flex items-center justify-between border-t border-orange-100 pt-2 text-base text-slate-900">
                  <span>Total</span>
                  <span>{formatUsd(estimatedTotalUsd)}</span>
                </div>
              </div>

              {checkoutError && (
                <p className="mt-2 text-sm font-semibold text-red-600" role="alert">
                  {checkoutError}
                </p>
              )}
              <button
                type="button"
                disabled={items.length === 0 || checkoutLoading}
                onClick={startCheckout}
                className="mt-4 w-full rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 py-4 text-sm font-black uppercase tracking-wider text-white shadow-lg shadow-orange-500/30 transition-all duration-200 enabled:hover:shadow-xl enabled:hover:shadow-orange-500/40 enabled:hover:-translate-y-0.5 enabled:active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-40 focus:outline-none focus:ring-4 focus:ring-orange-300"
              >
                {checkoutLoading ? "Redirecting to Stripe..." : "Secure Checkout"}
              </button>
              <p className="mt-4 text-[10px] text-center font-semibold text-slate-400">
                Secure SSL Encrypted Checkout
              </p>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
