export const instant = false;

import DashboardOverview from "@/features/dashboard/components/dashboard-overview";

export const metadata = {
  title: "Dashboard | BLOODLINE",
  description: "Manage your BLOODLINE account and activities.",
};

export default function DashboardPage() {
  return <DashboardOverview />;
}
