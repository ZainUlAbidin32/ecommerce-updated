import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { searchStore } from "@/services/search.service";

export const searchController = async (req: NextRequest) => {
  try {
    await connectDB();

    const query = req.nextUrl.searchParams.get("q")?.trim();

    if (!query) {
      return NextResponse.json([]);
    }

    const results = await searchStore(query);

    return NextResponse.json(results);
  } catch (error) {
    console.error("Search Error:", error);

    return NextResponse.json(
      { message: "Failed to search." },
      { status: 500 },
    );
  }
};