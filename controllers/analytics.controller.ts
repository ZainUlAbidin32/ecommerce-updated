import { getAnalyticsData } from "@/services/analytics.service";
import { NextResponse } from "next/server";

export const getAnalyticsController = async () => {
  try {
    const analytics = await getAnalyticsData();

    return NextResponse.json(
      {
        success: true,
        analytics,
      },
      { status: 200 },
    );
  } catch (err: any) {
    return NextResponse.json(
      {
        success: false,
        message: err.message,
      },
      { status: 400 },
    );
  }
};