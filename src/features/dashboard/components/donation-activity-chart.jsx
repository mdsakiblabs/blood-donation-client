"use client";

import { useCallback, useEffect, useState } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { RefreshCw } from "lucide-react";
import { apiRequest } from "@/services/api-client";
import { toast } from "sonner";

const periods = [
  { label: "Daily", value: "daily" },
  { label: "Weekly", value: "weekly" },
  { label: "Monthly", value: "monthly" },
];

const formatDate = (date, period) => {
  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) return date;

  if (period === "monthly") {
    return parsedDate.toLocaleDateString("en-US", { month: "short" });
  }

  return parsedDate.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
};

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;

  return (
    <div className="rounded-xl border border-border bg-white px-4 py-3 shadow-card">
      <p className="text-xs font-medium text-muted">{label}</p>
      <p className="mt-1 text-lg font-bold text-brand">
        {payload[0].value}
        <span className="ml-1 text-xs font-medium text-muted">requests</span>
      </p>
    </div>
  );
};

export default function DonationActivityChart() {
  const [period, setPeriod] = useState("daily");
  const [statistics, setStatistics] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchStatistics = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const result = await apiRequest(
        `/api/dashboard/donation-statistics?period=${period}`,
      );

      setStatistics(
        (result.data?.statistics || []).map((item) => ({
          ...item,
          label: formatDate(item.date, period),
          totalRequests: Number(item.totalRequests) || 0,
        })),
      );
    } catch (err) {
      setError(err.message || "Failed to load donation statistics.");
      toast.error("Could not load donation activity.");
    } finally {
      setLoading(false);
    }
  }, [period]);

  useEffect(() => {
    fetchStatistics();
  }, [fetchStatistics]);

  return (
    <section className="rounded-2xl border border-border bg-surface p-5 shadow-soft sm:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-bold text-foreground">
            Donation Activity
          </h2>
          <p className="mt-1 text-sm text-muted">
            Track donation request activity over time.
          </p>
        </div>

        <div className="flex w-fit items-center rounded-xl bg-surface-secondary p-1">
          {periods.map((item) => (
            <button
              key={item.value}
              type="button"
              onClick={() => setPeriod(item.value)}
              className={`rounded-lg px-3 py-2 text-xs font-semibold transition ${
                period === item.value
                  ? "bg-white text-brand shadow-sm"
                  : "text-muted hover:text-foreground"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-7 min-h-[300px]">
        {loading ? (
          <div className="flex h-[300px] items-center justify-center">
            <RefreshCw className="animate-spin text-brand" size={24} />
          </div>
        ) : error ? (
          <div className="flex h-[300px] flex-col items-center justify-center text-center">
            <p className="text-sm text-danger">{error}</p>
            <button
              type="button"
              onClick={fetchStatistics}
              className="btn-secondary mt-4 rounded-lg px-4 py-2 text-sm"
            >
              Try Again
            </button>
          </div>
        ) : statistics.length === 0 ? (
          <div className="flex h-[300px] items-center justify-center">
            <p className="text-sm text-muted">
              No donation activity available yet.
            </p>
          </div>
        ) : (
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart
              data={statistics}
              margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
            >
              <defs>
                <linearGradient
                  id="donationGradient"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop offset="0%" stopColor="#a91f45" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#a91f45" stopOpacity={0} />
                </linearGradient>
              </defs>

              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="#e9e6e4"
              />

              <XAxis
                dataKey="label"
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#858792", fontSize: 12 }}
                dy={10}
              />

              <YAxis
                allowDecimals={false}
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#858792", fontSize: 12 }}
              />

              <Tooltip content={<CustomTooltip />} />

              <Area
                type="monotone"
                dataKey="totalRequests"
                stroke="#a91f45"
                strokeWidth={2.5}
                fill="url(#donationGradient)"
                activeDot={{
                  r: 6,
                  fill: "#a91f45",
                  stroke: "#ffffff",
                  strokeWidth: 2,
                }}
              />
            </AreaChart>
          </ResponsiveContainer>
        )}
      </div>
    </section>
  );
}
