import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";

const actions = [
  {
    title: "Create Product",
    href: "/admin/products/create",
  },
  {
    title: "Create Category",
    href: "/admin/categories",
  },
  {
    title: "Manage Orders",
    href: "/admin/orders",
  },
  {
    title: "Analytics",
    href: "/admin/analytics",
  },
];

export default function QuickActions() {
  return (
    <div className="mt-4 rounded-2xl bg-white px-5 py-2 shadow-md">
      <h2 className="mb-4 lg:mb-1 text-xl font-bold text-gray-900">
        Quick Actions
      </h2>

      <div className="grid grid-cols-1 gap-3 lg:grid-cols-4">
        {actions.map((action) => (
          <Link
            key={action.title}
            href={action.href}
            className="flex items-center justify-between rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 transition hover:border-amber-500 hover:bg-amber-50"
          >
            <span className="text-sm font-semibold text-gray-800">
              {action.title}
            </span>

            <FiArrowRight
              size={18}
              className="shrink-0 text-amber-600"
            />
          </Link>
        ))}
      </div>
    </div>
  );
}