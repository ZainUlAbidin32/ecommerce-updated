import { NextRequest, NextResponse } from "next/server";
import { authorizeAdmin } from "@/lib/authMiddleware";
import { getUsersController } from "@/controllers/user.controller";

export async function GET(req: NextRequest) {
  try {
    await authorizeAdmin(req);

    return getUsersController(req);
  } catch (err: any) {
    return NextResponse.json(
      {
        success: false,
        message: err.message,
      },
      {
        status: err.message.startsWith("Forbidden")
          ? 403
          : 401,
      },
    );
  }
}