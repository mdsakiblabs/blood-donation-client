"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Clock,
  LoaderCircle,
  RefreshCw,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { apiRequest } from "@/services/api-client";

const statusStyles = {
  pending: "bg-amber-50 text-amber-700",
  inprogress: "bg-blue-50 text-blue-700",
  done: "bg-emerald-50 text-emerald-700",
  canceled: "bg-rose-50 text-rose-700",
};

const formatDate = (date) => {
  if (!date) return "—";

  return new Date(date).toLocaleDateString("en-BD", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

const formatStatus = (status) => {
  if (!status) return "Unknown";

  return status === "inprogress"
    ? "In Progress"
    : status.charAt(0).toUpperCase() + status.slice(1);
};

export default function RecentDonationRequests() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState(null);

  const fetchRequests = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const result = await apiRequest("/api/donations/my");

      setRequests((result.data || []).slice(0, 3));
    } catch (err) {
      setError(err.message || "Failed to load your donation requests.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchRequests();
  }, [fetchRequests]);

  const handleStatusUpdate = async (id, status) => {
    try {
      setUpdatingId(id);

      await apiRequest(`/api/donations/${id}`, {
        method: "PATCH",
        body: JSON.stringify({ status }),
      });

      toast.success(
        status === "done"
          ? "Donation request marked as completed."
          : "Donation request canceled.",
      );

      await fetchRequests();
    } catch (err) {
      toast.error(err.message || "Failed to update donation request.");
    } finally {
      setUpdatingId(null);
    }
  };

  if (loading) {
    return (
      <section className="rounded-2xl border border-border bg-surface p-6 shadow-soft">
        <div className="mb-6 h-6 w-52 animate-pulse rounded bg-surface-secondary" />
        <div className="space-y-4">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="h-16 animate-pulse rounded-xl bg-surface-secondary"
            />
          ))}
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="rounded-2xl border border-border bg-surface p-6 shadow-soft">
        <p className="font-semibold text-danger">
          Unable to load your donation requests
        </p>
        <p className="mt-2 text-sm text-muted">{error}</p>

        <button
          type="button"
          onClick={fetchRequests}
          className="btn-primary mt-4 rounded-lg px-4 py-2.5 text-sm"
        >
          <RefreshCw size={15} />
          Try Again
        </button>
      </section>
    );
  }

  if (requests.length === 0) {
    return null;
  }

  return (
    <section className="overflow-hidden rounded-2xl border border-border bg-surface shadow-soft">
      <div className="flex flex-col gap-3 border-b border-border p-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <h2 className="text-lg font-bold text-foreground">
            Recent Donation Requests
          </h2>
          <p className="mt-1 text-sm text-muted">
            Your latest donation request activity.
          </p>
        </div>

        <Link
          href="/dashboard/requests"
          className="inline-flex items-center gap-2 text-sm font-semibold text-brand hover:underline"
        >
          View All
          <ArrowRight size={15} />
        </Link>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[850px] text-left">
          <thead>
            <tr className="border-b border-border bg-surface-secondary/60">
              {[
                "Recipient",
                "Location",
                "Donation Schedule",
                "Blood Group",
                "Status",
                "Actions",
              ].map((heading) => (
                <th
                  key={heading}
                  className="px-5 py-4 text-xs font-semibold uppercase tracking-wide text-muted"
                >
                  {heading}
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-border">
            {requests.map((request) => {
              const isUpdating = updatingId === request._id;

              return (
                <tr
                  key={request._id}
                  className="transition hover:bg-background/70"
                >
                  <td className="px-5 py-4">
                    <p className="font-semibold text-foreground">
                      {request.recipientName}
                    </p>
                    <p className="mt-1 text-xs text-muted">
                      {request.hospitalName}
                    </p>
                  </td>

                  <td className="px-5 py-4 text-sm text-foreground-secondary">
                    {request.recipientUpazila}, {request.recipientDistrict}
                  </td>

                  <td className="px-5 py-4">
                    <p className="text-sm font-medium text-foreground">
                      {formatDate(request.donationDate)}
                    </p>
                    <p className="mt-1 flex items-center gap-1 text-xs text-muted">
                      <Clock size={12} />
                      {request.donationTime || "—"}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <span className="inline-flex rounded-lg bg-brand-light px-3 py-1.5 text-sm font-bold text-brand">
                      {request.bloodGroup}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`inline-flex rounded-full px-3 py-1.5 text-xs font-semibold ${
                        statusStyles[request.status] ||
                        "bg-surface-secondary text-muted"
                      }`}
                    >
                      {formatStatus(request.status)}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    {request.status === "inprogress" ? (
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          disabled={Boolean(updatingId)}
                          onClick={() =>
                            handleStatusUpdate(request._id, "done")
                          }
                          className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 px-2.5 py-2 text-xs font-semibold text-emerald-700 transition hover:bg-emerald-100 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          {isUpdating ? (
                            <LoaderCircle size={13} className="animate-spin" />
                          ) : (
                            <Check size={13} />
                          )}
                          Done
                        </button>

                        <button
                          type="button"
                          disabled={Boolean(updatingId)}
                          onClick={() =>
                            handleStatusUpdate(request._id, "canceled")
                          }
                          className="inline-flex items-center gap-1 rounded-lg bg-rose-50 px-2.5 py-2 text-xs font-semibold text-rose-700 transition hover:bg-rose-100 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          <X size={13} />
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <span className="text-xs text-muted">—</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
