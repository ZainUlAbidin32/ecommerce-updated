"use client";

import { useEffect, useState } from "react";
import axiosInstance from "@/lib/axios";
import { toast } from "sonner";
import Spinner from "@/components/Spinner";
import { AnalyticsData } from "@/types/analytics";
import AnalyticsOverview from "./AnalyticsOverview";
import RevenueChart from "./RevenueChart";
import OrdersChart from "./OrderChart";
import OrderStatusChart from "./OrderStatusChart";
import TopProductsChart from "./TopProductsChart";

export default function AnalyticsPage() {
  const [analytics, setAnalytics] = useState<AnalyticsData | null>(null);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getAnalytics = async () => {
      try {
        setLoading(true);

        const response = await axiosInstance.get("/admin/analytics");

        setAnalytics(response.data.analytics);
      } catch (err: any) {
        toast.error(err.response?.data?.message || "Failed to load analytics");
      } finally {
        setLoading(false);
      }
    };

    getAnalytics();
  }, []);

  if (loading) {
    return <Spinner text="Loading Analytics..." />;
  }

  if (!analytics) return null;

  const revenueData = Object.entries(analytics.revenueByDay).map(
    ([date, revenue]) => ({
      date,
      revenue,
    }),
  );

  const ordersData = Object.entries(analytics.ordersByDay).map(
    ([date, orders]) => ({
      date,
      orders,
    }),
  );

  const statusData = Object.entries(analytics.orderStatus).map(
    ([name, value]) => ({
      name: name.charAt(0).toUpperCase() + name.slice(1),
      value,
    }),
  );

  return (
    <div className="space-y-8 rounded-3xl bg-white p-8 shadow-2xl">
      <div className="text-center md:text-left">
        <h1 className="text-2xl font-bold text-gray-900">Analytics</h1>

        <p className="mt-0 text-lg text-gray-600">
          Track your store performance with detailed insights.
        </p>
      </div>

      <AnalyticsOverview overview={analytics.overview} />

      <div className="grid gap-8 xl:grid-cols-2">
        <RevenueChart data={revenueData} />

        <OrdersChart data={ordersData} />
      </div>

      <div className="grid gap-8 xl:grid-cols-2">
        <OrderStatusChart data={statusData} />

        <TopProductsChart products={analytics.topSellingProducts} />
      </div>
    </div>
  );
}
