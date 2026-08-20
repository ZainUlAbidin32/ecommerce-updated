"use client";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

interface RevenueChartProps {
  data: {
    date: string;
    revenue: number;
  }[];
}

export default function RevenueChart({ data }: RevenueChartProps) {
  return (
    <div className="rounded-2xl border p-4 sm:p-6">
      <h2 className="mb-6 text-xl font-bold text-gray-900">Revenue by Day</h2>

      <ResponsiveContainer width="100%" height={300}>
        <LineChart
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
              color: "#f59e0b",
            }}
          />

          <Line
            type="monotone"
            dataKey="revenue"
            stroke="#f59e0b"
            strokeWidth={3}
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
