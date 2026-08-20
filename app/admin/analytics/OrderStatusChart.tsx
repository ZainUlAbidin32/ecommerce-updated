"use client";

import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
} from "recharts";

const COLORS = [
  "#f59e0b",
  "#3b82f6",
  "#22c55e",
  "#ef4444",
];

interface OrderStatusChartProps {
  data: {
    name: string;
    value: number;
  }[];
}

export default function OrderStatusChart({
  data,
}: OrderStatusChartProps) {
  return (
    <div className="rounded-2xl border p-4 sm:p-6">
      <h2 className="mb-6 text-xl font-bold text-gray-900">
        Order Status
      </h2>

      <ResponsiveContainer
        width="100%"
        height={340}
      >
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="45%"
            outerRadius="70%"
            label
          >
            {data.map((_, index) => (
              <Cell
                key={index}
                fill={
                  COLORS[index % COLORS.length]
                }
              />
            ))}
          </Pie>

          <Tooltip
            contentStyle={{
              borderRadius: 10,
            }}
          />

          <Legend
            verticalAlign="bottom"
            align="center"
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}