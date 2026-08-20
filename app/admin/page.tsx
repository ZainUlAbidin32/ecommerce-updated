"use client";

import Link from "next/link";
import {
  FiUsers,
  FiBox,
  FiTag,
  FiShoppingBag,
  FiDollarSign,
  FiClock,
  FiArrowRight,
} from "react-icons/fi";
import DashboardStats from "./DashboardStats";
import { toast } from "sonner";
import axiosInstance from "@/lib/axios";
import { useEffect, useState } from "react";
import OrderStatusOverview from "./OrderStatusOverview";
import QuickActions from "./QuickActions";
import RecentOrders from "./RecentOrders";
import LowStockProducts from "./LowStockProducts";
import LatestUsers from "./LatestUsers";
import AdminDashboardSkeleton from "./AdminDashboardSkeleton";

export default function AdminDashboardPage() {
  const [dashboard, setDashboard] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const stats = dashboard
    ? [
        {
          title: "Users",
          value: dashboard.statistics.totalUsers,
          icon: FiUsers,
          color: "bg-blue-100 text-blue-600",
        },
        {
          title: "Products",
          value: dashboard.statistics.totalProducts,
          icon: FiBox,
          color: "bg-amber-100 text-amber-600",
        },
        {
          title: "Categories",
          value: dashboard.statistics.totalCategories,
          icon: FiTag,
          color: "bg-green-100 text-green-600",
        },
        {
          title: "Orders",
          value: dashboard.statistics.totalOrders,
          icon: FiShoppingBag,
          color: "bg-purple-100 text-purple-600",
        },
        {
          title: "Revenue",
          value: `$${dashboard.statistics.totalRevenue.toFixed(2)}`,
          icon: FiDollarSign,
          color: "bg-emerald-100 text-emerald-600",
        },
      ]
    : [];

  const getDashboard = async () => {
    try {
      setLoading(true);

      const response = await axiosInstance.get("/admin/dashboard");

      setDashboard(response.data);
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Failed to load dashboard");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getDashboard();
  }, []);

  return loading ? (
    <AdminDashboardSkeleton />
  ) : (
    <div className="">
      <div className="mb-2 text-center md:text-left">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>

        <p className="text-base text-gray-600">
          Welcome back! Here's an overview of your store.
        </p>
      </div>

      {dashboard && <DashboardStats stats={stats} />}

      <div className="mt-4 grid gap-4 lg:grid-cols-2 items-stretch">
        <div className="min-w-0 h-full">
          <OrderStatusOverview statistics={dashboard.statistics} />
        </div>

        <div className="min-w-0 h-full">
          <LowStockProducts products={dashboard.lowStockProducts} />
        </div>
      </div>

      <QuickActions />
    </div>
  );
}