import { NextRequest } from "next/server";
import { markNotificationsAsReadController } from "@/controllers/notification.controller";

export async function PUT(req: NextRequest) {
  return markNotificationsAsReadController(req);
}