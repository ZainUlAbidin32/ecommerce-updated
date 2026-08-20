import { NextRequest, NextResponse } from "next/server";
import { authenticateUser } from "@/lib/authMiddleware";
import { verifyPayment } from "@/services/payment.service";

export const verifyPaymentController = async (
  req: NextRequest,
) => {
  try {
    const userId = authenticateUser(req);

    const { sessionId } = await req.json();

    if (!sessionId) {
      return NextResponse.json(
        {
          success: false,
          message: "Session ID is required",
        },
        { status: 400 },
      );
    }

    const order = await verifyPayment(
      userId,
      sessionId,
    );

    return NextResponse.json(
      {
        success: true,
        message: "Payment verified successfully",
        order,
      },
      { status: 200 },
    );
  } catch (err: any) {
    console.error("Payment Verification Error:", err);

    return NextResponse.json(
      {
        success: false,
        message:
          err.message ||
          "Payment verification failed",
      },
      { status: 400 },
    );
  }
};