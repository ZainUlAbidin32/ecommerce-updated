"use client";

import Link from "next/link";
import {  FiCreditCard, FiShoppingBag } from "react-icons/fi";

export default function PaymentCancelledPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-cyan-50 px-6 py-4">
      <div className="w-full max-w-2xl text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-yellow-100">
          <FiCreditCard
            size={30}
            className="text-yellow-600"
          />
        </div>

        <p className="mt-4 text-xs font-bold uppercase tracking-[0.2em] text-yellow-600">
          Payment Cancelled
        </p>

        <h1 className="mt-2 text-3xl font-bold text-gray-900">
          Your Payment Was Cancelled
        </h1>

        <p className="mx-auto mt-2 max-w-lg text-sm text-gray-500">
          Your payment was not completed and no order has
          been placed. You can return to checkout and try
          again whenever you're ready.
        </p>

        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/checkout"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-black px-7 py-2.5 text-sm font-semibold text-white transition hover:bg-yellow-600"
          >
            <FiCreditCard />
            Return to Checkout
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