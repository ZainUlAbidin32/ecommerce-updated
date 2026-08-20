import { createCheckoutSessionController } from "@/controllers/stripe.controller";
import { NextRequest } from "next/server";

export async function POST(req: NextRequest) {
  return createCheckoutSessionController(req);
}