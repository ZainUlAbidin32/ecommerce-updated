import { connectDB } from "@/lib/db";
import Cart from "@/models/Cart";
import Order from "@/models/Order";
import Product from "@/models/Product";
import stripe from "@/lib/stripe";
import { sendNotification } from "./firebase-notification.service";
import { notifyAdmins } from "./admin-notification.service";

export const verifyPayment = async (userId: string, sessionId: string) => {
  await connectDB();

  const session = await stripe.checkout.sessions.retrieve(sessionId);

  if (session.metadata?.userId !== userId) {
    throw new Error("Unauthorized payment session");
  }

  if (session.payment_status !== "paid") {
    throw new Error("Payment was not successful");
  }
  const existingOrder = await Order.findOne({
    stripeSessionId: session.id,
  });

  if (existingOrder) {
    return existingOrder;
  }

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
  }

  const shippingAddress = JSON.parse(session.metadata?.shippingAddress || "{}");
  for (const item of cart.items) {
    const product = await Product.findById(item.product);

    if (product) {
      product.stock -= item.quantity;
      await product.save();
    }
  }

  const order = await Order.create({
    user: userId,
    items: orderItems,
    shippingAddress,
    totalAmount,
    paymentStatus: "paid",
    stripeSessionId: session.id,
    status: "processing",
  });

  cart.items = [];
  await cart.save();

  try {
    await sendNotification({
      userId,
      title: "Order Placed",
      body: "Your order has been placed successfully.",
    });
  } catch (error) {
    console.error("Failed to send order notification:", error);
  }

  try {
    await notifyAdmins({
      title: "New Order",
      body: `${shippingAddress.name} placed an order for $${totalAmount}.`,
    });
  } catch (error) {
    console.error("Failed to send admin notification:", error);
  }

  return order;
};
