"use client";

import { useEffect, useState } from "react";
import axiosInstance from "@/lib/axios";
import StarRating from "@/components/StarRating";
import { toast } from "sonner";
import { useAuth } from "@/context/AuthContext";
import Image from "next/image";

interface Review {
  _id: string;
  user: {
    _id: string;
    name: string;
    image?: string;
  };
  rating: number;
  comment: string;
  createdAt: string;
}

interface ProductReviewsProps {
  productId: string;
}

export default function ProductReviews({ productId }: ProductReviewsProps) {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [averageRating, setAverageRating] = useState(0);
  const [reviewCount, setReviewCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [editingReviewId, setEditingReviewId] = useState<string | null>(null);
  const [editRating, setEditRating] = useState(0);
  const [editComment, setEditComment] = useState("");
  const [updating, setUpdating] = useState(false);
  const [deletingReviewId, setDeletingReviewId] = useState<string | null>(null);
  const { user, isLoggedIn } = useAuth();
  const [showAllReviews, setShowAllReviews] = useState(false);
  const [sortOption, setSortOption] = useState<
    "recent" | "highest" | "lowest" | "oldest"
  >("recent");

  const userReview = reviews.find((review) => review.user._id === user?._id);

  const getReviews = async () => {
    try {
      setLoading(true);

      const response = await axiosInstance.get(`/reviews/product/${productId}`);

      setReviews(response.data.reviews);
      setAverageRating(response.data.averageRating);
      setReviewCount(response.data.reviewCount);
    } catch (error) {
      console.error("Failed to fetch reviews:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (productId) {
      getReviews();
    }
  }, [productId]);

  const handleSubmitReview = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      window.location.href = "/login";
      return;
    }

    if (rating === 0) {
      toast.error("Please select a rating");
      return;
    }

    if (!comment.trim()) {
      toast.error("Please write a review");
      return;
    }

    try {
      setSubmitting(true);

      await axiosInstance.post("/reviews", {
        productId,
        rating,
        comment,
      });

      toast.success("Review submitted successfully");

      setRating(0);
      setComment("");

      await getReviews();
    } catch (error: any) {
      console.error("Failed to submit review:", error);

      toast.error(
        error.response?.data?.message ||
          "Failed to submit review. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleEditReview = (review: Review) => {
    setEditingReviewId(review._id);
    setEditRating(review.rating);
    setEditComment(review.comment);
  };

  const handleUpdateReview = async () => {
    if (!editingReviewId) return;

    if (editRating === 0) {
      toast.error("Please select a rating");
      return;
    }

    if (!editComment.trim()) {
      toast.error("Please write a review");
      return;
    }

    try {
      setUpdating(true);

      await axiosInstance.put(`/reviews/${editingReviewId}`, {
        rating: editRating,
        comment: editComment,
      });

      toast.success("Review updated successfully");

      setEditingReviewId(null);
      setEditRating(0);
      setEditComment("");

      await getReviews();
    } catch (error: any) {
      console.error("Failed to update review:", error);

      toast.error(
        error.response?.data?.message ||
          "Failed to update review. Please try again.",
      );
    } finally {
      setUpdating(false);
    }
  };

  const handleDeleteReview = async (reviewId: string) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this review?",
    );

    if (!confirmed) return;

    try {
      setDeletingReviewId(reviewId);

      await axiosInstance.delete(`/reviews/${reviewId}`);

      toast.success("Review deleted successfully");

      await getReviews();
    } catch (error: any) {
      console.error("Failed to delete review:", error);

      toast.error(
        error.response?.data?.message ||
          "Failed to delete review. Please try again.",
      );
    } finally {
      setDeletingReviewId(null);
    }
  };

  const sortedReviews = [...reviews].sort((a, b) => {
    switch (sortOption) {
      case "highest":
        return b.rating - a.rating;

      case "lowest":
        return a.rating - b.rating;

      case "oldest":
        return (
          new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
        );

      case "recent":
      default:
        return (
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
    }
  });

  const displayedReviews = showAllReviews
    ? sortedReviews
    : sortedReviews.slice(0, 5);

  return (
    <section className="border-t border-gray-200 bg-white px-6 py-16">
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <div className="text-center">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-yellow-600">
            Customer Reviews
          </p>

          <h2 className="mt-2 text-3xl font-bold text-gray-900">
            Reviews & Ratings
          </h2>
        </div>

        {isLoggedIn && !userReview && (
          <div className="mt-8 rounded-2xl border border-gray-200 bg-gray-50 p-6">
            <h3 className="text-lg font-semibold text-gray-900">
              Write a Review
            </h3>

            <div className="mt-5">
              <p className="mb-2 text-sm font-medium text-gray-900">
                Your Rating
              </p>

              <StarRating
                rating={rating}
                interactive
                onRatingChange={setRating}
                size={22}
              />
            </div>

            <div className="mt-5">
              <label
                htmlFor="review-comment"
                className="mb-2 block text-sm font-medium text-gray-900"
              >
                Your Review
              </label>

              <textarea
                id="review-comment"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Share your experience with this product..."
                rows={4}
                className="w-full resize-none rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-yellow-500 focus:ring-2 focus:ring-yellow-100"
              />
            </div>

            <button
              onClick={handleSubmitReview}
              disabled={submitting}
              className="mt-5 rounded-xl bg-black px-6 py-3 font-semibold text-white transition hover:bg-yellow-600 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
            >
              {submitting ? "Submitting..." : "Submit Review"}
            </button>
          </div>
        )}

        {loading ? (
          <div className="mt-8 animate-pulse">
            <div className="h-6 w-32 rounded bg-gray-200" />
            <div className="mt-6 h-24 rounded-xl bg-gray-200" />
            <div className="mt-4 h-24 rounded-xl bg-gray-200" />
          </div>
        ) : reviews.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-gray-200 bg-gray-50 px-6 py-10 text-center">
            <h3 className="text-lg font-semibold text-gray-900">
              No reviews yet
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              Be the first customer to review this product.
            </p>
          </div>
        ) : (
          <>
            {/* Rating Summary */}
            <div className="mt-8 rounded-2xl border border-gray-200 bg-gray-50 p-6">
              <div className="flex items-center gap-4">
                <span className="text-4xl font-bold text-gray-900">
                  {averageRating.toFixed(1)}
                </span>

                <div>
                  <StarRating rating={averageRating} />

                  <p className="mt-1 text-sm text-gray-500">
                    Based on {reviewCount}{" "}
                    {reviewCount === 1 ? "review" : "reviews"}
                  </p>
                </div>
              </div>
            </div>

            {/* Reviews Header */}
            <div className="mt-8 flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900">
                Customer Reviews
              </h3>

              <select
                value={sortOption}
                onChange={(e) =>
                  setSortOption(
                    e.target.value as
                      | "recent"
                      | "highest"
                      | "lowest"
                      | "oldest",
                  )
                }
                className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-700 outline-none focus:border-yellow-500"
              >
                <option value="recent">Most Recent</option>
                <option value="highest">Highest Rated</option>
                <option value="lowest">Lowest Rated</option>
                <option value="oldest">Oldest</option>
              </select>
            </div>

            {/* Reviews */}
            <div className="mt-5 space-y-5">
              {displayedReviews.map((review) => {
                const isOwnReview = user?._id === review.user._id;
                const isEditing = editingReviewId === review._id;

                return (
                  <div
                    key={review._id}
                    className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
                  >
                    {isEditing ? (
                      /* Edit Review */
                      <div>
                        <h3 className="font-semibold text-gray-900">
                          Edit Your Review
                        </h3>

                        <div className="mt-4">
                          <p className="mb-2 text-sm font-medium text-gray-900">
                            Your Rating
                          </p>

                          <StarRating
                            rating={editRating}
                            interactive
                            onRatingChange={setEditRating}
                            size={22}
                          />
                        </div>

                        <textarea
                          value={editComment}
                          onChange={(e) => setEditComment(e.target.value)}
                          rows={4}
                          className="mt-4 w-full resize-none rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-yellow-500 focus:ring-2 focus:ring-yellow-100"
                        />

                        <div className="mt-4 flex gap-3">
                          <button
                            onClick={handleUpdateReview}
                            disabled={updating}
                            className="rounded-xl bg-black px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-yellow-600 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
                          >
                            {updating ? "Updating..." : "Update Review"}
                          </button>

                          <button
                            onClick={() => {
                              setEditingReviewId(null);
                              setEditRating(0);
                              setEditComment("");
                            }}
                            disabled={updating}
                            className="rounded-xl border border-gray-300 px-5 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      /* Normal Review */
                      <>
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex items-center gap-3">
                            {review.user.image ? (
                              <Image
                                src={review.user.image}
                                alt={review.user.name}
                                width={40}
                                height={40}
                                className="h-10 w-10 rounded-full object-cover"
                              />
                            ) : (
                              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-yellow-100 text-sm font-bold text-yellow-700">
                                {review.user.name.charAt(0).toUpperCase()}
                              </div>
                            )}

                            <div>
                              <h3 className="font-semibold text-gray-900">
                                {review.user.name}
                              </h3>

                              <div className="mt-1">
                                <StarRating rating={review.rating} />
                              </div>
                            </div>
                          </div>

                          <span className="text-sm text-gray-500">
                            {new Date(review.createdAt).toLocaleDateString()}
                          </span>
                        </div>

                        <p className="mt-4 leading-7 text-gray-600">
                          {review.comment}
                        </p>

                        {isOwnReview && (
                          <div className="mt-5 flex gap-4">
                            <button
                              onClick={() => handleEditReview(review)}
                              className="text-sm font-semibold text-gray-600 transition hover:text-yellow-600 cursor-pointer"
                            >
                              Edit
                            </button>

                            <button
                              onClick={() => handleDeleteReview(review._id)}
                              disabled={deletingReviewId === review._id}
                              className="text-sm font-semibold text-red-500 transition hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
                            >
                              {deletingReviewId === review._id
                                ? "Deleting..."
                                : "Delete"}
                            </button>
                          </div>
                        )}
                      </>
                    )}
                  </div>
                );
              })}
            </div>

            {reviews.length > 5 && (
              <div className="mt-8 text-center">
                <button
                  onClick={() => setShowAllReviews((prev) => !prev)}
                  className="rounded-xl border border-gray-300 px-6 py-3 text-sm font-semibold text-gray-700 transition hover:border-yellow-600 hover:text-yellow-600"
                >
                  {showAllReviews ? "Show Less Reviews" : "Show All Reviews"}
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
