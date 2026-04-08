import { NextResponse } from 'next/server';
import Stripe from 'stripe';

// Initialize stripe conditionally to prevent crashing during build if env var is missing
const stripe = process.env.STRIPE_SECRET_KEY ? new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: '2025-02-24.acacia', // Updated to the latest stable version 2025-02-24.acacia
}) : null;

export async function POST(req: Request) {
  try {
    // If Stripe is not configured yet, return a mock response to allow testing the UI flow
    if (!stripe) {
      return NextResponse.json({ url: null, message: "Dev mode: Stripe not configured." });
    }

    // In production, this URL will be dynamic
    const domain = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';

    const session = await stripe.checkout.sessions.create({
      line_items: [
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name: 'Premium Omikuji Fortune',
              description: 'Digital Fortune Telling Experience & Omamori Collection',
            },
            unit_amount: 299, // $2.99
          },
          quantity: 1,
        },
      ],
      mode: 'payment',
      success_url: `${domain}/draw?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${domain}/`,
    });

    return NextResponse.json({ url: session.url });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
