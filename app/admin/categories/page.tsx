"use client";

import Spinner from "@/components/Spinner";
import axiosInstance from "@/lib/axios";
import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";
import { IoClose } from "react-icons/io5";
import { MdCancel, MdEdit, MdSave } from "react-icons/md";
import { FaSpinner } from "react-icons/fa";
import { toast } from "sonner";

interface Category {
  _id: string;
  name: string;
  image: string;
  productCount: number;
}

interface Pagination {
  currentPage: number;
  totalCategories: number;
  totalPages: number;
}

export default function CreateCategoriesPage() {
  const [name, setName] = useState("");
  const [image, setImage] = useState<File | null>(null);

  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  const [currentPage, setCurrentPage] = useState(1);
  const [pagination, setPagination] = useState<Pagination>({
    currentPage: 1,
    totalCategories: 0,
    totalPages: 1,
  });

  // Edit modal
  const [editingId, setEditingId] = useState("");
  const [editingName, setEditingName] = useState("");
  const [editingImage, setEditingImage] = useState<File | null>(null);
  const [editingCurrentImage, setEditingCurrentImage] = useState("");

  const fileInputRef = useRef<HTMLInputElement>(null);
  const editFileInputRef = useRef<HTMLInputElement>(null);

  const getCategories = async (page = currentPage) => {
    try {
      setLoading(true);

      const response = await axiosInstance.get(
        `/categories?page=${page}&limit=8`
      );

      setCategories(response.data.categories);

      setPagination(response.data.pagination);
    } catch (err: any) {
      toast.error(
        err?.response?.data?.message || "Failed to load categories"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getCategories(currentPage);
  }, [currentPage]);

  const createCategory = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim()) {
      toast.error("Enter Category Name");
      return;
    }

    if (!image) {
      toast.error("Select a Category Image");
      return;
    }

    try {
      setLoading(true);

      const formData = new FormData();

      formData.append("name", name.trim());
      formData.append("image", image);

      await axiosInstance.post("/categories", formData);

      setName("");
      setImage(null);

      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }

      toast.success("Category created successfully");

      // Return to first page so newly created category is visible
      setCurrentPage(1);

      await getCategories(1);
    } catch (err: any) {
      toast.error(
        err.response?.data?.message || "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  const deleteCategory = async (id: string) => {
    try {
      await axiosInstance.delete(`/categories/${id}`);

      toast.success("Category deleted successfully.");

      // If last item on a page was deleted, move back one page
      if (
        categories.length === 1 &&
        currentPage > 1
      ) {
        setCurrentPage((prev) => prev - 1);
      } else {
        await getCategories(currentPage);
      }
    } catch (err: any) {
      toast.error(
        err.response?.data?.message || "Something went wrong"
      );
    }
  };

  const updateCategory = async () => {
    if (!editingName.trim()) {
      toast.error("Enter Category Name");
      return;
    }

    try {
      setLoading(true);

      const formData = new FormData();

      formData.append("name", editingName.trim());

      if (editingImage) {
        formData.append("image", editingImage);
      }

      await axiosInstance.put(
        `/categories/${editingId}`,
        formData
      );

      toast.success("Category updated successfully");

      closeEditModal();

      await getCategories(currentPage);
    } catch (err: any) {
      toast.error(
        err.response?.data?.message || "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  const startEditing = (category: Category) => {
    setEditingId(category._id);
    setEditingName(category.name);
    setEditingImage(null);
    setEditingCurrentImage(category.image);

    if (editFileInputRef.current) {
      editFileInputRef.current.value = "";
    }
  };

  const closeEditModal = () => {
    setEditingId("");
    setEditingName("");
    setEditingImage(null);
    setEditingCurrentImage("");

    if (editFileInputRef.current) {
      editFileInputRef.current.value = "";
    }
  };

  return (
    <div className="rounded-3xl bg-white p-5 shadow-2xl sm:p-8">
      {/* PAGE HEADER */}
      <div className="mb-10 text-center">
        <h1 className="text-2xl font-bold text-gray-900">
          Manage Categories
        </h1>

        <p className="mt-1 text-base text-gray-600 sm:text-lg">
          Create, edit and organize your product categories.
        </p>
      </div>

      {/* CREATE CATEGORY */}
      <form onSubmit={createCategory} className="mb-12">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* NAME */}
          <div className="relative">
            <label className="absolute -top-3 left-5 bg-white px-2 text-sm font-semibold text-gray-500">
              Category Name
            </label>

            <input
              type="text"
              placeholder="Enter Category Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-full border-2 border-gray-300 bg-white px-5 py-3 text-gray-900 outline-none transition placeholder:text-gray-500 focus:border-amber-600"
            />
          </div>

          {/* IMAGE */}
          <div className="relative">
            <label className="absolute -top-3 left-5 bg-white px-2 text-sm font-semibold text-gray-500">
              Category Image
            </label>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={(e) =>
                setImage(e.target.files?.[0] || null)
              }
              className="w-full cursor-pointer rounded-full border-2 border-dashed border-gray-300 bg-white px-5 py-2.5 text-sm text-gray-900 file:mr-4 file:rounded-lg file:border-0 file:bg-amber-600 file:px-4 file:py-2 file:text-white hover:file:bg-amber-700"
            />
          </div>
        </div>

        {/* IMAGE PREVIEW */}
        {image && (
          <div className="mt-5 flex items-center gap-4">
            <Image
              src={URL.createObjectURL(image)}
              alt="Category preview"
              width={80}
              height={80}
              className="h-20 w-20 rounded-xl border object-cover"
            />

            <div className="min-w-0">
              <p className="truncate font-medium text-gray-900">
                {image.name}
              </p>

              <p className="text-sm text-gray-500">
                Image selected
              </p>
            </div>
          </div>
        )}

        {/* CREATE BUTTON */}
        <div className="mt-6 flex justify-end">
          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-amber-600 px-8 py-3 font-semibold text-white transition hover:bg-amber-700 disabled:cursor-not-allowed disabled:bg-amber-400 sm:w-auto"
          >
            {loading ? (
              <>
                <FaSpinner className="animate-spin" />
                Creating...
              </>
            ) : (
              "Create Category"
            )}
          </button>
        </div>
      </form>

      {/* CATEGORY HEADER */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">
            Categories
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            {pagination.totalCategories} total categories
          </p>
        </div>

        <span className="rounded-full bg-amber-100 px-4 py-1 font-semibold text-amber-700">
          {categories.length}
        </span>
      </div>

      {/* CATEGORY LIST */}
      {loading && categories.length === 0 ? (
        <Spinner text="Loading Categories..." />
      ) : categories.length === 0 ? (
        <div className="py-16 text-center">
          <h3 className="text-2xl font-semibold text-gray-900">
            No Categories Found
          </h3>

          <p className="mt-2 text-gray-600">
            Create your first category above.
          </p>
        </div>
      ) : (
        <>
          {/* CATEGORY GRID */}
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {categories.map((category) => (
              <div
                key={category._id}
                className="rounded-2xl bg-gray-100 p-4 shadow-sm"
              >
                <div className="flex items-center gap-4">
                  {/* IMAGE */}
                  <Image
                    src={category.image}
                    alt={category.name}
                    width={80}
                    height={80}
                    className="h-20 w-20 shrink-0 rounded-xl object-cover"
                  />

                  {/* INFO */}
                  <div className="min-w-0 flex-1">
                    <p className="break-words text-lg font-semibold text-gray-900">
                      {category.name}
                    </p>

                    <p className="mt-1 text-sm text-gray-500">
                      {category.productCount}{" "}
                      {category.productCount === 1
                        ? "Product"
                        : "Products"}
                    </p>
                  </div>

                  {/* ACTIONS */}
                  <div className="flex shrink-0 flex-col gap-2 sm:flex-row">
                    <button
                      type="button"
                      onClick={() => startEditing(category)}
                      className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white text-gray-700 transition hover:bg-amber-600 hover:text-white"
                      title="Edit category"
                    >
                      <MdEdit />
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        deleteCategory(category._id)
                      }
                      className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white text-gray-700 transition hover:bg-red-600 hover:text-white"
                      title="Delete category"
                    >
                      <IoClose />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* PAGINATION */}
          {pagination.totalPages > 1 && (
            <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
              <button
                type="button"
                disabled={currentPage === 1}
                onClick={() =>
                  setCurrentPage((prev) => prev - 1)
                }
                className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Previous
              </button>

              {Array.from(
                { length: pagination.totalPages },
                (_, index) => index + 1
              ).map((page) => (
                <button
                  key={page}
                  type="button"
                  onClick={() => setCurrentPage(page)}
                  className={`h-10 min-w-10 rounded-lg px-3 text-sm font-semibold transition ${
                    currentPage === page
                      ? "bg-amber-600 text-white"
                      : "border border-gray-300 bg-white text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  {page}
                </button>
              ))}

              <button
                type="button"
                disabled={
                  currentPage === pagination.totalPages
                }
                onClick={() =>
                  setCurrentPage((prev) => prev + 1)
                }
                className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next
              </button>
            </div>
          )}
        </>
      )}

      {/* EDIT MODAL */}
      {editingId && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onClick={closeEditModal}
        >
          <div
            className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            {/* MODAL HEADER */}
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">
                  Edit Category
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  Update the category name or image.
                </p>
              </div>

              <button
                type="button"
                onClick={closeEditModal}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 text-gray-700 transition hover:bg-gray-200"
              >
                <IoClose size={22} />
              </button>
            </div>

            {/* IMAGE */}
            <div className="mb-6">
              <p className="mb-3 font-semibold text-gray-700">
                Category Image
              </p>

              <div className="flex flex-col items-center gap-5 sm:flex-row">
                {editingImage ? (
                  <Image
                    src={URL.createObjectURL(editingImage)}
                    alt="New category preview"
                    width={120}
                    height={120}
                    className="h-28 w-28 rounded-2xl border object-cover"
                  />
                ) : (
                  <Image
                    src={editingCurrentImage}
                    alt={editingName}
                    width={120}
                    height={120}
                    className="h-28 w-28 rounded-2xl border object-cover"
                  />
                )}

                <div className="w-full flex-1">
                  <input
                    ref={editFileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={(e) =>
                      setEditingImage(
                        e.target.files?.[0] || null
                      )
                    }
                    className="w-full cursor-pointer rounded-xl border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 file:mr-3 file:rounded-lg file:border-0 file:bg-amber-600 file:px-3 file:py-1.5 file:text-white hover:file:bg-amber-700"
                  />
                </div>
              </div>
            </div>

            {/* NAME */}
            <div className="mb-8">
              <label className="mb-2 block font-semibold text-gray-700">
                Category Name
              </label>

              <input
                type="text"
                value={editingName}
                onChange={(e) =>
                  setEditingName(e.target.value)
                }
                placeholder="Enter Category Name"
                className="w-full rounded-xl border-2 border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none transition focus:border-amber-600"
              />
            </div>

            {/* ACTIONS */}
            <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={closeEditModal}
                className="flex items-center justify-center gap-2 rounded-xl bg-gray-600 px-6 py-3 font-semibold text-white transition hover:bg-gray-700"
              >
                <MdCancel />
                Cancel
              </button>

              <button
                type="button"
                onClick={updateCategory}
                disabled={loading}
                className="flex items-center justify-center gap-2 rounded-xl bg-green-600 px-6 py-3 font-semibold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:bg-green-400"
              >
                {loading ? (
                  <>
                    <FaSpinner className="animate-spin" />
                    Saving...
                  </>
                ) : (
                  <>
                    <MdSave />
                    Save Changes
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
