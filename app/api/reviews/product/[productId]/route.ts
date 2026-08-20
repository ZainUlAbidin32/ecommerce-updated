import { NextRequest } from "next/server";
import { getProductReviewsController } from "@/controllers/review.controller";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ productId: string }> },
) {
  const { productId } = await params;

  return getProductReviewsController(
    req,
    productId,
  );
}