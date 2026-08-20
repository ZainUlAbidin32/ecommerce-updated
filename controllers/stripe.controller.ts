import { NextRequest, NextResponse } from "next/server";
import { authenticateUser } from "@/lib/authMiddleware";
import { createCheckoutSession } from "@/services/stripe.service";

export const createCheckoutSessionController = async (
  req: NextRequest,
) => {
  try {
    const userId = authenticateUser(req);

    const shippingAddress = await req.json();

    const session = await createCheckoutSession(
      userId,
      shippingAddress,
    );

    return NextResponse.json(
      {
        success: true,
        url: session.url,
      },
      { status: 200 },
    );
  } catch (err: any) {
    console.error("Stripe Checkout Error:", err);

    return NextResponse.json(
      {
        success: false,
        message:
          err.message ||
          "Failed to create checkout session",
      },
      { status: 500 },
    );
  }
};