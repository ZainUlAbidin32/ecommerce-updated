import { NextRequest, NextResponse } from "next/server";
import { authenticateUser, authorizeAdmin } from "@/lib/authMiddleware";
import {
  createReview,
  getProductReviews,
  updateReview,
  deleteReview,
  deleteReviewByAdmin,
  getAllReviews,
} from "@/services/review.service";

export const createReviewController = async (
  req: NextRequest,
) => {
  try {
    const userId = authenticateUser(req);

    const { productId, rating, comment } = await req.json();

    const review = await createReview(
      userId,
      productId,
      rating,
      comment,
    );

    return NextResponse.json(
      {
        success: true,
        message: "Review added successfully",
        review,
      },
      { status: 201 },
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

export const getProductReviewsController = async (
  req: NextRequest,
  productId: string,
) => {
  try {
    const result = await getProductReviews(productId);

    return NextResponse.json(
      {
        success: true,
        ...result,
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

export const updateReviewController = async (
  req: NextRequest,
  reviewId: string,
) => {
  try {
    const userId = authenticateUser(req);

    const { rating, comment } = await req.json();

    const review = await updateReview(
      userId,
      reviewId,
      rating,
      comment,
    );

    return NextResponse.json(
      {
        success: true,
        message: "Review updated successfully",
        review,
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

export const deleteReviewController = async (
  req: NextRequest,
  reviewId: string,
) => {
  try {
    const userId = authenticateUser(req);

    await deleteReview(userId, reviewId);

    return NextResponse.json(
      {
        success: true,
        message: "Review deleted successfully",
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

export const getAllReviewsController = async (
  req: NextRequest,
) => {
  try {
    await authorizeAdmin(req);

    const { searchParams } = new URL(req.url);

    const page = Number(searchParams.get("page")) || 1;
    const limit = Number(searchParams.get("limit")) || 10;
    const sort = searchParams.get("sort") || "recent";
    const search = searchParams.get("search") || "";

    const result = await getAllReviews(
      page,
      limit,
      sort,
      search,
    );

    return NextResponse.json(
      {
        success: true,
        ...result,
      },
      { status: 200 },
    );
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
};

export const deleteReviewByAdminController = async (
  req: NextRequest,
  reviewId: string,
) => {
  try {
    await authorizeAdmin(req);

    await deleteReviewByAdmin(reviewId);

    return NextResponse.json(
      {
        success: true,
        message: "Review deleted successfully",
      },
      { status: 200 },
    );
  } catch (err: any) {
    return NextResponse.json(
      {
        success: false,
        message: err.message,
      },
      {
        status: err.message.startsWith("Forbidden")
          ? 403
          : 400,
      },
    );
  }
};