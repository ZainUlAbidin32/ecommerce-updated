"use client";

import { useState } from "react";
import axiosInstance from "@/lib/axios";
import { toast } from "sonner";
import { Order } from "./page";

interface Props {
  isOpen: boolean;
  order: Order | null;
  onClose: () => void;
  onSuccess: () => void;
}

export default function UpdateOrderModal({
  isOpen,
  order,
  onClose,
  onSuccess,
}: Props) {
  const [status, setStatus] = useState<
    "processing" | "shipped" | "delivered" | "cancelled"
  >("processing");

  const [loading, setLoading] = useState(false);


  if (!isOpen || !order) return null;


  const handleUpdate = async () => {
    try {
      setLoading(true);

      await axiosInstance.put(
        `/admin/orders/${order._id}`,
        {
          status,
        },
      );

      toast.success(
        "Order status updated successfully",
      );

      onSuccess();
      onClose();

    } catch (err: any) {
      toast.error(
        err.response?.data?.message ||
          "Failed to update order",
      );
    } finally {
      setLoading(false);
    }
  };


  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">

      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">

        <div className="mb-6 flex items-center justify-between">

          <h2 className="text-2xl font-bold text-gray-900">
            Update Order Status
          </h2>

          <button
            onClick={onClose}
            className="text-xl text-gray-500"
          >
            ✕
          </button>

        </div>


        <div>
          <label className="mb-2 block font-medium text-gray-700">
            Status
          </label>

          <select
            value={status}
            onChange={(e) =>
              setStatus(
                e.target.value as
                  | "processing"
                  | "shipped"
                  | "delivered"
                  | "cancelled",
              )
            }
            className="w-full rounded-xl border border-gray-300 px-4 py-3 text-gray-900 outline-none focus:border-amber-500"
          >

            <option value="processing">
              Processing
            </option>

            <option value="shipped">
              Shipped
            </option>

            <option value="delivered">
              Delivered
            </option>

            <option value="cancelled">
              Cancelled
            </option>

          </select>

        </div>


        <div className="mt-6 flex justify-end gap-3">

          <button
            onClick={onClose}
            className="rounded-xl bg-gray-200 px-5 py-2 text-gray-700"
          >
            Cancel
          </button>


          <button
            onClick={handleUpdate}
            disabled={loading}
            className="rounded-xl bg-amber-600 px-5 py-2 text-white hover:bg-amber-700 disabled:opacity-50"
          >
            {loading ? "Updating..." : "Update"}
          </button>

        </div>


      </div>

    </div>
  );
}