import { NextRequest } from "next/server";
import { clearNotificationsController } from "@/controllers/notification.controller";

export async function DELETE(req: NextRequest) {
  return clearNotificationsController(req);
}