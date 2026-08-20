import { NextRequest, NextResponse } from "next/server";
import { authorizeAdmin } from "@/lib/authMiddleware";
import { deleteUserController, updateUserController } from "@/controllers/user.controller";

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    await authorizeAdmin(req);
    const { id } = await params;
    return updateUserController(req, id);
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

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const adminId = await authorizeAdmin(req);
    const { id } = await params;
    return deleteUserController(id, adminId)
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