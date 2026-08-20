import { getChatUsersController } from "@/controllers/user.controller";
import { NextRequest } from "next/server";

export async function GET(req: NextRequest) {
  return getChatUsersController(req);
}