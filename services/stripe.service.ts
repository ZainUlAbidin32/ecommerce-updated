import { connectDB } from "@/lib/db";
import Cart from "@/models/Cart";
import Product from "@/models/Product";
import stripe from "@/lib/stripe";

interface ShippingAddress {
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;
}

export const createCheckoutSession = async (
  userId: string,
  shippingAddress: ShippingAddress,
) => {
  await connectDB();

  const cart = await Cart.findOne({ user: userId });

  if (!cart || cart.items.length === 0) {
    throw new Error("Your cart is empty");
  }

  const lineItems = [];

  for (const item of cart.items) {
    const product = await Product.findById(item.product);

    if (!product) {
      throw new Error("Product not found");
    }

    if (product.stock < item.quantity) {
      throw new Error(
        `Not enough stock available for ${product.name}`,
      );
    }

    lineItems.push({
      price_data: {
        currency: "usd",

        product_data: {
          name: product.name,
          images: [product.images[0]],
        },

        unit_amount: Math.round(product.price * 100),
      },

      quantity: item.quantity,
    });
  }

  const session = await stripe.checkout.sessions.create({
    payment_method_types: ["card"],

    line_items: lineItems,

    mode: "payment",

    success_url: `${process.env.NEXT_PUBLIC_BASE_URL}/payment-success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${process.env.NEXT_PUBLIC_BASE_URL}/payment-cancelled`,

    metadata: {
      userId,
      shippingAddress: JSON.stringify(shippingAddress),
    },
  });

  return session;
};