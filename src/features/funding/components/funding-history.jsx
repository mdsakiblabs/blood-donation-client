"use client";

import { useCallback, useEffect, useState } from "react";
import { Clock, RefreshCw, Wallet, CheckCircle2 } from "lucide-react";

import { apiRequest } from "@/services/api-client";

const formatDate = (date) => {
  if (!date) return "—";

  return new Date(date).toLocaleDateString("en-BD", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

const formatAmount = (amount, currency) => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: currency || "BDT",
  }).format(amount || 0);
};

export default function FundingHistory() {
  const [fundings, setFundings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchFundings = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const result = await apiRequest("/api/funding/my");

      setFundings(Array.isArray(result.data) ? result.data : []);
    } catch (err) {
      setError(err.message || "Failed to load funding history.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchFundings();
  }, [fetchFundings]);

  const totalFunded = fundings.reduce(
    (total, funding) => total + (Number(funding.amount) || 0),
    0,
  );

  if (loading) {
    return (
      <section className="space-y-5">
        <div className="h-8 w-48 animate-pulse rounded-lg bg-surface-secondary" />
        <div className="h-28 animate-pulse rounded-2xl bg-surface-secondary" />
        <div className="h-64 animate-pulse rounded-2xl bg-surface-secondary" />
      </section>
    );
  }

  if (error) {
    return (
      <section className="rounded-2xl border border-border bg-surface p-8 text-center shadow-soft">
        <p className="font-semibold text-danger">
          Unable to load funding history
        </p>

        <p className="mt-2 text-sm text-muted">{error}</p>

        <button
          type="button"
          onClick={fetchFundings}
          className="btn-primary mt-5 rounded-lg px-4 py-2.5 text-sm"
        >
          <RefreshCw size={15} />
          Try Again
        </button>
      </section>
    );
  }

  return (
    <section className="space-y-5">
      <div>
        <h2 className="text-xl font-bold text-foreground">Funding History</h2>

        <p className="mt-1 text-sm text-muted">
          View your previous contributions to BLOODLINE.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-border bg-surface p-5 shadow-soft">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-xl bg-brand-light text-brand">
              <Wallet size={19} />
            </div>

            <p className="text-sm font-medium text-muted">
              Total Contributions
            </p>
          </div>

          <p className="mt-4 text-2xl font-bold text-foreground">
            {fundings.length}
          </p>
        </div>

        <div className="rounded-2xl border border-border bg-surface p-5 shadow-soft">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
              <CheckCircle2 size={19} />
            </div>

            <p className="text-sm font-medium text-muted">Total Funded</p>
          </div>

          <p className="mt-4 text-2xl font-bold text-foreground">
            {formatAmount(totalFunded, fundings[0]?.currency || "BDT")}
          </p>

          <p className="mt-1 text-xs text-muted">
            Sum of recorded contributions
          </p>
        </div>
      </div>

      {fundings.length === 0 ? (
        <div className="rounded-2xl border border-border bg-surface px-6 py-14 text-center shadow-soft">
          <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-brand-light text-brand">
            <Wallet size={24} />
          </div>

          <h3 className="mt-5 font-bold text-foreground">
            No funding history yet
          </h3>

          <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-muted">
            Your completed contributions will appear here after successful
            payments.
          </p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-border bg-surface shadow-soft">
          <div className="border-b border-border px-5 py-4">
            <h3 className="font-bold text-foreground">Recent Contributions</h3>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] text-left">
              <thead>
                <tr className="border-b border-border bg-surface-secondary/60">
                  {["Date", "Amount", "Payment Status", "Transaction"].map(
                    (heading) => (
                      <th
                        key={heading}
                        className="px-5 py-4 text-xs font-semibold uppercase tracking-wide text-muted"
                      >
                        {heading}
                      </th>
                    ),
                  )}
                </tr>
              </thead>

              <tbody className="divide-y divide-border">
                {fundings.map((funding) => (
                  <tr
                    key={funding._id}
                    className="transition hover:bg-background/70"
                  >
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                        <Clock size={14} className="text-muted" />
                        {formatDate(funding.createdAt)}
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      <span className="font-bold text-foreground">
                        {formatAmount(funding.amount, funding.currency)}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700">
                        <CheckCircle2 size={13} />
                        Paid
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <span className="text-xs text-muted">
                        {funding.stripeSessionId
                          ? `${funding.stripeSessionId.slice(0, 18)}...`
                          : "—"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </section>
  );
}
