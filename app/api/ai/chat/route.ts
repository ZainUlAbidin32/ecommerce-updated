import { chatWithAIController } from "@/controllers/ai.controller";
import { NextRequest } from "next/server";

export async function POST(req: NextRequest) {
  return chatWithAIController(req);
}