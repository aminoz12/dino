import type { CartLine } from "@/lib/store/use-cart-store";
import { products } from "@/lib/data";

/**
 * Maps a cart line to Stripe Checkout Session params.
 */
export function resolveStripeCheckoutParams(
  line: Pick<CartLine, "id" | "quantity">,
): { sizeId: string; quantity: number } | null {
  const qty = Math.min(99, Math.max(1, line.quantity));

  for (const product of products) {
    if (product.options.some((o) => o.id === line.id)) {
      return { sizeId: line.id, quantity: qty };
    }
  }

  return null;
}
