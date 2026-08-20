"use client";

import { Suspense } from "react";
import PaymentSuccessContent from "./PaymentSuccessContent";

function LoadingFallback() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-cyan-50 px-6">
      <div className="text-center">
        <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-gray-200 border-t-yellow-600" />

        <h1 className="mt-4 text-xl font-bold text-gray-900">
          Verifying Your Payment
        </h1>

        <p className="mt-1 text-sm text-gray-500">
          Please wait while we load your payment details...
        </p>
      </div>
    </main>
  );
}

export default function PaymentSuccessPage() {
  return (
    <Suspense fallback={<LoadingFallback />}>
      <PaymentSuccessContent />
    </Suspense>
  );
}