"use client";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

interface TopProductsChartProps {
  products: {
    name: string;
    sold: number;
  }[];
}

export default function TopProductsChart({ products }: TopProductsChartProps) {
  return (
    <div className="rounded-2xl border p-4 sm:p-6 overflow-hidden">
      <h2 className="mb-6 text-xl font-bold text-gray-900">
        Top Selling Products
      </h2>

      <ResponsiveContainer width="100%" height={320}>
        <BarChart
          data={products}
          layout="vertical"
          margin={{
            top: 10,
            right: 20,
            left: 0,
            bottom: 10,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" />

          <XAxis type="number" tick={{ fontSize: 12 }} />

          <YAxis
            type="category"
            dataKey="name"
            width={80}
            tick={{ fontSize: 12 }}
            tickFormatter={(value: string) =>
              value.length > 12 ? `${value.slice(0, 12)}...` : value
            }
          />

          <Tooltip
            contentStyle={{
              borderRadius: 10,
              backgroundColor: "#ffffff",
              border: "1px solid #d1d5db",
              color: "#111827",
            }}
            labelStyle={{
              color: "#111827",
              fontWeight: 600,
            }}
            itemStyle={{
              color: "#22c55e",
            }}
          />

          <Bar dataKey="sold" fill="#22c55e" radius={[0, 6, 6, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
