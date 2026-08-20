import {
  FiPackage,
  FiTruck,
  FiCheckCircle,
  FiXCircle,
} from "react-icons/fi";

interface Props {
  statistics: {
    processingOrders: number;
    shippedOrders: number;
    deliveredOrders: number;
    cancelledOrders: number;
  };
}

const statuses = [
  {
    title: "Processing",
    key: "processingOrders",
    icon: FiPackage,
    color: "bg-blue-100 text-blue-600",
  },
  {
    title: "Shipped",
    key: "shippedOrders",
    icon: FiTruck,
    color: "bg-purple-100 text-purple-600",
  },
  {
    title: "Delivered",
    key: "deliveredOrders",
    icon: FiCheckCircle,
    color: "bg-green-100 text-green-600",
  },
  {
    title: "Cancelled",
    key: "cancelledOrders",
    icon: FiXCircle,
    color: "bg-red-100 text-red-600",
  },
];

export default function OrderStatusOverview({
  statistics,
}: Props) {
  return (
    <div className="mt-0 rounded-3xl bg-white px-4 py-3 shadow-lg h-full">
      <h2 className="mb-4 text-xl font-bold text-gray-900">
        Order Status
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        {statuses.map((status) => {
          const Icon = status.icon;

          return (
            <div
              key={status.title}
              className="rounded-2xl border border-gray-100 bg-gray-50 px-4 py-2 transition hover:bg-white hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                    {status.title}
                  </p>

                  <h3 className="mt-1 text-2xl font-bold text-gray-900">
                    {
                      statistics[
                        status.key as keyof typeof statistics
                      ]
                    }
                  </h3>
                </div>

                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-xl ${status.color}`}
                >
                  <Icon size={20} />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}