"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useParams, usePathname, useRouter } from "next/navigation";
import {
  ArrowLeft,
  CalendarDays,
  Clock3,
  Droplet,
  MapPin,
  Hospital,
  UserRound,
  Mail,
  MessageSquare,
  RefreshCw,
  HeartHandshake,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { apiRequest } from "@/services/api-client";
import ConfirmDialog from "@/components/shared/confirm-dialog";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

const statusStyles = {
  pending: "border-amber-200 bg-amber-50 text-amber-700",
  inprogress: "border-blue-200 bg-blue-50 text-blue-700",
  done: "border-emerald-200 bg-emerald-50 text-emerald-700",
  canceled: "border-red-200 bg-red-50 text-red-700",
};

const formatDate = (date) => {
  if (!date) return "Not specified";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) return date;

  return parsedDate.toLocaleDateString("en-BD", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
};

function DetailItem({ icon: Icon, label, value }) {
  return (
    <div className="flex items-start gap-3 py-3.5">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-light text-brand">
        <Icon size={17} />
      </div>

      <div className="min-w-0">
        <p className="text-xs font-medium text-muted">{label}</p>
        <p className="mt-1 break-words text-sm font-semibold leading-6 text-foreground">
          {value || "Not provided"}
        </p>
      </div>
    </div>
  );
}

export default function DonationRequestDetails() {
  const { id } = useParams();
  const pathname = usePathname();
  const router = useRouter();

  const isDashboard = pathname.startsWith("/dashboard");
  const backLink = isDashboard ? "/dashboard/requests" : "/requests";

  const { data: session, isPending: sessionLoading } = authClient.useSession();

  const [request, setRequest] = useState(null);
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [profileLoading, setProfileLoading] = useState(false);
  const [accepting, setAccepting] = useState(false);
  const [showAcceptDialog, setShowAcceptDialog] = useState(false);
  const [error, setError] = useState("");

  // Redirect logged-out visitors from public donation details
  useEffect(() => {
    if (!isDashboard && !sessionLoading && !session?.user) {
      const callbackURL = encodeURIComponent(pathname);
      router.replace(`/login?callbackURL=${callbackURL}`);
    }
  }, [isDashboard, sessionLoading, session, pathname, router]);

  const fetchRequest = useCallback(async () => {
    if (!id || !API_URL || sessionLoading) return;

    // Public donation details require authentication
    if (!isDashboard && !session?.user) return;

    setLoading(true);
    setError("");

    try {
      const result = await apiRequest(`/api/donations/${id}`);
      setRequest(result.data);
    } catch (err) {
      setError(err.message || "Failed to load donation request.");
    } finally {
      setLoading(false);
    }
  }, [id, sessionLoading, session, isDashboard]);

  useEffect(() => {
    fetchRequest();
  }, [fetchRequest]);

  useEffect(() => {
    if (sessionLoading) return;

    if (!session?.user) {
      setCurrentUser(null);
      setProfileLoading(false);
      return;
    }

    let cancelled = false;

    const fetchCurrentUser = async () => {
      setProfileLoading(true);

      try {
        const result = await apiRequest("/api/users/me");

        if (!cancelled) {
          setCurrentUser(result.data);
        }
      } catch {
        if (!cancelled) {
          setCurrentUser(null);
        }
      } finally {
        if (!cancelled) {
          setProfileLoading(false);
        }
      }
    };

    fetchCurrentUser();

    return () => {
      cancelled = true;
    };
  }, [session, sessionLoading]);

  const handleAcceptRequest = async () => {
    if (accepting) return;

    setAccepting(true);

    try {
      const result = await apiRequest(`/api/donations/${id}/accept`, {
        method: "PATCH",
      });

      toast.success(
        result.message || "Donation request accepted successfully.",
      );

      setShowAcceptDialog(false);
      await fetchRequest();
    } catch (err) {
      toast.error(err.message || "Unable to accept this request.");
    } finally {
      setAccepting(false);
    }
  };

  // Wait for authentication before rendering public donation details
  if (!isDashboard && (sessionLoading || !session?.user)) {
    return null;
  }

  if (loading) {
    return (
      <div className="mx-auto max-w-5xl space-y-5">
        <div className="h-5 w-36 animate-pulse rounded bg-surface-secondary" />
        <div className="h-52 animate-pulse rounded-2xl bg-surface-secondary" />
        <div className="h-72 animate-pulse rounded-2xl bg-surface-secondary" />
      </div>
    );
  }

  if (error || !request) {
    return (
      <div className="mx-auto max-w-xl rounded-2xl border border-border bg-surface p-10 text-center shadow-sm">
        <AlertCircle size={32} className="mx-auto text-brand" />

        <h2 className="mt-4 text-xl font-bold text-foreground">
          Request not available
        </h2>

        <p className="mt-2 text-sm text-muted">
          {error || "We couldn't find this donation request."}
        </p>

        <button
          onClick={fetchRequest}
          className="btn-primary mx-auto mt-6 h-10 rounded-xl px-5 text-sm"
        >
          <RefreshCw size={15} />
          Try Again
        </button>
      </div>
    );
  }

  const status = request.status || "pending";
  const isOwnRequest =
    currentUser && String(currentUser._id) === String(request.requesterId);

  const canAccept =
    currentUser?.role === "donor" &&
    currentUser?.status === "active" &&
    !isOwnRequest &&
    status === "pending";

  return (
    <div className="mx-auto w-full max-w-5xl">
      <Link
        href={backLink}
        className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-muted transition hover:text-brand"
      >
        <ArrowLeft size={16} />
        Back to Blood Requests
      </Link>

      {/* Request Hero */}
      <section className="relative overflow-hidden rounded-2xl border border-border bg-surface shadow-card">
        <div className="absolute inset-x-0 top-0 h-1 bg-brand" />

        <div className="flex flex-col gap-6 p-6 sm:p-8 md:flex-row md:items-center md:justify-between">
          <div className="min-w-0">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand">
              BLOODLINE · EVERY DROP MATTERS
            </p>

            <h1 className="mt-4 text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
              Someone needs your help.
            </h1>

            <p className="mt-2 text-sm leading-6 text-muted">
              Your one decision could make a life-saving difference.
            </p>

            <div className="mt-6">
              <p className="text-xs font-semibold text-muted">
                Blood needed for
              </p>

              <h2 className="mt-1 text-xl font-bold text-foreground">
                {request.recipientName}
              </h2>

              <p className="mt-2 flex items-center gap-1.5 text-sm text-foreground-secondary">
                <MapPin size={15} className="text-brand" />
                {[request.recipientUpazila, request.recipientDistrict]
                  .filter(Boolean)
                  .join(", ")}
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-4 rounded-2xl bg-brand-soft p-5 md:min-w-44 md:flex-col md:items-center md:justify-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand text-white">
              <Droplet size={30} fill="currentColor" />
            </div>

            <div className="md:text-center">
              <p className="text-xs font-semibold text-muted">Blood Group</p>
              <p className="mt-1 text-3xl font-extrabold text-brand">
                {request.bloodGroup}
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-border bg-background/70 px-6 py-3.5 sm:px-8">
          <span className="text-xs font-medium text-muted">
            Donation request status
          </span>

          <span
            className={`rounded-full border px-3 py-1 text-xs font-bold capitalize ${
              statusStyles[status] || "border-border bg-surface text-muted"
            }`}
          >
            {status === "inprogress" ? "In Progress" : status}
          </span>
        </div>
      </section>

      {/* Main Content */}
      <div className="mt-6 grid items-start gap-6 lg:grid-cols-[1fr_320px]">
        <div className="space-y-6">
          {/* Recipient Information */}
          <section className="rounded-2xl border border-border bg-surface p-5 sm:p-6">
            <h3 className="text-base font-bold text-foreground">
              Request Information
            </h3>

            <div className="mt-3 grid gap-x-8 divide-y divide-border sm:grid-cols-2 sm:divide-y-0">
              <DetailItem
                icon={MapPin}
                label="District"
                value={request.recipientDistrict}
              />

              <DetailItem
                icon={MapPin}
                label="Upazila"
                value={request.recipientUpazila}
              />

              <DetailItem
                icon={Hospital}
                label="Hospital Name"
                value={request.hospitalName}
              />

              <DetailItem
                icon={MapPin}
                label="Full Address"
                value={request.fullAddress}
              />
            </div>
          </section>

          {/* Donation Schedule */}
          <section className="rounded-2xl border border-border bg-surface p-5 sm:p-6">
            <h3 className="text-base font-bold text-foreground">
              Donation Schedule
            </h3>

            <div className="mt-3 grid gap-x-8 divide-y divide-border sm:grid-cols-2 sm:divide-y-0">
              <DetailItem
                icon={CalendarDays}
                label="Donation Date"
                value={formatDate(request.donationDate)}
              />

              <DetailItem
                icon={Clock3}
                label="Donation Time"
                value={request.donationTime}
              />
            </div>
          </section>

          {/* Requester Information */}
          <section className="rounded-2xl border border-border bg-surface p-5 sm:p-6">
            <h3 className="text-base font-bold text-foreground">
              Requester Information
            </h3>

            <div className="mt-3 grid gap-x-8 divide-y divide-border sm:grid-cols-2 sm:divide-y-0">
              <DetailItem
                icon={UserRound}
                label="Requester Name"
                value={request.requesterName}
              />

              <DetailItem
                icon={Mail}
                label="Requester Email"
                value={request.requesterEmail}
              />
            </div>
          </section>

          {/* Request Message */}
          {request.requestMessage && (
            <section className="rounded-2xl border border-border bg-surface p-5 sm:p-6">
              <h3 className="flex items-center gap-2 text-base font-bold text-foreground">
                <MessageSquare size={17} className="text-brand" />
                Why blood is needed
              </h3>

              <p className="mt-3 rounded-xl bg-background p-4 text-sm leading-7 text-foreground-secondary">
                {request.requestMessage}
              </p>
            </section>
          )}
        </div>

        {/* Application / Acceptance Panel */}
        <aside className="lg:sticky lg:top-6">
          <section className="overflow-hidden rounded-2xl border border-border bg-surface shadow-sm">
            <div className="border-b border-border bg-brand-soft p-5">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand text-white">
                <HeartHandshake size={23} />
              </div>

              <h3 className="mt-4 text-lg font-bold text-foreground">
                Ready to save a life?
              </h3>

              <p className="mt-1 text-sm leading-6 text-muted">
                Accept this request to become the donor for this patient.
              </p>
            </div>

            <div className="space-y-4 p-5">
              {sessionLoading || profileLoading ? (
                <div className="rounded-xl bg-background p-4 text-center text-sm text-muted">
                  Checking your account...
                </div>
              ) : !session?.user ? (
                <>
                  <p className="text-sm leading-6 text-foreground-secondary">
                    Sign in with your donor account to accept this blood
                    donation request.
                  </p>

                  <Link
                    href="/login"
                    className="btn-primary flex h-12 w-full items-center justify-center rounded-xl px-4 text-sm"
                  >
                    Sign in to Apply
                  </Link>

                  <p className="text-center text-xs text-muted">
                    New to BLOODLINE?{" "}
                    <Link
                      href="/register"
                      className="font-bold text-brand hover:underline"
                    >
                      Register as a donor
                    </Link>
                  </p>
                </>
              ) : isOwnRequest ? (
                <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
                  <p className="flex items-center gap-2 text-sm font-bold text-amber-800">
                    <AlertCircle size={17} />
                    Your own request
                  </p>
                  <p className="mt-2 text-xs leading-5 text-amber-700">
                    You cannot accept a donation request that you created.
                  </p>
                </div>
              ) : currentUser?.role !== "donor" ? (
                <div className="rounded-xl border border-border bg-background p-4">
                  <p className="text-sm font-semibold text-foreground">
                    Donor account required
                  </p>
                  <p className="mt-2 text-xs leading-5 text-muted">
                    Only registered donor accounts can accept donation requests.
                  </p>
                </div>
              ) : currentUser?.status !== "active" ? (
                <div className="rounded-xl border border-red-200 bg-red-50 p-4">
                  <p className="text-sm font-semibold text-red-700">
                    Account unavailable
                  </p>
                  <p className="mt-2 text-xs leading-5 text-red-600">
                    Your account must be active to accept a request.
                  </p>
                </div>
              ) : status !== "pending" ? (
                <div className="rounded-xl border border-border bg-background p-4">
                  <p className="flex items-center gap-2 text-sm font-bold text-foreground">
                    <CheckCircle2 size={17} className="text-success" />
                    Request unavailable
                  </p>
                  <p className="mt-2 text-xs leading-5 text-muted">
                    This request has already been accepted or is no longer
                    available.
                  </p>
                </div>
              ) : (
                <>
                  <div className="flex items-start gap-2 text-xs leading-5 text-muted">
                    <ShieldCheck
                      size={16}
                      className="mt-0.5 shrink-0 text-success"
                    />
                    Your acceptance will notify the requester that a donor has
                    been found.
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowAcceptDialog(true)}
                    disabled={accepting}
                    className="btn-primary flex h-12 w-full items-center justify-center rounded-xl px-4 text-sm disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {accepting ? (
                      <RefreshCw size={17} className="animate-spin" />
                    ) : (
                      <HeartHandshake size={18} />
                    )}
                    {accepting ? "Accepting Request..." : "Accept This Request"}
                  </button>

                  <p className="text-center text-xs leading-5 text-muted">
                    Please accept only if you are genuinely available to donate.
                  </p>
                </>
              )}
            </div>
          </section>
        </aside>
      </div>
      <ConfirmDialog
        open={showAcceptDialog}
        title="Accept Donation Request?"
        description="Are you sure you want to accept this blood donation request? By confirming, you agree to donate blood to this recipient."
        confirmLabel="Accept Request"
        variant="default"
        isLoading={accepting}
        onConfirm={handleAcceptRequest}
        onCancel={() => setShowAcceptDialog(false)}
      />
    </div>
  );
}
