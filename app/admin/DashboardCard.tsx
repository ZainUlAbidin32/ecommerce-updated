import { IconType } from "react-icons";

interface DashboardCardProps {
  title: string;
  value: string | number;
  icon: IconType;
  color: string;
}

export default function DashboardCard({
  title,
  value,
  icon: Icon,
  color,
}: DashboardCardProps) {
  return (
    <div className="rounded-2xl bg-white px-4 py-2 shadow-md transition hover:-translate-y-1 hover:shadow-lg">
      <div className="flex items-center justify-between">
        <div className="min-w-0">
          <p className="text-xs font-medium uppercase tracking-wide text-gray-500">
            {title}
          </p>

          <h2 className="mt-1 truncate text-2xl font-bold text-gray-900">
            {value}
          </h2>
        </div>

        <div
          className={`flex h-11 w-11 items-center justify-center rounded-xl ${color}`}
        >
          <Icon size={22} />
        </div>
      </div>
    </div>
  );
}