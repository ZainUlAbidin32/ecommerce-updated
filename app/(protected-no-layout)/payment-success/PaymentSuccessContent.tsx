"use client";

import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { FiCheck, FiShoppingBag } from "react-icons/fi";
import axiosInstance from "@/lib/axios";

interface Order {
  _id: string;
  totalAmount: number;
  stripeSessionId: string;
}

export default function PaymentSuccessContent() {
  const searchParams = useSearchParams();

  const sessionId = searchParams.get("session_id");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [order, setOrder] = useState<Order | null>(null);
  const verificationStarted = useRef(false);

useEffect(() => {
  if (verificationStarted.current) {
    return;
  }

  verificationStarted.current = true;

  const verifyPayment = async () => {
    if (!sessionId) {
      setError("Payment session not found");
      setLoading(false);
      return;
    }

    try {
      const response = await axiosInstance.post(
        "/payment/verify",
        {
          sessionId,
        },
      );

      setOrder(response.data.order);
      setLoading(false);
    } catch (err: any) {
      setError(
        err.response?.data?.message ||
          "Payment verification failed",
      );

      setLoading(false);
    }
  };

  verifyPayment();
}, [sessionId]);

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-cyan-50 px-6">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-gray-200 border-t-yellow-600" />

          <h1 className="mt-4 text-xl font-bold text-gray-900">
            Verifying Your Payment
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Please wait while we confirm your payment...
          </p>
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-cyan-50 px-6">
        <div className="max-w-md text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-red-100">
            <span className="text-2xl text-red-600">
              !
            </span>
          </div>

          <h1 className="mt-4 text-2xl font-bold text-gray-900">
            Payment Verification Failed
          </h1>

          <p className="mt-2 text-gray-500">
            {error}
          </p>

          <Link
            href="/checkout"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-black px-7 py-3 font-semibold text-white transition hover:bg-yellow-600"
          >
            <FiShoppingBag />
            Return to Checkout
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-cyan-50 px-6 py-4">
      <div className="w-full max-w-2xl text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
          <FiCheck
            size={30}
            className="text-green-600"
          />
        </div>

        <p className="mt-4 text-xs font-bold uppercase tracking-[0.2em] text-yellow-600">
          Payment Successful
        </p>

        <h1 className="mt-2 text-3xl font-bold text-gray-900">
          Thank You For Your Order!
        </h1>

        <p className="mx-auto mt-2 max-w-lg text-sm text-gray-500">
          Your payment has been successfully verified and
          your order has been placed.
        </p>

        {order && (
          <div className="mx-auto mt-5 overflow-hidden rounded-2xl border border-gray-200 bg-white text-left shadow-sm">
            <div className="border-b border-gray-200 px-5 py-3">
              <h2 className="font-bold text-gray-900">
                Payment Details
              </h2>
            </div>

            <div className="grid grid-cols-2 gap-x-8 gap-y-4 p-5">
              <div>
                <p className="text-xs text-gray-500">
                  Order Number
                </p>

                <p className="mt-1 break-all text-sm font-semibold text-gray-900">
                  #{order._id}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500">
                  Amount
                </p>

                <p className="mt-1 text-sm font-semibold text-gray-900">
                  ${order.totalAmount.toFixed(2)}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500">
                  Payment Method
                </p>

                <p className="mt-1 text-sm font-semibold text-gray-900">
                  Credit / Debit Card
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500">
                  Transaction ID
                </p>

                <p className="mt-1 break-all text-sm font-semibold text-gray-900">
                  {order.stripeSessionId}
                </p>
              </div>
            </div>
          </div>
        )}

        <div className="mt-5 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/orders"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-black px-7 py-2.5 text-sm font-semibold text-white transition hover:bg-yellow-600"
          >
            View My Orders
          </Link>

          <Link
            href="/products"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-300 bg-white px-7 py-2.5 text-sm font-semibold text-gray-900 transition hover:border-yellow-600 hover:text-yellow-600"
          >
            <FiShoppingBag />
            Continue Shopping
          </Link>
        </div>
      </div>
    </main>
  );
}