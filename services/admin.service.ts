import { connectDB } from "@/lib/db";
import Category from "@/models/Category";
import Order from "@/models/Order";
import Product from "@/models/Product";
import User from "@/models/User";

export const getDashboardData = async () => {
  await connectDB();

  const [
    totalUsers,
    totalProducts,
    totalCategories,
    totalOrders,
    processingOrders,
    shippedOrders,
    deliveredOrders,
    cancelledOrders,
    revenue,
    recentOrders,
    lowStockProducts,
    latestUsers,
  ] = await Promise.all([
    User.countDocuments(),

    Product.countDocuments(),

    Category.countDocuments(),

    Order.countDocuments(),

    Order.countDocuments({ status: "processing" }),
    Order.countDocuments({ status: "shipped" }),
    Order.countDocuments({ status: "delivered" }),
    Order.countDocuments({ status: "cancelled" }),

    Order.aggregate([
      {
        $group: {
          _id: null,
          totalRevenue: {
            $sum: "$totalAmount",
          },
        },
      },
    ]),

    Order.find()
      .select("user totalAmount status createdAt")
      .populate("user", "name email")
      .sort({
        createdAt: -1,
      })
      .limit(5),

    Product.find({
      stock: {
        $lte: 5,
      },
    })
      .select("name stock")
      .sort({
        stock: 1,
      })
      .limit(3),

    User.find()
      .select("name email createdAt")
      .sort({
        createdAt: -1,
      })
      .limit(5),
  ]);

  return {
    statistics: {
      totalUsers,
      totalProducts,
      totalCategories,
      totalOrders,
      processingOrders,
      shippedOrders,
      deliveredOrders,
      cancelledOrders,

      totalRevenue: revenue.length > 0 ? revenue[0].totalRevenue : 0,
    },

    recentOrders,

    lowStockProducts,

    latestUsers,
  };
};
