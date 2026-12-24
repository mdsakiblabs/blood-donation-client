"use client";

import { useEffect, useState } from "react";
import DonationActivityChart from "./donation-activity-chart";
import RecentDonationRequests from "@/features/donations/components/recent-donation-requests";
import Link from "next/link";
import {
  ArrowRight,
  Droplet,
  HeartHandshake,
  Search,
  Users,
  ClipboardList,
  Plus,
  RefreshCw,
} from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { apiRequest } from "@/services/api-client";
import DashboardStats from "./dashboard-stats";

const roleContent = {
  donor: {
    title: "Welcome back",
    description:
      "Your willingness to donate blood can make a life-saving difference.",
  },
  volunteer: {
    title: "Volunteer Dashboard",
    description:
      "Manage donation requests and help connect donors with people in need.",
  },
  admin: {
    title: "Admin Dashboard",
    description:
      "Monitor platform activity and manage the BLOODLINE community.",
  },
};

export default function DashboardOverview() {
  const { data: session, isPending } = authClient.useSession();

  const [stats, setStats] = useState(null);
  const [statsLoading, setStatsLoading] = useState(false);
  const [statsError, setStatsError] = useState("");
  const [retry, setRetry] = useState(0);

  const user = session?.user;
  const role = user?.role || "donor";

  useEffect(() => {
    if (isPending || !["admin", "volunteer"].includes(role)) {
      return;
    }

    let isMounted = true;

    const fetchStats = async () => {
      try {
        setStatsLoading(true);
        setStatsError("");

        const result = await apiRequest("/api/dashboard/stats");

        if (isMounted) {
          setStats(result.data);
        }
      } catch (error) {
        if (isMounted) {
          setStatsError(
            error.message || "Failed to load dashboard statistics.",
          );
        }
      } finally {
        if (isMounted) {
          setStatsLoading(false);
        }
      }
    };

    fetchStats();

    return () => {
      isMounted = false;
    };
  }, [role, isPending, retry]);

  if (isPending) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-36 rounded-2xl bg-surface-secondary" />
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {[1, 2, 3].map((item) => (
            <div key={item} className="h-32 rounded-2xl bg-surface-secondary" />
          ))}
        </div>
      </div>
    );
  }

  const content = roleContent[role] || roleContent.donor;

  const actions = {
    donor: [
      {
        title: "Create Donation Request",
        description: "Request blood for someone in need.",
        href: "/dashboard/requests/create",
        icon: Plus,
      },
      {
        title: "Find Blood Donors",
        description: "Search for donors by blood group and location.",
        href: "/donors",
        icon: Search,
      },
      {
        title: "My Donation Requests",
        description: "View and manage your donation requests.",
        href: "/dashboard/requests",
        icon: ClipboardList,
      },
    ],
    volunteer: [
      {
        title: "Manage Donation Requests",
        description: "Review requests and update their status.",
        href: "/dashboard/requests",
        icon: ClipboardList,
      },
      {
        title: "Find Blood Donors",
        description: "Explore available blood donors.",
        href: "/donors",
        icon: Search,
      },
    ],
    admin: [
      {
        title: "Manage Users",
        description: "View and manage platform members.",
        href: "/dashboard/users",
        icon: Users,
      },
      {
        title: "Manage Donation Requests",
        description: "Review and manage all donation requests.",
        href: "/dashboard/requests",
        icon: ClipboardList,
      },
    ],
  };

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <section className="relative overflow-hidden rounded-2xl bg-[#20212a] px-6 py-8 text-white sm:px-9 sm:py-10">
        <div className="absolute -right-12 -top-16 h-64 w-64 rounded-full bg-brand/20 blur-3xl" />

        <div className="relative z-10 max-w-2xl">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-medium text-white/80">
            <Droplet size={14} className="text-[#f18ba5]" />
            BLOODLINE Dashboard
          </div>

          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            {content.title}
            {role === "donor" && user?.name
              ? `, ${user.name.split(" ")[0]}`
              : ""}
          </h1>

          <p className="mt-3 max-w-xl text-sm leading-7 text-white/65 sm:text-base">
            {content.description}
          </p>

          {role === "donor" && (
            <Link
              href="/dashboard/requests/create"
              className="btn-primary mt-6 rounded-lg px-5 py-3 text-sm"
            >
              Create Donation Request
              <ArrowRight size={16} />
            </Link>
          )}
        </div>

        <HeartHandshake
          size={150}
          strokeWidth={0.8}
          className="absolute -bottom-8 -right-5 hidden text-white/[0.07] sm:block"
        />
      </section>

      {/* Donor Recent Donation Requests */}
      {role === "donor" && <RecentDonationRequests />}

      {/* Admin & Volunteer Statistics */}
      {["admin", "volunteer"].includes(role) && (
        <section>
          {statsLoading ? (
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {[1, 2, 3, 4].map((item) => (
                <div
                  key={item}
                  className="h-36 animate-pulse rounded-2xl bg-surface-secondary"
                />
              ))}
            </div>
          ) : statsError ? (
            <div className="rounded-2xl border border-danger/20 bg-surface p-6">
              <p className="font-semibold text-danger">
                Unable to load dashboard statistics
              </p>
              <p className="mt-2 text-sm text-muted">{statsError}</p>

              <button
                type="button"
                onClick={() => setRetry((value) => value + 1)}
                className="btn-primary mt-4 rounded-lg px-4 py-2.5 text-sm"
              >
                <RefreshCw size={15} />
                Try Again
              </button>
            </div>
          ) : stats ? (
            <div className="space-y-6">
              <DashboardStats stats={stats} />
              <DonationActivityChart />
            </div>
          ) : null}
        </section>
      )}

      {/* Quick Actions */}
      <section>
        <div className="mb-5">
          <h2 className="text-lg font-bold text-foreground">Quick Actions</h2>
          <p className="mt-1 text-sm text-muted">
            Access your frequently used dashboard features.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {(actions[role] || actions.donor).map((action) => {
            const Icon = action.icon;

            return (
              <Link
                key={action.title}
                href={action.href}
                className="group rounded-2xl border border-border bg-surface p-5 transition-all hover:-translate-y-1 hover:border-brand/30 hover:shadow-card"
              >
                <div className="flex size-11 items-center justify-center rounded-xl bg-brand-light text-brand">
                  <Icon size={21} />
                </div>

                <h3 className="mt-4 font-bold text-foreground">
                  {action.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-muted">
                  {action.description}
                </p>

                <div className="mt-4 flex items-center gap-2 text-sm font-semibold text-brand">
                  Open
                  <ArrowRight
                    size={15}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
