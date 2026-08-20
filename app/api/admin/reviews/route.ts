import { NextRequest } from "next/server";
import { getAllReviewsController } from "@/controllers/review.controller";

export async function GET(req: NextRequest) {
  return getAllReviewsController(req);
}