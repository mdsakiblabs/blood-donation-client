"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Clock,
  Droplet,
  LoaderCircle,
  RefreshCw,
  Search,
  Trash2,
  Users,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { apiRequest } from "@/services/api-client";
import ConfirmDialog from "@/components/shared/confirm-dialog";

const filters = [
  { label: "All Requests", value: "all" },
  { label: "Pending", value: "pending" },
  { label: "In Progress", value: "inprogress" },
  { label: "Done", value: "done" },
  { label: "Canceled", value: "canceled" },
];

const statuses = ["pending", "inprogress", "done", "canceled"];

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

export default function AllDonationRequests({ role }) {
  const isAdmin = role === "admin";

  const [requests, setRequests] = useState([]);
  const [activeFilter, setActiveFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const [selectedRequest, setSelectedRequest] = useState(null);

  const fetchRequests = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const result = await apiRequest("/api/donations/all");

      setRequests(Array.isArray(result.data) ? result.data : []);
    } catch (err) {
      setError(err.message || "Failed to load donation requests.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchRequests();
  }, [fetchRequests]);

  const counts = useMemo(
    () => ({
      all: requests.length,
      pending: requests.filter((item) => item.status === "pending").length,
      inprogress: requests.filter((item) => item.status === "inprogress")
        .length,
      done: requests.filter((item) => item.status === "done").length,
      canceled: requests.filter((item) => item.status === "canceled").length,
    }),
    [requests],
  );

  const filteredRequests = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    return requests.filter((request) => {
      const matchesStatus =
        activeFilter === "all" || request.status === activeFilter;

      const searchableText = [
        request.recipientName,
        request.requesterName,
        request.requesterEmail,
        request.hospitalName,
        request.recipientDistrict,
        request.recipientUpazila,
        request.bloodGroup,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return matchesStatus && searchableText.includes(query);
    });
  }, [requests, activeFilter, searchTerm]);

  const handleStatusUpdate = async (id, status) => {
    try {
      setUpdatingId(id);

      await apiRequest(`/api/donations/${id}`, {
        method: "PATCH",
        body: JSON.stringify({ status }),
      });

      toast.success(`Request status changed to ${formatStatus(status)}.`);
      await fetchRequests();
    } catch (err) {
      toast.error(err.message || "Failed to update request status.");
    } finally {
      setUpdatingId(null);
    }
  };

  const handleDelete = async () => {
    if (!selectedRequest) return;

    try {
      setDeletingId(selectedRequest._id);

      await apiRequest(`/api/donations/${selectedRequest._id}`, {
        method: "DELETE",
      });

      toast.success("Donation request deleted successfully.");
      setSelectedRequest(null);
      await fetchRequests();
    } catch (err) {
      toast.error(err.message || "Failed to delete donation request.");
    } finally {
      setDeletingId(null);
    }
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="h-8 w-64 animate-pulse rounded-lg bg-surface-secondary" />
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[1, 2, 3, 4].map((item) => (
            <div
              key={item}
              className="h-28 animate-pulse rounded-2xl bg-surface-secondary"
            />
          ))}
        </div>
        <div className="h-80 animate-pulse rounded-2xl bg-surface-secondary" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-2xl border border-border bg-surface p-8 text-center shadow-soft">
        <p className="font-semibold text-danger">
          Unable to load donation requests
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
    <div className="space-y-7">
      <section className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-brand">
            {isAdmin ? "Administration" : "Volunteer Workspace"}
          </p>

          <h1 className="mt-2 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            All Donation Requests
          </h1>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
            {isAdmin
              ? "Monitor and manage every blood donation request across the platform."
              : "Review donation requests and update their progress to coordinate successful donations."}
          </p>
        </div>

        <button
          type="button"
          onClick={fetchRequests}
          disabled={loading}
          className="btn-secondary inline-flex shrink-0 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold"
        >
          <RefreshCw size={15} />
          Refresh
        </button>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-2xl border border-border bg-surface p-5 shadow-soft">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-muted">
              Total Requests
            </span>
            <span className="rounded-xl bg-brand-light p-2.5 text-brand">
              <Users size={19} />
            </span>
          </div>
          <p className="mt-4 text-3xl font-bold tabular-nums text-foreground">
            {counts.all}
          </p>
          <p className="mt-1 text-xs text-muted">Across the platform</p>
        </div>

        <div className="rounded-2xl border border-border bg-surface p-5 shadow-soft">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-muted">Pending</span>
            <span className="rounded-xl bg-amber-50 p-2.5 text-amber-700">
              <Clock size={19} />
            </span>
          </div>
          <p className="mt-4 text-3xl font-bold tabular-nums text-foreground">
            {counts.pending}
          </p>
          <p className="mt-1 text-xs text-muted">Awaiting a donor</p>
        </div>

        <div className="rounded-2xl border border-border bg-surface p-5 shadow-soft">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-muted">In Progress</span>
            <span className="rounded-xl bg-blue-50 p-2.5 text-blue-700">
              <Droplet size={19} />
            </span>
          </div>
          <p className="mt-4 text-3xl font-bold tabular-nums text-foreground">
            {counts.inprogress}
          </p>
          <p className="mt-1 text-xs text-muted">
            Active donation coordination
          </p>
        </div>

        <div className="rounded-2xl border border-border bg-surface p-5 shadow-soft">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-muted">Completed</span>
            <span className="rounded-xl bg-emerald-50 p-2.5 text-emerald-700">
              <Check size={19} />
            </span>
          </div>
          <p className="mt-4 text-3xl font-bold tabular-nums text-foreground">
            {counts.done}
          </p>
          <p className="mt-1 text-xs text-muted">Successfully completed</p>
        </div>
      </section>

      <section className="overflow-hidden rounded-2xl border border-border bg-surface shadow-soft">
        <div className="space-y-5 border-b border-border p-5 sm:p-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-bold text-foreground">
                Request Directory
              </h2>
              <p className="mt-1 text-sm text-muted">
                {filteredRequests.length} of {requests.length} requests
              </p>
            </div>

            <div className="relative w-full sm:max-w-xs">
              <Search
                size={17}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted"
              />
              <input
                type="search"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Search requests..."
                className="w-full rounded-xl border border-border bg-background py-2.5 pl-10 pr-4 text-sm text-foreground outline-none transition placeholder:text-muted focus:border-brand"
              />
            </div>
          </div>

          <div className="flex gap-2 overflow-x-auto pb-1">
            {filters.map((filter) => (
              <button
                key={filter.value}
                type="button"
                onClick={() => setActiveFilter(filter.value)}
                className={`inline-flex shrink-0 items-center gap-2 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition ${
                  activeFilter === filter.value
                    ? "bg-brand text-white"
                    : "bg-background text-foreground-secondary hover:bg-surface-secondary"
                }`}
              >
                {filter.label}
                <span
                  className={`rounded-md px-1.5 py-0.5 text-xs ${
                    activeFilter === filter.value
                      ? "bg-white/15 text-white"
                      : "bg-surface-secondary text-muted"
                  }`}
                >
                  {counts[filter.value]}
                </span>
              </button>
            ))}
          </div>
        </div>

        {filteredRequests.length === 0 ? (
          <div className="px-6 py-16 text-center">
            <span className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-surface-secondary text-muted">
              <Search size={23} />
            </span>
            <h3 className="mt-4 font-semibold text-foreground">
              No requests found
            </h3>
            <p className="mt-1 text-sm text-muted">
              Try changing your search or selected status filter.
            </p>
            {(searchTerm || activeFilter !== "all") && (
              <button
                type="button"
                onClick={() => {
                  setSearchTerm("");
                  setActiveFilter("all");
                }}
                className="mt-4 text-sm font-semibold text-brand hover:underline"
              >
                Clear filters
              </button>
            )}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1050px] text-left">
              <thead className="bg-background">
                <tr className="border-b border-border text-xs font-semibold uppercase tracking-wider text-muted">
                  <th className="px-5 py-4">Recipient</th>
                  <th className="px-5 py-4">Requester</th>
                  <th className="px-5 py-4">Location</th>
                  <th className="px-5 py-4">Schedule</th>
                  <th className="px-5 py-4">Blood Group</th>
                  <th className="px-5 py-4">Status</th>
                  <th className="px-5 py-4">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-border">
                {filteredRequests.map((request) => {
                  const isUpdating = updatingId === request._id;
                  const isDeleting = deletingId === request._id;

                  return (
                    <tr
                      key={request._id}
                      className="transition hover:bg-background/70"
                    >
                      <td className="px-5 py-4">
                        <p className="text-sm font-semibold text-foreground">
                          {request.recipientName}
                        </p>
                        <p className="mt-1 text-xs text-muted">
                          {request.hospitalName || "Hospital not specified"}
                        </p>
                      </td>

                      <td className="px-5 py-4">
                        <p className="text-sm font-medium text-foreground">
                          {request.requesterName || "Unknown"}
                        </p>
                        <p className="mt-1 text-xs text-muted">
                          {request.requesterEmail || "—"}
                        </p>
                      </td>

                      <td className="px-5 py-4">
                        <p className="text-sm font-medium text-foreground">
                          {request.recipientUpazila || "—"}
                        </p>
                        <p className="mt-1 text-xs text-muted">
                          {request.recipientDistrict || "—"}
                        </p>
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
                        {isAdmin ? (
                          <select
                            value={request.status}
                            disabled={
                              Boolean(updatingId) || Boolean(deletingId)
                            }
                            onChange={(event) =>
                              handleStatusUpdate(
                                request._id,
                                event.target.value,
                              )
                            }
                            className="rounded-lg border border-border bg-surface px-2.5 py-2 text-xs font-semibold text-foreground outline-none focus:border-brand disabled:opacity-50"
                            aria-label={`Change status for ${request.recipientName}`}
                          >
                            {statuses.map((status) => (
                              <option key={status} value={status}>
                                {formatStatus(status)}
                              </option>
                            ))}
                          </select>
                        ) : (
                          <span
                            className={`inline-flex rounded-full px-3 py-1.5 text-xs font-semibold ${
                              statusStyles[request.status] ||
                              "bg-surface-secondary text-muted"
                            }`}
                          >
                            {formatStatus(request.status)}
                          </span>
                        )}
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2">
                          <Link
                            href={`/dashboard/requests/${request._id}`}
                            className="inline-flex items-center gap-1 rounded-lg border border-border px-2.5 py-2 text-xs font-semibold text-foreground transition hover:border-brand/30 hover:bg-brand-light hover:text-brand"
                          >
                            Details
                            <ArrowRight size={13} />
                          </Link>

                          {!isAdmin && request.status === "pending" && (
                            <button
                              type="button"
                              disabled={Boolean(updatingId)}
                              onClick={() =>
                                handleStatusUpdate(request._id, "inprogress")
                              }
                              className="inline-flex items-center gap-1 rounded-lg bg-blue-50 px-2.5 py-2 text-xs font-semibold text-blue-700 transition hover:bg-blue-100 disabled:opacity-50"
                            >
                              {isUpdating ? (
                                <LoaderCircle
                                  size={13}
                                  className="animate-spin"
                                />
                              ) : (
                                <Check size={13} />
                              )}
                              Start
                            </button>
                          )}

                          {!isAdmin && request.status === "inprogress" && (
                            <>
                              <button
                                type="button"
                                disabled={Boolean(updatingId)}
                                onClick={() =>
                                  handleStatusUpdate(request._id, "done")
                                }
                                className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 px-2.5 py-2 text-xs font-semibold text-emerald-700 transition hover:bg-emerald-100 disabled:opacity-50"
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
                                className="inline-flex items-center gap-1 rounded-lg bg-rose-50 px-2.5 py-2 text-xs font-semibold text-rose-700 transition hover:bg-rose-100 disabled:opacity-50"
                              >
                                <X size={13} />
                                Cancel
                              </button>
                            </>
                          )}

                          {isAdmin && (
                            <button
                              type="button"
                              disabled={
                                Boolean(deletingId) || Boolean(updatingId)
                              }
                              onClick={() => setSelectedRequest(request)}
                              title="Delete request"
                              aria-label={`Delete request for ${request.recipientName}`}
                              className="inline-flex items-center justify-center rounded-lg bg-rose-50 p-2 text-rose-700 transition hover:bg-rose-100 disabled:opacity-50"
                            >
                              {isDeleting ? (
                                <LoaderCircle
                                  size={15}
                                  className="animate-spin"
                                />
                              ) : (
                                <Trash2 size={15} />
                              )}
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>
      <ConfirmDialog
        open={Boolean(selectedRequest)}
        title="Delete Donation Request?"
        description={
          selectedRequest
            ? `Are you sure you want to delete the donation request for ${selectedRequest.recipientName}? This action cannot be undone.`
            : ""
        }
        confirmLabel="Delete Request"
        isLoading={Boolean(deletingId)}
        variant="danger"
        onConfirm={handleDelete}
        onCancel={() => setSelectedRequest(null)}
      />
    </div>
  );
}
