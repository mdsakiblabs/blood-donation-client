import { Users, Heart, ClipboardList, Wallet } from "lucide-react";

const statConfig = [
  {
    key: "totalUsers",
    title: "Total Users",
    icon: Users,
    color: "blue",
    format: (value) => value.toLocaleString("en-BD"),
  },
  {
    key: "totalDonors",
    title: "Total Donors",
    icon: Heart,
    color: "rose",
    format: (value) => value.toLocaleString("en-BD"),
  },
  {
    key: "totalDonationRequests",
    title: "Donation Requests",
    icon: ClipboardList,
    color: "amber",
    format: (value) => value.toLocaleString("en-BD"),
  },
];

const colorStyles = {
  blue: "bg-blue-50 text-blue-600",
  rose: "bg-rose-50 text-rose-600",
  amber: "bg-amber-50 text-amber-600",
  emerald: "bg-emerald-50 text-emerald-600",
};

export default function DashboardStats({ stats }) {
  const safeStats = stats || {};

  const funding = Array.isArray(safeStats.totalFunding)
    ? safeStats.totalFunding
    : [];

  return (
    <section>
      <div className="mb-5">
        <h2 className="text-lg font-bold text-foreground">Platform Overview</h2>
        <p className="mt-1 text-sm text-muted">
          A summary of BLOODLINE platform activity.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {statConfig.map((stat) => {
          const Icon = stat.icon;
          const value = safeStats[stat.key] ?? 0;

          return (
            <div
              key={stat.key}
              className="rounded-2xl border border-border bg-surface p-5 shadow-soft transition hover:shadow-card"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-muted">{stat.title}</p>

                <div
                  className={`flex size-11 items-center justify-center rounded-xl ${colorStyles[stat.color]}`}
                >
                  <Icon size={21} />
                </div>
              </div>

              <p className="mt-5 text-2xl font-bold tracking-tight text-foreground">
                {stat.format(Number(value))}
              </p>
            </div>
          );
        })}

        {/* Total Funding */}
        <div className="rounded-2xl border border-border bg-surface p-5 shadow-soft transition hover:shadow-card">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-muted">Total Funding</p>

            <div className="flex size-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
              <Wallet size={21} />
            </div>
          </div>

          <div className="mt-4 space-y-2">
            {funding.length > 0 ? (
              funding.map((item) => (
                <div
                  key={item.currency}
                  className="flex items-center justify-between gap-2"
                >
                  <span className="text-xl font-bold tracking-tight text-foreground">
                    {Number(item.totalAmount).toLocaleString("en-BD", {
                      maximumFractionDigits: 2,
                    })}
                  </span>

                  <span className="rounded-md bg-emerald-50 px-2 py-1 text-xs font-bold uppercase text-emerald-700">
                    {item.currency}
                  </span>
                </div>
              ))
            ) : (
              <p className="text-2xl font-bold text-foreground">0</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
