import { connectDB } from "@/lib/db";
import Review from "@/models/Review";
import Order from "@/models/Order";
import Product from "@/models/Product";
import mongoose from "mongoose";
import User from "@/models/User";

export const createReview = async (
  userId: string,
  productId: string,
  rating: number,
  comment: string,
) => {
  await connectDB();

  if (!mongoose.Types.ObjectId.isValid(productId)) {
    throw new Error("Invalid product ID");
  }

  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    throw new Error("Rating must be between 1 and 5");
  }

  if (!comment.trim()) {
    throw new Error("Review comment is required");
  }

  const product = await Product.findById(productId);

  if (!product) {
    throw new Error("Product not found");
  }

  // Check whether the user purchased and received this product
  const deliveredOrder = await Order.findOne({
    user: userId,
    status: "delivered",
    "items.product": productId,
  });

  if (!deliveredOrder) {
    throw new Error(
      "You can only review products you have purchased and received.",
    );
  }

  // Prevent multiple reviews for the same product
  const existingReview = await Review.findOne({
    product: productId,
    user: userId,
  });

  if (existingReview) {
    throw new Error("You have already reviewed this product");
  }

  const review = await Review.create({
    product: productId,
    user: userId,
    rating,
    comment: comment.trim(),
  });

  return review;
};

export const getProductReviews = async (productId: string) => {
  await connectDB();

  if (!mongoose.Types.ObjectId.isValid(productId)) {
    throw new Error("Invalid product ID");
  }

  const product = await Product.findById(productId);

  if (!product) {
    throw new Error("Product not found");
  }

  const reviews = await Review.find({
    product: productId,
  })
    .populate("user", "name image")
    .sort({ createdAt: -1 });

  const result = await Review.aggregate([
    {
      $match: {
        product: new mongoose.Types.ObjectId(productId),
      },
    },
    {
      $group: {
        _id: null,
        averageRating: { $avg: "$rating" },
        reviewCount: { $sum: 1 },
      },
    },
  ]);

  const averageRating = result.length > 0 ? result[0].averageRating : 0;

  const reviewCount = result.length > 0 ? result[0].reviewCount : 0;

  return {
    reviews,
    averageRating: Number(averageRating.toFixed(1)),
    reviewCount,
  };
};

export const updateReview = async (
  userId: string,
  reviewId: string,
  rating: number,
  comment: string,
) => {
  await connectDB();

  if (!mongoose.Types.ObjectId.isValid(reviewId)) {
    throw new Error("Invalid review ID");
  }

  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    throw new Error("Rating must be between 1 and 5");
  }

  if (!comment.trim()) {
    throw new Error("Review comment is required");
  }

  const review = await Review.findOne({
    _id: reviewId,
    user: userId,
  });

  if (!review) {
    throw new Error("Review not found or unauthorized");
  }

  review.rating = rating;
  review.comment = comment.trim();

  await review.save();

  return review;
};

export const deleteReview = async (userId: string, reviewId: string) => {
  await connectDB();

  if (!mongoose.Types.ObjectId.isValid(reviewId)) {
    throw new Error("Invalid review ID");
  }

  const review = await Review.findOneAndDelete({
    _id: reviewId,
    user: userId,
  });

  if (!review) {
    throw new Error("Review not found or unauthorized");
  }

  return review;
};

export const getAllReviews = async (
  page: number = 1,
  limit: number = 10,
  sort: string = "recent",
  search: string = "",
) => {
  await connectDB();

  const skip = (page - 1) * limit;

  // Search by user name or product name
  let query: any = {};

  if (search.trim()) {
    const searchRegex = new RegExp(search.trim(), "i");

    const users = await User.find({ name: searchRegex }).select("_id");

    const products = await Product.find({ name: searchRegex }).select("_id");

    query = {
      $or: [
        { user: { $in: users.map((user) => user._id) } },
        { product: { $in: products.map((product) => product._id) } },
      ],
    };
  }

  // Sorting
  let sortOption: any = { createdAt: -1 };

  switch (sort) {
    case "oldest":
      sortOption = { createdAt: 1 };
      break;

    case "highest":
      sortOption = { rating: -1, createdAt: -1 };
      break;

    case "lowest":
      sortOption = { rating: 1, createdAt: -1 };
      break;

    case "recent":
    default:
      sortOption = { createdAt: -1 };
      break;
  }

  const [reviews, totalReviews] = await Promise.all([
    Review.find(query)
      .populate("user", "name image")
      .populate("product", "name images")
      .sort(sortOption)
      .skip(skip)
      .limit(limit),

    Review.countDocuments(query),
  ]);

  return {
    reviews,
    totalReviews,
    totalPages: Math.ceil(totalReviews / limit),
    currentPage: page,
  };
};

export const deleteReviewByAdmin = async (reviewId: string) => {
  await connectDB();

  if (!mongoose.Types.ObjectId.isValid(reviewId)) {
    throw new Error("Invalid review ID");
  }

  const review = await Review.findByIdAndDelete(reviewId);

  if (!review) {
    throw new Error("Review not found");
  }

  return review;
};
