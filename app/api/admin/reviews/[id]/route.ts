import { NextRequest } from "next/server";
import { deleteReviewByAdminController } from "@/controllers/review.controller";

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;

  return deleteReviewByAdminController(req, id);
}