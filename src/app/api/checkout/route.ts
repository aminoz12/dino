import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";

// Lazy initialization - only create Stripe instance when needed
let stripeInstance: Stripe | null = null;

function getStripe(): Stripe {
  if (!stripeInstance) {
    const stripeKey = process.env.STRIPE_SECRET_KEY;
    if (!stripeKey) {
      throw new Error("STRIPE_SECRET_KEY is not set in environment variables");
    }
    stripeInstance = new Stripe(stripeKey, {
      apiVersion: "2026-03-25.dahlia",
    });
  }
  return stripeInstance;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { items } = body;

    if (!items || items.length === 0) {
      return NextResponse.json(
        { error: "No items in cart" },
        { status: 400 }
      );
    }

    // Calculate totals
    const subtotal = items.reduce(
      (acc: number, item: { unitPriceUsd: number; quantity: number }) =>
        acc + item.unitPriceUsd * item.quantity,
      0
    );

    // Free delivery threshold: $75
    const FREE_DELIVERY_THRESHOLD = 75;
    const deliveryUsd = subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : 12;

    // Build line items for Stripe
    const lineItems = items.map(
      (item: { name: string; unitPriceUsd: number; quantity: number }) => ({
        price_data: {
          currency: "usd",
          product_data: {
            name: item.name,
            images: ["https://dinocosplay.com/dinoproduct.png"],
          },
          unit_amount: Math.round(item.unitPriceUsd * 100),
        },
        quantity: item.quantity,
      })
    );

    // Add delivery fee if applicable
    if (deliveryUsd > 0) {
      lineItems.push({
        price_data: {
          currency: "usd",
          product_data: {
            name: "Delivery",
            description: "Standard shipping",
          },
          unit_amount: deliveryUsd * 100,
        },
        quantity: 1,
      });
    }

    // Create Stripe Checkout Session - Stripe collects shipping & billing info
    const stripe = getStripe();
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: lineItems,
      mode: "payment",
      success_url: `${process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"}/`,
      shipping_address_collection: {
        allowed_countries: ["US", "CA", "GB", "AU", "DE", "FR", "IT", "ES", "NL", "BE", "JP"],
      },
      phone_number_collection: {
        enabled: true,
      },
      billing_address_collection: "required",
      custom_text: {
        submit: {
          message: "Complete your order to receive your DinoCosplay costume!",
        },
      },
    });

    return NextResponse.json({ url: session.url });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : "Unknown error";
    console.error("Checkout error:", errorMessage);
    return NextResponse.json(
      { error: `Checkout failed: ${errorMessage}` },
      { status: 500 }
    );
  }
}
