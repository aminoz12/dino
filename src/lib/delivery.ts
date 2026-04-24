export const FREE_DELIVERY_THRESHOLD_USD = 0; // Free for all

export function qualifiesForFreeDeliverySubtotal(subtotalUsd: number) {
  return subtotalUsd >= FREE_DELIVERY_THRESHOLD_USD;
}
