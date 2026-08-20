"use client";

import ProductCard from "@/components/ProductCard";
import { Product } from "@/types/product";

interface ProductGridProps {
  products: Product[];
  loading: boolean;
}

export default function ProductGrid({
  products,
  loading,
}: ProductGridProps) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 8 }).map((_, index) => (
          <div
            key={index}
            className="animate-pulse overflow-hidden rounded-2xl bg-white shadow-sm"
          >
            {/* Image Skeleton */}
            <div className="aspect-square bg-gray-200" />

            {/* Content Skeleton */}
            <div className="space-y-4 p-5">
              <div className="h-3 w-20 rounded bg-gray-200" />

              <div className="h-5 w-3/4 rounded bg-gray-200" />

              <div className="h-4 w-full rounded bg-gray-200" />

              <div className="h-4 w-2/3 rounded bg-gray-200" />

              <div className="h-6 w-24 rounded bg-gray-200" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 xl:grid-cols-3">
      {products.map((product) => (
        <ProductCard key={product._id} product={product} />
      ))}
    </div>
  );
}
