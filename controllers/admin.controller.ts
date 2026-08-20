import { NextResponse } from "next/server";
import { getDashboardData } from "@/services/admin.service";

export const getDashboardController = async () => {
  try {
    const dashboard = await getDashboardData();

    return NextResponse.json(
      {
        success: true,
        ...dashboard,
      },
      {
        status: 200,
      },
    );
  } catch (err: any) {
    return NextResponse.json(
      {
        success: false,
        message:
          err.message || "Failed to fetch dashboard data",
      },
      {
        status: 500,
      },
    );
  }
};