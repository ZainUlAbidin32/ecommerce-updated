import { FiAlertTriangle, FiArrowRight } from "react-icons/fi";
import Link from "next/link";

interface Product {
  _id: string;
  name: string;
  stock: number;
}

interface Props {
  products: Product[];
}

export default function LowStockProducts({ products }: Props) {
  return (
    <div className="mt-0 rounded-2xl bg-white px-4 py-3 shadow-md h-full">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-xl font-bold text-gray-900">
          Low Stock Products
        </h2>

        <Link
          href="/admin/products"
          className="flex items-center gap-1 text-sm font-semibold text-amber-600 hover:text-amber-700"
        >
          Manage
          <FiArrowRight size={16} />
        </Link>
      </div>

      {products.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-8">
          <FiAlertTriangle
            size={32}
            className="text-green-500"
          />

          <p className="mt-2 text-sm text-gray-500">
            All products have enough stock.
          </p>
        </div>
      ) : (
        <div className="space-y-2">
          {products.map((product) => (
            <div
              key={product._id}
              className="flex gap-2 items-center justify-between rounded-xl bg-gray-50 px-4 py-3 transition hover:bg-amber-50"
            >
              <h3 className="truncate text-sm font-semibold text-gray-900">
                {product.name}
              </h3>

              <span
                className={`text-center rounded-full px-2.5 py-1 text-xs font-bold ${
                  product.stock <= 2
                    ? "bg-red-100 text-red-700"
                    : "bg-orange-100 text-orange-700"
                }`}
              >
                {product.stock} left
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
