"use client";

import axiosInstance from "@/lib/axios";
import Image from "next/image";
import { useParams } from "next/navigation";
import React, { useEffect, useRef, useState } from "react";
import { FaSpinner } from "react-icons/fa";
import { toast } from "sonner";

interface Category {
  _id: string;
  name: string;
}

export default function EditPoductPage() {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [brand, setBrand] = useState("");
  const [category, setCategory] = useState("");
  const [featured, setFeatured] = useState(false);
  const [images, setImages] = useState<File[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const params = useParams();
  const id = params.id as string;
  const [existingImages, setExistingImages] = useState<string[]>([]);

  const getCategories = async () => {
    try {
      setLoading(true);
      const response = await axiosInstance.get("/categories");
      setCategories(response.data.categories);
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Failed to fetch categories");
    } finally {
      setLoading(false);
    }
  };

  const getProduct = async () => {
    try {
      setLoading(true);
      const response = await axiosInstance.get(`/products/${id}`);
      const product = response.data.product;
      setName(product.name);
      setDescription(product.description);
      setPrice(product.price.toString());
      setStock(product.stock.toString());
      setBrand(product.brand);
      setCategory(product.category._id);
      setFeatured(product.featured);
      setExistingImages(product.images);
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Failed to load product");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getCategories();
    getProduct();
  }, []);

  const updateProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (
        !name.trim() ||
        !description.trim() ||
        !price ||
        !stock ||
        !brand.trim() ||
        !category ||
        (images.length === 0 && existingImages.length === 0)
      ) {
        toast.error("Please fill all the fields");
        return;
      }
      setLoading(true);
      const formData = new FormData();
      formData.append("name", name);
      formData.append("description", description);
      formData.append("price", price);
      formData.append("stock", stock);
      formData.append("brand", brand);
      formData.append("category", category);
      formData.append("featured", featured.toString());
      images.forEach((image) => {
        formData.append("images", image);
      });
      await axiosInstance.put(`/products/${id}`, formData);
      await getProduct();
      toast.success("Product Updated Successfully");
      setImages([]);

      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-linear-to-br from-amber-50 via-orange-50 to-yellow-100 px-4 py-10">
      <div className="mx-auto max-w-6xl rounded-3xl bg-white p-8 shadow-2xl">
        <div className="mb-10 text-center">
          <h1 className="text-4xl font-bold text-gray-900">Edit Product</h1>

          <p className="mt-2 text-lg text-gray-600">
            Update your product details.
          </p>
        </div>

        <form
          onSubmit={updateProduct}
          className="grid grid-cols-1 gap-8 md:grid-cols-2"
        >
          <div className="relative">
            <label className="absolute -top-3 left-6 bg-white px-2 font-semibold text-gray-500">
              Product Name
            </label>

            <input
              type="text"
              placeholder="Enter Product Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-full border-2 border-gray-300 px-5 py-3 text-gray-900 placeholder:text-gray-500 outline-none transition focus:border-amber-600"
            />
          </div>

          <div className="relative">
            <label className="absolute -top-3 left-6 bg-white px-2 font-semibold text-gray-500">
              Brand
            </label>

            <input
              type="text"
              placeholder="Enter Brand"
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
              className="w-full rounded-full border-2 border-gray-300 px-5 py-3 text-gray-900 placeholder:text-gray-500 outline-none transition focus:border-amber-600"
            />
          </div>

          <div className="relative">
            <label className="absolute -top-3 left-6 bg-white px-2 font-semibold text-gray-500">
              Price
            </label>

            <input
              type="number"
              placeholder="Enter Price"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="w-full rounded-full border-2 border-gray-300 px-5 py-3 text-gray-900 placeholder:text-gray-500 outline-none transition focus:border-amber-600"
            />
          </div>

          <div className="relative">
            <label className="absolute -top-3 left-6 bg-white px-2 font-semibold text-gray-500">
              Stock
            </label>

            <input
              type="number"
              placeholder="Enter Stock Quantity"
              value={stock}
              onChange={(e) => setStock(e.target.value)}
              className="w-full rounded-full border-2 border-gray-300 px-5 py-3 text-gray-900 placeholder:text-gray-500 outline-none transition focus:border-amber-600"
            />
          </div>

          <div className="relative">
            <label className="absolute -top-3 left-6 bg-white px-2 font-semibold text-gray-500">
              Category
            </label>

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full rounded-full border-2 border-gray-300 bg-white px-5 py-3 text-gray-900 outline-none transition focus:border-amber-600"
            >
              <option value="">Select Category</option>

              {categories.map((category) => (
                <option key={category._id} value={category._id}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>

          <div className="mt-3 flex items-center">
            <label className="flex cursor-pointer items-center gap-3">
              <input
                type="checkbox"
                checked={featured}
                onChange={(e) => setFeatured(e.target.checked)}
                className="h-5 w-5 accent-amber-600"
              />

              <span className="font-medium text-gray-900">
                Featured Product
              </span>
            </label>
          </div>

          <div className="relative md:col-span-2">
            <label className="absolute -top-3 left-6 bg-white px-2 font-semibold text-gray-500">
              Description
            </label>

            <textarea
              placeholder="Enter Product Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={5}
              className="w-full resize-none rounded-3xl border-2 border-gray-300 px-5 py-4 text-gray-900 placeholder:text-gray-500 outline-none transition focus:border-amber-600"
            />
          </div>

          <div className="relative md:col-span-2">
            <label className="absolute -top-3 left-6 bg-white px-2 font-semibold text-gray-500">
              Product Images
            </label>

            <input
              ref={fileInputRef}
              type="file"
              multiple
              onChange={(e) => setImages(Array.from(e.target.files || []))}
              className="w-full cursor-pointer rounded-3xl border-2 border-dashed border-gray-300 px-5 py-5 text-gray-900 file:mr-4 file:rounded-lg file:border-0 file:bg-amber-600 file:px-4 file:py-2 file:text-white hover:file:bg-amber-700"
            />

            {existingImages.length > 0 && (
              <div className="mt-4">
                <p className="mb-3 font-semibold text-gray-900">
                  Current Images
                </p>

                <div className="flex flex-wrap gap-3">
                  {existingImages.map((image, index) => (
                    <Image
                      key={index}
                      src={image}
                      width={100}
                      height={100}
                      alt={`Product ${index + 1}`}
                      className="rounded-xl border object-cover"
                    />
                  ))}
                </div>
              </div>
            )}

            {images.length > 0 && (
              <p className="mt-3 text-sm text-gray-600">
                {images.length} image(s) selected
              </p>
            )}
          </div>

          <div className="flex justify-center md:col-span-2">
            <button
              type="submit"
              disabled={loading}
              className="flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-amber-600 px-12 py-3 text-lg font-bold text-white transition hover:bg-amber-700 disabled:cursor-not-allowed disabled:bg-amber-400"
            >
              {loading ? (
                <>
                  <FaSpinner className="animate-spin" />
                  Updating Product...
                </>
              ) : (
                "Update Product"
              )}
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
