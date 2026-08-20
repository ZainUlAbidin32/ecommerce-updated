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

interface OrdersChartProps {
  data: {
    date: string;
    orders: number;
  }[];
}

export default function OrdersChart({ data }: OrdersChartProps) {
  return (
    <div className="rounded-2xl border p-4 sm:p-6">
      <h2 className="mb-6 text-xl font-bold text-gray-900">Orders by Day</h2>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart
          data={data}
          margin={{
            top: 10,
            right: 10,
            left: -20,
            bottom: 50,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" />

          <XAxis
            dataKey="date"
            tick={{ fontSize: 12 }}
            angle={-30}
            textAnchor="end"
            height={60}
          />

          <YAxis width={35} tick={{ fontSize: 12 }} />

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
              color: "#3b82f6",
            }}
          />

          <Bar dataKey="orders" fill="#3b82f6" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
