"use client";

import { Order } from "./page";

interface Props {
  isOpen: boolean;
  order: Order | null;
  onClose: () => void;
}

export default function ViewOrderModal({ isOpen, order, onClose }: Props) {
  if (!isOpen || !order) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-gray-50 shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between rounded-t-3xl bg-gradient-to-r from-amber-500 to-orange-600 p-6">
          <div>
            <h2 className="text-2xl font-bold text-white">Order Details</h2>

            <p className="mt-1 text-sm text-orange-100">
              #{order._id.slice(-8).toUpperCase()}
            </p>
          </div>

          <button
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20 text-xl text-white transition hover:bg-white/30"
          >
            ✕
          </button>
        </div>

        <div className="space-y-5 p-6">
          {/* Customer */}
          <section className="rounded-2xl bg-white p-5 shadow">
            <h3 className="mb-3 text-lg font-bold text-gray-900">
              Customer Information
            </h3>

            <p className="font-medium text-gray-800">
              {order.user?.name || "Unknown Customer"}
            </p>

            <p className="text-gray-600">
              {order.user?.email || "No email available"}
            </p>
          </section>

          {/* Shipping */}
          <section className="rounded-2xl bg-white p-5 shadow">
            <h3 className="mb-3 text-lg font-bold text-gray-900">
              Shipping Address
            </h3>

            <p className="text-gray-700">{order.shippingAddress.address}</p>

            <p className="text-gray-700">
              {order.shippingAddress.city}, {order.shippingAddress.postalCode}
            </p>

            <p className="mt-2 text-gray-700">
              📞 {order.shippingAddress.phone}
            </p>
          </section>

          {/* Items */}
          <section className="rounded-2xl bg-white p-5 shadow">
            <h3 className="mb-4 text-lg font-bold text-gray-900">
              Order Items
            </h3>

            <div className="space-y-3">
              {order.items.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between rounded-xl bg-amber-50 p-4"
                >
                  <div>
                    <p className="font-semibold text-gray-900">{item.name}</p>

                    <p className="text-sm text-gray-600">
                      Quantity: {item.quantity}
                    </p>
                  </div>

                  <p className="font-bold text-gray-900">
                    ${(item.price * item.quantity).toFixed(2)}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Order Summary */}
          <section className="rounded-2xl bg-white p-5 shadow">
            <h3 className="mb-4 text-lg font-bold text-gray-900">
              Order Summary
            </h3>

            <div className="flex flex-wrap gap-3">
              <span className="rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-700">
                Payment: {order.paymentStatus}
              </span>

              <span
                className={`rounded-full px-4 py-2 text-sm font-semibold ${
                  order.status === "delivered"
                    ? "bg-green-100 text-green-700"
                    : order.status === "cancelled"
                      ? "bg-red-100 text-red-700"
                      : "bg-blue-100 text-blue-700"
                }`}
              >
                Status: {order.status}
              </span>
            </div>

            <div className="mt-5 rounded-xl bg-gray-900 p-4 text-center">
              <p className="text-sm text-gray-300">Total Amount</p>

              <p className="text-3xl font-bold text-white">
                ${order.totalAmount.toFixed(2)}
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
