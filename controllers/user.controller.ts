import { authorizeAdmin } from "@/lib/authMiddleware";
import { getUsers, updateUser, deleteUser, getChatUsers, searchChatUsers } from "@/services/user.service";
import { NextRequest, NextResponse } from "next/server";

export const getUsersController = async (
  req: NextRequest,
) => {
  try {
    const search =
      req.nextUrl.searchParams.get("q") || "";

    const page =
      Number(req.nextUrl.searchParams.get("page")) || 1;

    const limit =
      Number(req.nextUrl.searchParams.get("limit")) || 10;

    const result = await getUsers(
      search,
      page,
      limit,
    );

    return NextResponse.json(
      {
        success: true,
        ...result,
      },
      {
        status: 200,
      },
    );
  } catch (err: any) {
    return NextResponse.json(
      {
        success: false,
        message: err.message,
      },
      {
        status: 400,
      },
    );
  }
};

export const updateUserController = async (
  req: NextRequest,
  id: string,
) => {
  try {
    const { name, role } = await req.json();

    const updatedUser = await updateUser(
      id,
      name,
      role,
    );

    return NextResponse.json(
      {
        success: true,
        message: "User updated successfully",
        user: updatedUser,
      },
      {
        status: 200,
      },
    );
  } catch (err: any) {
    return NextResponse.json(
      {
        success: false,
        message: err.message,
      },
      {
        status: 400,
      },
    );
  }
};

export const deleteUserController = async (
  id: string,
  adminId: string
) => {
  try {
    await deleteUser(id, adminId);

    return NextResponse.json(
      {
        success: true,
        message: "User deleted successfully",
      },
      {
        status: 200,
      },
    );
  } catch (err: any) {
    return NextResponse.json(
      {
        success: false,
        message: err.message,
      },
      {
        status: 400,
      },
    );
  }
};

export const getChatUsersController = async (
  req: NextRequest,
) => {
  try {
    await authorizeAdmin(req);

    const idsParam = req.nextUrl.searchParams.get("ids") || "";

    const ids = idsParam
      .split(",")
      .filter(Boolean);

    const users = await getChatUsers(ids);

    return NextResponse.json({
      users,
    });
  } catch (error: any) {
    return NextResponse.json(
      {
        error: error.message,
      },
      {
        status: 500,
      },
    );
  }
};

export const searchChatUsersController = async (
  req: NextRequest,
) => {
  try {
    await authorizeAdmin(req);

    const search =
      req.nextUrl.searchParams.get("q") || "";

    const page =
      Number(req.nextUrl.searchParams.get("page")) || 1;

    const limit =
      Number(req.nextUrl.searchParams.get("limit")) || 10;

    const result = await searchChatUsers(
      search,
      page,
      limit,
    );

    return NextResponse.json({
      success: true,
      ...result,
    });
  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        message: error.message,
      },
      {
        status: 400,
      },
    );
  }
};