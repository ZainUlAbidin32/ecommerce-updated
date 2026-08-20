import { getDashboardController } from "@/controllers/admin.controller";
import { authorizeAdmin } from "@/lib/authMiddleware";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  try {
    await authorizeAdmin(req);

    return getDashboardController();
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