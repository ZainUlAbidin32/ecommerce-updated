interface Props {
  overview: {
    totalRevenue: number;
    averageOrderValue: number;
    totalProductsSold: number;
    uniqueCustomers: number;
  };
}

export default function AnalyticsOverview({
  overview,
}: Props) {
  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
      <div className="rounded-2xl bg-amber-100 p-6">
        <p className="text-sm font-medium text-gray-700">
          Revenue
        </p>

        <h2 className="mt-2 text-2xl font-bold text-amber-700">
          ${overview.totalRevenue.toFixed(2)}
        </h2>
      </div>

      <div className="rounded-2xl bg-blue-100 p-6">
        <p className="text-sm font-medium text-gray-700">
          Average Order
        </p>

        <h2 className="mt-2 text-2xl font-bold text-blue-700">
          ${overview.averageOrderValue.toFixed(2)}
        </h2>
      </div>

      <div className="rounded-2xl bg-green-100 p-6">
        <p className="text-sm font-medium text-gray-700">
          Products Sold
        </p>

        <h2 className="mt-2 text-2xl font-bold text-green-700">
          {overview.totalProductsSold}
        </h2>
      </div>

      <div className="rounded-2xl bg-purple-100 p-6">
        <p className="text-sm font-medium text-gray-700">
          Customers
        </p>

        <h2 className="mt-2 text-2xl font-bold text-purple-700">
          {overview.uniqueCustomers}
        </h2>
      </div>
    </div>
  );
}