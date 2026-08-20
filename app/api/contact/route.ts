import { createContactController } from "@/controllers/contact.controller";
import { NextRequest } from "next/server";

export async function POST(req: NextRequest) {
  return createContactController(req);
}