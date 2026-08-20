"use client";

import axiosInstance from "@/lib/axios";
import { useEffect, useState } from "react";
import { Product } from "@/types/product";
import Image from "next/image";
import { MdEdit } from "react-icons/md";
import { RiDeleteBin6Line } from "react-icons/ri";
import Link from "next/link";
import { toast } from "sonner";
import Pagination from "@/components/Pagination";
import Spinner from "@/components/Spinner";

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 400);

    return () => clearTimeout(timer);
  }, [search]);

  const getProducts = async () => {
    try {
      setLoading(true);

      const response = await axiosInstance.get(
        `/products?q=${debouncedSearch}&page=${page}&limit=8`,
      );

      setProducts(response.data.products);
      setTotalPages(response.data.totalPages);
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Failed to load products");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getProducts();
  }, [page, debouncedSearch]);

  const deleteProduct = async (id: string) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this product",
    );
    if (!confirmed) return;
    try {
      await axiosInstance.delete(`/products/${id}`);
      toast.success("Product Deleted Successfully.");
      await getProducts();
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Something Went Wrong");
    }
  };

  return (
    <div className="rounded-3xl bg-white p-8 shadow-2xl">
      <div className="mb-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="text-center md:text-left">
            <h1 className="text-2xl font-bold text-gray-900">
              Manage Products
            </h1>

            <p className="mt-0 text-lg text-gray-600">
              View, edit and delete your products.
            </p>
          </div>

          <Link
            href="/admin/products/create"
            className="flex items-center justify-center rounded-xl bg-amber-600 px-6 py-3 font-semibold text-white transition hover:bg-amber-700 md:inline-flex"
          >
            + Create Product
          </Link>
        </div>

        <input
          type="text"
          placeholder="Search by product name or brand..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          className="mt-6 w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-900 placeholder:text-gray-500 outline-none transition focus:border-amber-500"
        />
      </div>

      {loading ? (
        <Spinner text="Loading Products..." />
      ) : (
        <>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b bg-amber-100">
                  <th className="p-4 text-left font-semibold text-gray-900">
                    Image
                  </th>

                  <th className="p-4 text-left font-semibold text-gray-900">
                    Name
                  </th>

                  <th className="p-4 text-left font-semibold text-gray-900">
                    Brand
                  </th>

                  <th className="p-4 text-left font-semibold text-gray-900">
                    Price
                  </th>

                  <th className="p-4 text-left font-semibold text-gray-900">
                    Stock
                  </th>

                  <th className="p-4 text-left font-semibold text-gray-900">
                    Category
                  </th>

                  <th className="p-4 text-left font-semibold text-gray-900">
                    Featured
                  </th>

                  <th className="p-4 text-center font-semibold text-gray-900">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody>
                {products.map((product) => (
                  <tr
                    key={product._id}
                    className="border-b transition hover:bg-amber-50"
                  >
                    <td className="p-4">
                      <Image
                        src={product.images[0]}
                        alt={product.name}
                        width={70}
                        height={70}
                        className="rounded-lg object-cover"
                      />
                    </td>

                    <td className="p-4 font-medium text-gray-900">
                      {product.name}
                    </td>

                    <td className="p-4 text-gray-700">{product.brand}</td>

                    <td className="p-4 text-gray-700">${product.price}</td>

                    <td className="p-4 text-gray-700">{product.stock}</td>

                    <td className="p-4 text-gray-700">
                      {product.category.name}
                    </td>

                    <td className="p-4 text-gray-700">
                      {product.featured ? "Yes" : "No"}
                    </td>

                    <td className="p-4">
                      <div className="flex items-center justify-center gap-3">
                        <Link href={`/admin/products/${product._id}`}>
                          <button
                            type="button"
                            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white text-gray-700 transition hover:bg-amber-600 hover:text-white"
                          >
                            <MdEdit />
                          </button>
                        </Link>

                        <button
                          type="button"
                          onClick={() => deleteProduct(product._id)}
                          className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white text-gray-700 transition hover:bg-red-600 hover:text-white"
                        >
                          <RiDeleteBin6Line />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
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