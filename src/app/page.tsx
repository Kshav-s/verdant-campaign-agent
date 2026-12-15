import { OverviewDashboard } from "@/components/overview-charts";
import { stats } from "@/lib/data";

export default function HomePage() {
  return <OverviewDashboard stats={stats} />;
}
