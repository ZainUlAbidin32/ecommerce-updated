import { NextRequest, NextResponse } from "next/server";
import { authorizeAdmin } from "@/lib/authMiddleware";
import { getOrdersController } from "@/controllers/order.controller";

export async function GET(req: NextRequest) {
  try {
    await authorizeAdmin(req);

    return getOrdersController(req);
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