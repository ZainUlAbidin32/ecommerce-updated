import { NextRequest } from "next/server";
import { createReviewController } from "@/controllers/review.controller";

export async function POST(req: NextRequest) {
  return createReviewController(req);
}