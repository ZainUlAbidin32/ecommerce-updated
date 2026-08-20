"use client";

import { FaStar } from "react-icons/fa";

interface StarRatingProps {
  rating: number;
  interactive?: boolean;
  onRatingChange?: (rating: number) => void;
  size?: number;
}

export default function StarRating({
  rating,
  interactive = false,
  onRatingChange,
  size = 16,
}: StarRatingProps) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => {
        const fillPercentage =
          Math.min(Math.max(rating - star + 1, 0), 1) * 100;

        const starContent = (
          <>
            <FaStar
              size={size}
              className="text-gray-300"
            />

            {fillPercentage > 0 && (
              <div
                className="absolute top-0 left-0 overflow-hidden"
                style={{ width: `${fillPercentage}%` }}
              >
                <FaStar
                  size={size}
                  className="text-yellow-500"
                />
              </div>
            )}
          </>
        );

        if (interactive) {
          return (
            <button
              key={star}
              type="button"
              onClick={() => onRatingChange?.(star)}
              className="relative cursor-pointer transition-transform hover:scale-110"
              aria-label={`Rate ${star} out of 5`}
            >
              {starContent}
            </button>
          );
        }

        return (
          <span key={star} className="relative">
            {starContent}
          </span>
        );
      })}
    </div>
  );
}