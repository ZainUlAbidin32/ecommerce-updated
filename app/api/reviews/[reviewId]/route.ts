import { NextRequest } from "next/server";
import {
  updateReviewController,
  deleteReviewController,
} from "@/controllers/review.controller";

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ reviewId: string }> },
) {
  const { reviewId } = await params;

  return updateReviewController(
    req,
    reviewId,
  );
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ reviewId: string }> },
) {
  const { reviewId } = await params;

  return deleteReviewController(
    req,
    reviewId,
  );
}