import { getNotificationsController } from "@/controllers/notification.controller";
import { NextRequest } from "next/server";

export async function GET(req: NextRequest) {
  return getNotificationsController(req);
}