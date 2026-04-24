export type CheckoutItem = {
  id: string;
  quantity: number;
};

/**
 * Redirects to the checkout page.
 * In a real app, this would call /api/checkout.
 */
export async function redirectToStripeCheckout(items: CheckoutItem[]) {
  console.log("Redirecting to checkout with items:", items);
  // Simulate a delay and then "checkout"
  await new Promise((r) => setTimeout(r, 1000));
  alert("Checkout successful! (Simulation)");
}
