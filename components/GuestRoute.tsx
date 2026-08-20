"use client";

import { ReactNode, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";

export default function GuestRoute({ children }: { children: ReactNode }) {
  const { user, isLoggedIn, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (loading) return;

    if (isLoggedIn) {
      if (user?.role === "admin") {
        router.replace("/admin");
      } else {
        router.replace("/");
      }
    }
  }, [loading, isLoggedIn,user, router]);

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-cyan-50 px-6">
        <div className="w-full max-w-md animate-pulse">
          {/* Logo / Heading */}
          <div className="mx-auto h-10 w-40 rounded bg-gray-200" />

          <div className="mx-auto mt-4 h-5 w-64 rounded bg-gray-200" />

          {/* Form Card */}
          <div className="mt-8 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
            {/* Input */}
            <div className="h-4 w-24 rounded bg-gray-200" />
            <div className="mt-2 h-12 w-full rounded-xl bg-gray-200" />

            {/* Input */}
            <div className="mt-5 h-4 w-28 rounded bg-gray-200" />
            <div className="mt-2 h-12 w-full rounded-xl bg-gray-200" />

            {/* Button */}
            <div className="mt-6 h-12 w-full rounded-xl bg-gray-200" />

            {/* Bottom Text */}
            <div className="mx-auto mt-6 h-4 w-48 rounded bg-gray-200" />
          </div>
        </div>
      </main>
    );
  }

  if (isLoggedIn) {
    return null;
  }

  return <>{children}</>;
}
