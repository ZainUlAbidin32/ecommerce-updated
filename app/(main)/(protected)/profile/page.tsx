"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { FiCamera, FiLock, FiUser } from "react-icons/fi";
import { toast } from "sonner";
import axiosInstance from "@/lib/axios";
import { useAuth } from "@/context/AuthContext";

interface UserProfile {
  _id: string;
  name: string;
  email: string;
  image?: string;
}

export default function ProfilePage() {
  const router = useRouter();
  const { updateUser } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [image, setImage] = useState("");
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const response = await axiosInstance.get("/profile");
      const user: UserProfile = response.data.user;
      setName(user.name);
      setEmail(user.email);
      setImage(user.image || "");
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Failed to load profile");
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!name.trim()) {
      toast.error("Name is required");
      return;
    }

    try {
      setSaving(true);
      const formData = new FormData();
      formData.append("name", name);
      if (selectedImage) {
        formData.append("image", selectedImage);
      }
      const response = await axiosInstance.put("/profile", formData);
      updateUser(response.data.user);
      setImage(response.data.user.image || "");
      setSelectedImage(null);
      toast.success(response.data.message);
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Failed to update profile");
    } finally {
      setSaving(false);
    }
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setSelectedImage(file);
    setImage(URL.createObjectURL(file));
  };

  if (loading) {
    return (
      <main className="min-h-[70vh] bg-cyan-50 px-6 py-16">
        <div className="mx-auto max-w-7xl animate-pulse">
          <div className="h-10 w-56 rounded bg-gray-200" />

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            <div className="h-125 rounded-2xl bg-gray-200 lg:col-span-2" />

            <div className="h-70 rounded-2xl bg-gray-200" />
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-[70vh] bg-cyan-50 px-6 py-12 sm:py-16">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="text-center md:text-left">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-yellow-600">
            Account Settings
          </p>

          <h1 className="mt-2 text-4xl font-bold text-gray-900">My Profile</h1>

          <p className="mt-3 text-gray-500">
            Manage your personal information and account security.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {/* Personal Information */}
          <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm lg:col-span-2">
            <h2 className="text-2xl font-bold text-gray-900">
              Personal Information
            </h2>

            {/* Avatar */}
            <div className="mt-8 flex flex-col items-center">
              <div className="relative flex h-32 w-32 items-center justify-center overflow-hidden rounded-full border-4 border-yellow-500 bg-gray-100">
                {image ? (
                  <Image src={image} alt={name} fill className="object-cover" />
                ) : (
                  <FiUser size={55} className="text-gray-400" />
                )}
              </div>

              <button
                onClick={() => fileInputRef.current?.click()}
                className="mt-5 flex cursor-pointer items-center gap-2 rounded-xl border border-gray-300 bg-white px-5 py-2 text-sm font-semibold transition hover:border-yellow-500 hover:text-yellow-600"
              >
                <FiCamera />
                Change Photo
              </button>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleImageChange}
              />
            </div>

            {/* Name */}
            <div className="mt-10">
              <label className="mb-2 block font-semibold text-gray-700">
                Full Name
              </label>

              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-yellow-500"
              />
            </div>

            {/* Email */}
            <div className="mt-6">
              <label className="mb-2 block font-semibold text-gray-700">
                Email Address
              </label>

              <input
                type="email"
                value={email}
                disabled
                className="w-full cursor-not-allowed rounded-xl border border-gray-200 bg-gray-100 px-4 py-3 text-gray-500"
              />
            </div>

            <button
              onClick={handleSave}
              disabled={saving}
              className="mt-8 w-full cursor-pointer rounded-xl bg-black px-6 py-3 font-semibold text-white transition hover:bg-yellow-600 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {saving ? "Saving..." : "Save Changes"}
            </button>
          </div>

          {/* Security */}
          <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
            <div className="flex items-center gap-3">
              <FiLock size={22} className="text-yellow-600" />

              <h2 className="text-2xl font-bold text-gray-900">Security</h2>
            </div>

            <div className="mt-8">
              <p className="font-semibold text-gray-700">Password</p>

              <p className="mt-2 text-2xl tracking-[0.3em] text-gray-500">
                ••••••••
              </p>

              <p className="mt-4 text-sm leading-6 text-gray-500">
                Change your account password using the secure password reset
                process.
              </p>

              <button
                onClick={() => router.push("/forgot-password")}
                className="mt-8 w-full cursor-pointer rounded-xl bg-yellow-500 px-6 py-3 font-semibold text-white transition hover:bg-yellow-600"
              >
                Reset Password
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
