"use client";

import { useEffect, useState } from "react";
import axiosInstance from "@/lib/axios";
import { toast } from "sonner";
import Pagination from "@/components/Pagination";
import { MdEdit } from "react-icons/md";
import { FaRegEye } from "react-icons/fa6";
import ViewOrderModal from "./ViewOrderModal";
import UpdateOrderModal from "./UpdateOrderModal";
import Spinner from "@/components/Spinner";

export interface Order {
  _id: string;

  user: {
    name: string;
    email: string;
  } | null;

  items: {
    name: string;
    image: string;
    price: number;
    quantity: number;
  }[];

  shippingAddress: {
    name: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    postalCode: string;
  };

  totalAmount: number;

  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled";

  paymentStatus: "pending" | "paid" | "failed";

  createdAt: string;
}

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const [isViewOpen, setIsViewOpen] = useState(false);

  const [isEditOpen, setIsEditOpen] = useState(false);

  const handleViewClick = (order: Order) => {
    setSelectedOrder(order);
    setIsViewOpen(true);
  };

  const handleEditClick = (order: Order) => {
    setSelectedOrder(order);
    setIsEditOpen(true);
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 400);

    return () => clearTimeout(timer);
  }, [search]);

  const getOrders = async () => {
    try {
      setLoading(true);

      const response = await axiosInstance.get(
        `/admin/orders?search=${debouncedSearch}&page=${page}&limit=8`,
      );

      setOrders(response.data.orders);
      setTotalPages(response.data.totalPages);
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Failed to load orders");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getOrders();
  }, [debouncedSearch, page]);

  const capitalize = (value: string) => {
    return value.charAt(0).toUpperCase() + value.slice(1);
  };

  return (
    <div className="rounded-3xl bg-white p-8 shadow-2xl">
      <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="text-center md:text-left">
          <h1 className="text-2xl font-bold text-gray-900">Manage Orders</h1>

          <p className="mt-0 text-lg text-gray-600">
            View and manage customer orders.
          </p>
        </div>

        <input
          type="text"
          placeholder="Search orders..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-900 placeholder:text-gray-500 outline-none focus:border-amber-500 md:w-80"
        />
      </div>

      {loading ? (
        <Spinner text="Loading Orders..." />
      ) : (
        <>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b bg-amber-100">
                  <th className="p-4 text-left font-semibold text-gray-900">
                    Order ID
                  </th>

                  <th className="p-4 text-left font-semibold text-gray-900">
                    Customer
                  </th>

                  <th className="p-4 text-left font-semibold text-gray-900">
                    Total
                  </th>

                  <th className="p-4 text-left font-semibold text-gray-900">
                    Payment
                  </th>

                  <th className="p-4 text-left font-semibold text-gray-900">
                    Status
                  </th>

                  <th className="p-4 text-left font-semibold text-gray-900">
                    Date
                  </th>

                  <th className="p-4 text-center font-semibold text-gray-900">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody>
                {orders.map((order) => (
                  <tr
                    key={order._id}
                    className="border-b transition hover:bg-amber-50"
                  >
                    <td className="p-4 font-medium text-gray-900">
                      {order._id.slice(-8)}
                    </td>

                    <td className="p-4">
                      <div className="font-medium text-gray-900">
                        {order.user
                          ? capitalize(order.user.name)
                          : "Deleted User"}
                      </div>

                      <div className="text-sm text-gray-500">
                        {order.user?.email || "No email available"}
                      </div>
                    </td>

                    <td className="p-4 font-medium text-gray-900">
                      ${order.totalAmount.toFixed(2)}
                    </td>

                    <td className="p-4">
                      <span
                        className={`rounded-full px-3 py-1 text-sm font-semibold ${
                          order.paymentStatus === "paid"
                            ? "bg-green-100 text-green-700"
                            : order.paymentStatus === "pending"
                              ? "bg-yellow-100 text-yellow-700"
                              : "bg-red-100 text-red-700"
                        }`}
                      >
                        {capitalize(order.paymentStatus)}
                      </span>
                    </td>

                    <td className="p-4">
                      <span
                        className={`rounded-full px-3 py-1 text-sm font-semibold ${
                          order.status === "processing"
                            ? "bg-blue-100 text-blue-700"
                            : order.status === "shipped"
                              ? "bg-purple-100 text-purple-700"
                              : order.status === "delivered"
                                ? "bg-green-100 text-green-700"
                                : order.status === "cancelled"
                                  ? "bg-red-100 text-red-700"
                                  : "bg-yellow-100 text-yellow-700"
                        }`}
                      >
                        {capitalize(order.status)}
                      </span>
                    </td>

                    <td className="p-4 text-gray-700">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </td>

                    <td className="p-4">
                      <div className="flex items-center justify-center gap-3">
                        <button
                          onClick={() => handleViewClick(order)}
                          className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-gray-700 transition hover:bg-blue-600 hover:text-white"
                        >
                          <FaRegEye />
                        </button>

                        <button
                          onClick={() => handleEditClick(order)}
                          className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-gray-700 transition hover:bg-amber-600 hover:text-white"
                        >
                          <MdEdit />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <Pagination
            currentPage={page}
            totalPages={totalPages}
            setPage={setPage}
          />

          <ViewOrderModal
            isOpen={isViewOpen}
            order={selectedOrder}
            onClose={() => setIsViewOpen(false)}
          />

          <UpdateOrderModal
            isOpen={isEditOpen}
            order={selectedOrder}
            onClose={() => setIsEditOpen(false)}
            onSuccess={getOrders}
          />
        </>
      )}
    </div>
  );
}
