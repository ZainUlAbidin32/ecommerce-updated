import { NextRequest, NextResponse } from "next/server";
import { authorizeAdmin } from "@/lib/authMiddleware";
import { updateOrderController } from "@/controllers/order.controller";

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    await authorizeAdmin(req);

    const { id } = await params;

    return updateOrderController(req, id);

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