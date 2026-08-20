import { connectDB } from "@/lib/db";
import Cart from "@/models/Cart";
import Order from "@/models/Order";
import Product from "@/models/Product";
import User from "@/models/User";
import mongoose from "mongoose";
import { sendNotification } from "./firebase-notification.service";
import { notifyAdmins } from "./admin-notification.service";

interface ShippingAddress {
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;
}

export const createOrder = async (
  userId: string,
  shippingAddress: ShippingAddress,
) => {
  await connectDB();

  const cart = await Cart.findOne({ user: userId });

  if (!cart || cart.items.length === 0) {
    throw new Error("Your cart is empty");
  }

  const orderItems = [];
  let totalAmount = 0;

  for (const item of cart.items) {
    const product = await Product.findById(item.product);

    if (!product) {
      throw new Error("Product not found");
    }

    if (product.stock < item.quantity) {
      throw new Error(`Not enough stock available for ${product.name}`);
    }

    orderItems.push({
      product: product._id,
      name: product.name,
      image: product.images[0],
      price: product.price,
      quantity: item.quantity,
    });

    totalAmount += product.price * item.quantity;

    product.stock -= item.quantity;
    await product.save();
  }

  const order = await Order.create({
    user: userId,
    items: orderItems,
    shippingAddress,
    totalAmount,
  });

  cart.items = [];
  await cart.save();

  return order;
};

export const getUserOrders = async (userId: string) => {
  await connectDB();

  const orders = await Order.find({ user: userId })
    .populate("items.product")
    .sort({ createdAt: -1 });

  return orders;
};

export const cancelOrder = async (userId: string, orderId: string) => {
  await connectDB();

  const order = await Order.findOne({
    _id: orderId,
    user: userId,
  });

  if (!order) {
    throw new Error("Order not found");
  }

  if (
    order.status === "shipped" ||
    order.status === "delivered" ||
    order.status === "cancelled"
  ) {
    throw new Error("This order cannot be cancelled");
  }

  order.status = "cancelled";
  await order.save();

  try {
    await sendNotification({
      userId,
      title: "Order Cancelled",
      body: "Your order has been cancelled successfully.",
    });
  } catch (error) {
    console.error("Failed to send user notification:", error);
  }

  try {
    await notifyAdmins({
      title: "Order Cancelled",
      body: `${order.shippingAddress.name} cancelled an order.`,
    });
  } catch (error) {
    console.error("Failed to send admin notification:", error);
  }

  return order;
};

// Service Section for Admin Orders Page

export const getOrders = async (
  search: string,
  page: number,
  limit: number,
) => {
  await connectDB();

  const filter: any = {};

  if (search.trim()) {
    const users = await User.find({
      $or: [
        {
          name: {
            $regex: search,
            $options: "i",
          },
        },
        {
          email: {
            $regex: search,
            $options: "i",
          },
        },
      ],
    }).select("_id");

    filter.$or = [
      {
        user: {
          $in: users.map((user) => user._id),
        },
      },
      {
        status: {
          $regex: search,
          $options: "i",
        },
      },
    ];

    // Search by Order ID
    if (mongoose.Types.ObjectId.isValid(search)) {
      filter.$or.push({
        _id: search,
      });
    }
  }

  const skip = (page - 1) * limit;

  const [orders, totalOrders] = await Promise.all([
    Order.find(filter)
      .populate("user", "name email")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),

    Order.countDocuments(filter),
  ]);

  return {
    orders,
    currentPage: page,
    totalPages: Math.ceil(totalOrders / limit),
    totalOrders,
  };
};

export const updateOrderStatus = async (
  orderId: string,
  status: "processing" | "shipped" | "delivered" | "cancelled",
) => {
  await connectDB();
  const order = await Order.findById(orderId);

  if (!order) {
    throw new Error("Order not found");
  }

  order.status = status;
  await order.save();

  await sendNotification({
    userId: order.user.toString(),
    title: "Order Updated",
    body: `Your order status has been updated to ${status}.`,
  });

  return order;
};
