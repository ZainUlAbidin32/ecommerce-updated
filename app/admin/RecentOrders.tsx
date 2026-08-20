import { FiArrowRight } from "react-icons/fi";
import Link from "next/link";

interface User {
  name: string;
  email: string;
}

interface Order {
  _id: string;
  user: User;
  totalAmount: number;
  status: string;
  createdAt: string;
}

interface Props {
  orders: Order[];
}

const statusStyles: Record<string, string> = {
  processing: "bg-blue-100 text-blue-700",
  shipped: "bg-purple-100 text-purple-700",
  delivered: "bg-green-100 text-green-700",
  cancelled: "bg-red-100 text-red-700",
};

export default function RecentOrders({ orders }: Props) {
  return (
    <div className="mt-12 rounded-3xl bg-white p-8 shadow-lg">
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-2xl font-bold text-gray-900">Recent Orders</h2>

        <Link
          href="/admin/orders"
          className="flex w-fit items-center gap-2 font-semibold text-amber-600 hover:text-amber-700"
        >
          View All
          <FiArrowRight />
        </Link>
      </div>

      {orders.length === 0 ? (
        <p className="py-10 text-center text-gray-500">No orders found.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b bg-gray-50">
                <th className="p-4 text-left text-gray-600">Customer</th>

                <th className="p-4 text-left text-gray-600">Amount</th>

                <th className="p-4 text-left text-gray-600">Status</th>

                <th className="p-4 text-left text-gray-600">Date</th>
              </tr>
            </thead>

            <tbody>
              {orders.map((order) => (
                <tr
                  key={order._id}
                  className="border-b hover:bg-gray-50 transition"
                >
                  <td className="p-4">
                    <p className="font-semibold text-gray-900">
                      {order.user?.name || "Unknown"}
                    </p>

                    <p className="text-sm text-gray-500">{order.user?.email}</p>
                  </td>

                  <td className="p-4 font-semibold text-gray-900">
                    ${order.totalAmount.toFixed(2)}
                  </td>

                  <td className="p-4">
                    <span
                      className={`rounded-full px-4 py-1 text-sm font-semibold ${
                        statusStyles[order.status]
                      }`}
                    >
                      {order.status}
                    </span>
                  </td>

                  <td className="p-4 text-gray-600">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
