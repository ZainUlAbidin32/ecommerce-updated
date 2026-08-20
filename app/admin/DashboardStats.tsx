import { IconType } from "react-icons";
import DashboardCard from "./DashboardCard";

interface Stat {
  title: string;
  value: string | number;
  icon: IconType;
  color: string;
}

interface DashboardStatsProps {
  stats: Stat[];
}

export default function DashboardStats({
  stats,
}: DashboardStatsProps) {
  return (
    <div className="grid grid-cols-1 gap-2 lg:grid-cols-5">
      {stats.map((stat) => (
        <DashboardCard
          key={stat.title}
          title={stat.title}
          value={stat.value}
          icon={stat.icon}
          color={stat.color}
        />
      ))}
    </div>
  );
}