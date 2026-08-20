import { registerNotificationTokenController } from "@/controllers/notification.controller";
import { NextRequest } from "next/server";

export async function POST(req: NextRequest) {
  return registerNotificationTokenController(req);
}