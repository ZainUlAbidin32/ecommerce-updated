"use client";

import { useState } from "react";
import { FiMenu, FiMessageCircle } from "react-icons/fi";
import AdminProtectedRoute from "@/components/AdminProtectedRoute";
import AdminSidebar from "@/components/AdminSidebar";
import NotificationBell from "@/components/NotificationBell";
import Link from "next/link";
import AdminChatBell from "@/components/AdminChatBell";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <AdminProtectedRoute>
      <div className="flex h-screen">
        <AdminSidebar open={sidebarOpen} setOpen={setSidebarOpen} />

        <main className="flex-1 overflow-y-auto bg-linear-to-br from-amber-50 via-orange-50 to-yellow-100">
          {/* Mobile Header */}
          <div className="sticky top-0 z-30 flex items-center justify-between border-b border-orange-200 bg-white/80 px-4 py-4 backdrop-blur md:hidden">
            <div className="flex items-center">
              <button
                onClick={() => setSidebarOpen(true)}
                className="rounded-lg p-2 text-gray-900 transition hover:bg-orange-100"
              >
                <FiMenu size={26} />
              </button>

              <h2 className="ml-4 text-xl font-bold text-gray-900">
                Admin Dashboard
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <AdminChatBell className="text-slate-800 hover:bg-orange-100" />
              <NotificationBell className="text-slate-800" />
            </div>
          </div>

          <div className="px-8 py-2">
            <div className="mb-2 hidden max-w-7xl justify-end md:flex">
              <div className="flex items-center gap-3 rounded-xl border border-orange-200 bg-black p-3 shadow-md">
                <AdminChatBell className="text-white hover:bg-gray-800" />
                <NotificationBell className="text-white"/>
              </div>
            </div>

            <div className="max-w-7xl">{children}</div>
          </div>
        </main>
      </div>
    </AdminProtectedRoute>
  );
}
