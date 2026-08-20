import { NextRequest } from "next/server";
import { verifyPaymentController } from "@/controllers/payment.controller";

export async function POST(req: NextRequest) {
  return verifyPaymentController(req);
}