"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Clock,
  LoaderCircle,
  RefreshCw,
  X,
} from "lucide-react";
import { apiRequest } from "@/services/api-client";
import { toast } from "sonner";

const filters = [
  { label: "All Requests", value: "all" },
  { label: "Pending", value: "pending" },
  { label: "In Progress", value: "inprogress" },
  { label: "Done", value: "done" },
  { label: "Canceled", value: "canceled" },
];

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

export default function MyDonationRequests() {
  const [requests, setRequests] = useState([]);
  const [activeFilter, setActiveFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState(null);

  const fetchRequests = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const result = await apiRequest("/api/donations/my");

      setRequests(Array.isArray(result.data) ? result.data : []);
    } catch (err) {
      setError(err.message || "Failed to load your donation requests.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchRequests();
  }, [fetchRequests]);

  const filteredRequests = useMemo(() => {
    if (activeFilter === "all") return requests;

    return requests.filter((request) => request.status === activeFilter);
  }, [requests, activeFilter]);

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
      <div className="space-y-6">
        <div className="h-8 w-64 animate-pulse rounded-lg bg-surface-secondary" />
        <div className="h-14 animate-pulse rounded-xl bg-surface-secondary" />
        <div className="h-80 animate-pulse rounded-2xl bg-surface-secondary" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-2xl border border-border bg-surface p-8 text-center shadow-soft">
        <p className="font-semibold text-danger">
          Unable to load your donation requests
        </p>
        <p className="mt-2 text-sm text-muted">{error}</p>

        <button
          type="button"
          onClick={fetchRequests}
          className="btn-primary mt-5 rounded-lg px-4 py-2.5 text-sm"
        >
          <RefreshCw size={15} />
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <section className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-brand">
            Donor Dashboard
          </span>

          <h1 className="mt-2 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            My Donation Requests
          </h1>

          <p className="mt-2 text-sm leading-6 text-muted">
            Track and manage all your blood donation requests in one place.
          </p>
        </div>

        <Link
          href="/dashboard/requests/create"
          className="btn-primary w-fit rounded-xl px-5 py-3 text-sm"
        >
          Create New Request
          <ArrowRight size={16} />
        </Link>
      </section>

      {/* Request Summary */}
      <section className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          {
            label: "Total Requests",
            value: requests.length,
            color: "text-foreground",
          },
          {
            label: "Pending",
            value: requests.filter((item) => item.status === "pending").length,
            color: "text-amber-600",
          },
          {
            label: "In Progress",
            value: requests.filter((item) => item.status === "inprogress")
              .length,
            color: "text-blue-600",
          },
          {
            label: "Completed",
            value: requests.filter((item) => item.status === "done").length,
            color: "text-emerald-600",
          },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-2xl border border-border bg-surface p-4 shadow-soft sm:p-5"
          >
            <p className="text-xs font-medium text-muted sm:text-sm">
              {item.label}
            </p>
            <p className={`mt-3 text-2xl font-bold ${item.color}`}>
              {item.value}
            </p>
          </div>
        ))}
      </section>

      {/* Filters */}
      <section className="space-y-4">
        <div className="flex gap-2 overflow-x-auto pb-2">
          {filters.map((filter) => (
            <button
              key={filter.value}
              type="button"
              onClick={() => setActiveFilter(filter.value)}
              className={`shrink-0 rounded-xl px-4 py-2.5 text-xs font-semibold transition sm:text-sm ${
                activeFilter === filter.value
                  ? "bg-brand text-white"
                  : "border border-border bg-surface text-muted hover:border-brand/30 hover:text-brand"
              }`}
            >
              {filter.label}
              {filter.value === "all" && (
                <span className="ml-2 opacity-75">{requests.length}</span>
              )}
            </button>
          ))}
        </div>

        {/* Requests Table */}
        {filteredRequests.length === 0 ? (
          <div className="rounded-2xl border border-border bg-surface px-6 py-16 text-center shadow-soft">
            <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-brand-light text-brand">
              <Clock size={25} />
            </div>

            <h2 className="mt-5 font-bold text-foreground">
              {requests.length === 0
                ? "No donation requests yet"
                : "No requests found"}
            </h2>

            <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-muted">
              {requests.length === 0
                ? "You haven't created any donation requests. Create your first request to get started."
                : "There are no donation requests with this status."}
            </p>

            {requests.length === 0 && (
              <Link
                href="/dashboard/requests/create"
                className="btn-primary mt-5 rounded-xl px-5 py-3 text-sm"
              >
                Create Donation Request
                <ArrowRight size={16} />
              </Link>
            )}
          </div>
        ) : (
          <div className="overflow-hidden rounded-2xl border border-border bg-surface shadow-soft">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[900px] text-left">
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
                  {filteredRequests.map((request) => {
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
                          {request.recipientUpazila},{" "}
                          {request.recipientDistrict}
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
                                  <LoaderCircle
                                    size={13}
                                    className="animate-spin"
                                  />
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
          </div>
        )}
      </section>
    </div>
  );
}
