"use client";

import { useAuth } from "@/context/AuthContext";
import axiosInstance from "@/lib/axios";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { toast } from "sonner";

export default function AdminLoginPage() {
  const { login } = useAuth();
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const response = await axiosInstance.post("auth/admin/login", formData);

      const { user, token, message } = response.data;

      login(user, token);

      toast.success(message);

      router.push("/admin");
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <main className="flex h-screen items-center justify-center bg-linear-to-br from-amber-50 via-orange-50 to-yellow-100 px-4 py-6">
      <div className="w-full max-w-xl rounded-2xl bg-white px-6 py-8 shadow-2xl">
        <div className="mb-8 flex flex-col items-center text-center">
          <h2 className="text-3xl font-bold text-gray-900">Admin Login</h2>

          <p className="text-base text-gray-600">
            Sign in to access the BuySphere Admin Panel.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex w-full flex-col gap-8">
          <div className="relative">
            <label
              htmlFor="email"
              className="absolute -top-3 left-6 bg-white px-2 text-base font-bold text-gray-400"
            >
              Email
            </label>

            <input
              id="email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter Your Email"
              className="w-full rounded-4xl border-2 border-gray-400 py-3 pl-4 pr-12 text-gray-900 outline-none placeholder:text-gray-500 focus:border-green-600"
            />

            <MdEmail className="absolute top-1/2 right-4 -translate-y-1/2 text-2xl text-gray-400" />
          </div>

          <div className="relative">
            <label
              htmlFor="password"
              className="absolute -top-3 left-6 bg-white px-2 text-base font-bold text-gray-400"
            >
              Password
            </label>

            <input
              id="password"
              type={showPassword ? "text" : "password"}
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter Your Password"
              className="w-full rounded-4xl border-2 border-gray-400 py-3 pl-4 pr-12 text-gray-900 outline-none placeholder:text-gray-500 focus:border-green-600"
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute top-1/2 right-4 -translate-y-1/2 text-lg text-gray-400"
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </button>
          </div>

          <Link
            href="/forgot-password"
            className="cursor-pointer text-right font-semibold text-amber-600 hover:text-amber-700"
          >
            Forgot Password?
          </Link>

          <button
            type="submit"
            className="cursor-pointer rounded-xl bg-amber-600 py-3 text-lg font-bold text-white"
          >
            Admin Login
          </button>
        </form>
      </div>
    </main>
  );
}
