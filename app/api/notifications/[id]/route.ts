import { NextRequest } from "next/server";
import { deleteNotificationController } from "@/controllers/notification.controller";

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;

  return deleteNotificationController(req, id);
}