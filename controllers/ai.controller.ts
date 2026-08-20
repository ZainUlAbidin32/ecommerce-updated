import { NextRequest, NextResponse } from "next/server";
import { generateAIResponse } from "@/services/ai.service";
import { verifyToken } from "@/lib/auth";

export const chatWithAIController = async (req: NextRequest) => {
  try {
    const body = await req.json();
    const { message } = body;

    if (typeof message !== "string" || !message.trim()) {
      return NextResponse.json(
        {
          success: false,
          message: "Message is required",
        },
        { status: 400 }
      );
    }

    let userId: string | null = null;

    const authHeader = req.headers.get("authorization");

    if (authHeader?.startsWith("Bearer ")) {
      const token = authHeader.split(" ")[1];

      if (token) {
        try {
          const decoded = verifyToken(token);
          userId = decoded.userId;
        } catch {
          userId = null;
        }
      }
    }

    const response = await generateAIResponse(message, userId);

    return NextResponse.json({
      success: true,
      response,
    });
  } catch (error: any) {
    console.error("AI Controller Error:", error);

    const message = error?.message || "Something went wrong";

    if (message === "Message is required") {
      return NextResponse.json(
        {
          success: false,
          message,
        },
        { status: 400 }
      );
    }

    if (message.includes("temporarily unavailable")) {
      return NextResponse.json(
        {
          success: false,
          message,
        },
        { status: 429 }
      );
    }

    return NextResponse.json(
      {
        success: false,
        message,
      },
      { status: 500 }
    );
  }
};