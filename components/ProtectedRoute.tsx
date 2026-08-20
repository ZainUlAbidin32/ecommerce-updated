"use client";

import { ReactNode, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";

export default function ProtectedRoute({
  children,
}: {
  children: ReactNode;
}) {
  const { isLoggedIn, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (loading) return;

    if (!isLoggedIn) {
      router.replace("/login");
    }
  }, [loading, isLoggedIn, router]);

  if (loading) {
    return (
      <main className="min-h-[70vh] bg-cyan-50 px-6 py-16">
        <div className="mx-auto max-w-7xl animate-pulse">
          {/* Page Header */}
          <div className="h-10 w-64 rounded bg-gray-200" />
          <div className="mt-4 h-5 w-96 max-w-full rounded bg-gray-200" />

          {/* Content */}
          <div className="mt-10 grid gap-8 lg:grid-cols-3">
            <div className="h-96 rounded-2xl bg-gray-200 lg:col-span-2" />
            <div className="h-96 rounded-2xl bg-gray-200" />
          </div>
        </div>
      </main>
    );
  }

  if (!isLoggedIn) {
    return null;
  }

  return <>{children}</>;
}