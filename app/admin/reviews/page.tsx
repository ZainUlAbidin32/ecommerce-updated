"use client";

import { useEffect, useState } from "react";
import axiosInstance from "@/lib/axios";
import { toast } from "sonner";
import Image from "next/image";
import { FiStar, FiTrash2 } from "react-icons/fi";
import Pagination from "@/components/Pagination";
import Spinner from "@/components/Spinner";

interface Review {
  _id: string;
  user: {
    _id: string;
    name: string;
    image?: string;
  };
  product: {
    _id: string;
    name: string;
  };
  rating: number;
  comment: string;
  createdAt: string;
}

export default function AdminReviewsPage() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [deletingReviewId, setDeletingReviewId] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [sortOption, setSortOption] = useState<
    "recent" | "oldest" | "highest" | "lowest"
  >("recent");

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 400);

    return () => clearTimeout(timer);
  }, [search]);

  const getReviews = async () => {
    try {
      setLoading(true);

      const response = await axiosInstance.get(
        `/admin/reviews?page=${page}&limit=10&sort=${sortOption}&search=${debouncedSearch}`,
      );

      setReviews(response.data.reviews);
      setTotalPages(response.data.totalPages);
    } catch (error: any) {
      console.error("Failed to fetch reviews:", error);

      toast.error(
        error.response?.data?.message ||
          "Failed to load reviews. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getReviews();
  }, [page, debouncedSearch, sortOption]);

  const handleDeleteReview = async (reviewId: string) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this review?",
    );

    if (!confirmed) return;

    try {
      setDeletingReviewId(reviewId);

      await axiosInstance.delete(`/admin/reviews/${reviewId}`);

      await getReviews();
      toast.success("Review deleted successfully");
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

  return (
    <div>
      {/* Header */}
      <div className="mb-8 text-center md:text-left">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-yellow-600">
          Customer Feedback
        </p>

        <h1 className="mt-2 text-3xl font-bold text-gray-900">Reviews</h1>

        <p className="mt-2 text-gray-600">View and manage customer reviews.</p>
      </div>

      <div className="mt-6 flex flex-col gap-4 md:flex-row">
        <input
          type="text"
          placeholder="Search by customer or product..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-900 placeholder:text-gray-500 outline-none transition focus:border-amber-500"
        />

        <select
          value={sortOption}
          onChange={(e) => {
            setSortOption(
              e.target.value as "recent" | "oldest" | "highest" | "lowest",
            );
            setPage(1);
          }}
          className="cursor-pointer rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none transition focus:border-amber-500"
        >
          <option value="recent">Newest</option>
          <option value="oldest">Oldest</option>
          <option value="highest">Highest Rated</option>
          <option value="lowest">Lowest Rated</option>
        </select>
      </div>

      {/* Reviews */}
      {loading ? (
        <Spinner text="Loading Reviews..." />
      ) : reviews.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-gray-200 bg-white px-6 py-12 text-center shadow-sm">
          <h2 className="text-lg font-semibold text-gray-900">
            No reviews yet
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            Customer reviews will appear here once they are submitted.
          </p>
        </div>
      ) : (
        <>
          <div className="mt-8 space-y-5">
            {reviews.map((review) => (
              <div
                key={review._id}
                className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
              >
                {/* Top Row */}
                <div className="flex items-start justify-between gap-4">
                  <div className="flex min-w-0 items-center gap-3">
                    {/* User Avatar */}
                    {review.user.image ? (
                      <Image
                        src={review.user.image}
                        alt={review.user.name}
                        width={44}
                        height={44}
                        className="h-11 w-11 shrink-0 rounded-full object-cover"
                      />
                    ) : (
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-yellow-100 text-sm font-bold text-yellow-700">
                        {review.user.name.charAt(0).toUpperCase()}
                      </div>
                    )}

                    <div className="min-w-0">
                      <h2 className="truncate font-semibold text-gray-900">
                        {review.user.name}
                      </h2>

                      <p className="truncate text-sm text-gray-500">
                        {review.product.name}
                      </p>
                    </div>
                  </div>

                  <span className="shrink-0 text-sm text-gray-500">
                    {new Date(review.createdAt).toLocaleDateString()}
                  </span>
                </div>

                {/* Rating */}
                <div className="mt-4 flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <FiStar
                      key={star}
                      className={
                        star <= review.rating
                          ? "fill-yellow-400 text-yellow-400"
                          : "text-gray-300"
                      }
                      size={18}
                    />
                  ))}

                  <span className="ml-2 text-sm font-medium text-gray-600">
                    {review.rating}/5
                  </span>
                </div>

                {/* Comment */}
                <p className="mt-4 leading-7 text-gray-600">{review.comment}</p>

                {/* Actions */}
                <div className="mt-5 flex justify-end border-t border-gray-100 pt-4">
                  <button
                    onClick={() => handleDeleteReview(review._id)}
                    disabled={deletingReviewId === review._id}
                    className="flex cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-red-500 transition hover:bg-red-50 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <FiTrash2 />

                    {deletingReviewId === review._id ? "Deleting..." : "Delete"}
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          <Pagination
            currentPage={page}
            totalPages={totalPages}
            setPage={setPage}
          />
        </>
      )}
    </div>
  );
}
