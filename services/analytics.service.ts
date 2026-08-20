import { connectDB } from "@/lib/db";
import Order from "@/models/Order";

export const getAnalyticsData = async () => {
  await connectDB();

  const orders = await Order.find();

  const revenueByDay: Record<string, number> = {};

  const ordersByDay: Record<string, number> = {};

  const orderStatus = {
    processing: 0,
    shipped: 0,
    delivered: 0,
    cancelled: 0,
  };

  const topProducts: Record<string, number> = {};

  let totalRevenue = 0;

  let totalProductsSold = 0;

  const uniqueCustomers = new Set<string>();

  for (const order of orders) {
    const date = new Date(order.createdAt).toLocaleDateString();

    revenueByDay[date] =
      (revenueByDay[date] || 0) + order.totalAmount;

    ordersByDay[date] =
      (ordersByDay[date] || 0) + 1;

    orderStatus[
      order.status as keyof typeof orderStatus
    ]++;

    totalRevenue += order.totalAmount;

    uniqueCustomers.add(order.user.toString());

    for (const item of order.items) {
      totalProductsSold += item.quantity;

      topProducts[item.name] =
        (topProducts[item.name] || 0) +
        item.quantity;
    }
  }

  const averageOrderValue =
    orders.length > 0
      ? totalRevenue / orders.length
      : 0;

  const topSellingProducts = Object.entries(
    topProducts,
  )
    .map(([name, sold]) => ({
      name,
      sold,
    }))
    .sort((a, b) => b.sold - a.sold)
    .slice(0, 5);

  return {
    overview: {
      totalRevenue,
      averageOrderValue,
      totalProductsSold,
      uniqueCustomers:
        uniqueCustomers.size,
    },

    revenueByDay,

    ordersByDay,

    orderStatus,

    topSellingProducts,
  };
};