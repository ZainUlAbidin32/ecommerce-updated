import { NextRequest, NextResponse } from "next/server";
import { authenticateUser } from "@/lib/authMiddleware";
import { getProfile, updateProfile } from "@/services/profile.service";

export const getProfileController = async (req: NextRequest) => {
  try {
    const userId = authenticateUser(req);
    const user = await getProfile(userId);
    return NextResponse.json(
      {
        success: true,
        user,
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
        status: 401,
      },
    );
  }
};

export const updateProfileController = async (req: NextRequest) => {
  try {
    const userId = authenticateUser(req);
    const formData = await req.formData()
    const name = formData.get("name") as string
    const image = formData.get("image") as File | null
    if (!name?.trim()) {
      throw new Error("Name is required");
    }
    const user = await updateProfile(userId, name, image);
    return NextResponse.json(
      {
        success: true,
        message: "Profile updated successfully",
        user,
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
