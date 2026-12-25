"use client";

import { useCallback, useEffect, useState } from "react";
import {
  RefreshCw,
  LoaderCircle,
  Wallet,
  Users,
  TrendingUp,
  CalendarDays,
  Receipt,
} from "lucide-react";
import { apiRequest } from "@/services/api-client";

const formatAmount = (amount, currency) => {
  const symbol = currency === "BDT" ? "৳" : "$";

  return `${symbol}${Number(amount).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
};

const formatDate = (date) =>
  new Date(date).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

export default function AllFunding() {
  const [fundings, setFundings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retry, setRetry] = useState(0);

  const fetchFundings = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const result = await apiRequest("/api/funding/all");

      setFundings(result.data || []);
    } catch (err) {
      setError(err.message || "Failed to load funding records.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchFundings();
  }, [fetchFundings, retry]);

  const totalFundings = fundings.length;

  const currencyTotals = fundings.reduce((totals, funding) => {
    const currency = funding.currency || "BDT";
    totals[currency] = (totals[currency] || 0) + Number(funding.amount || 0);
    return totals;
  }, {});

  return (
    <div className="space-y-8">
      <section>
        <span className="text-xs font-bold uppercase tracking-wider text-brand">
          Financial Overview
        </span>

        <h1 className="mt-2 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          All Funding
        </h1>

        <p className="mt-2 text-sm leading-7 text-muted">
          Monitor platform contributions and review successful payments from
          donors.
        </p>
      </section>

      <section className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-border bg-surface p-5 shadow-soft">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-muted">
              Total Contributions
            </p>
            <div className="flex size-10 items-center justify-center rounded-xl bg-brand-light text-brand">
              <Receipt size={19} />
            </div>
          </div>

          <p className="mt-4 text-2xl font-bold text-foreground">
            {loading ? "—" : totalFundings.toLocaleString("en-US")}
          </p>
        </div>

        <div className="rounded-2xl border border-border bg-surface p-5 shadow-soft">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-muted">Total Amount</p>
            <div className="flex size-10 items-center justify-center rounded-xl bg-brand-light text-brand">
              <Wallet size={19} />
            </div>
          </div>

          {loading ? (
            <p className="mt-4 text-2xl font-bold text-foreground">—</p>
          ) : Object.keys(currencyTotals).length ? (
            <div className="mt-3 space-y-1">
              {Object.entries(currencyTotals).map(([currency, total]) => (
                <p key={currency} className="text-lg font-bold text-foreground">
                  {formatAmount(total, currency)}
                  <span className="ml-2 text-xs font-medium text-muted">
                    {currency}
                  </span>
                </p>
              ))}
            </div>
          ) : (
            <p className="mt-4 text-2xl font-bold text-foreground">৳0.00</p>
          )}
        </div>
      </section>

      <section className="overflow-hidden rounded-2xl border border-border bg-surface shadow-soft">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border p-5 sm:px-6">
          <div>
            <h2 className="font-bold text-foreground">Funding Transactions</h2>
            <p className="mt-1 text-xs text-muted">
              All successfully completed payments
            </p>
          </div>

          <button
            type="button"
            onClick={() => setRetry((current) => current + 1)}
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-xs font-semibold text-foreground-secondary transition hover:border-brand/40 hover:text-brand disabled:opacity-50"
          >
            <RefreshCw size={14} className={loading ? "animate-spin" : ""} />
            Refresh
          </button>
        </div>

        {loading ? (
          <div className="flex min-h-64 items-center justify-center gap-3 text-sm text-muted">
            <LoaderCircle size={20} className="animate-spin text-brand" />
            Loading funding records...
          </div>
        ) : error ? (
          <div className="flex min-h-64 flex-col items-center justify-center px-5 text-center">
            <p className="text-sm font-medium text-red-500">{error}</p>
            <button
              type="button"
              onClick={() => setRetry((current) => current + 1)}
              className="mt-4 rounded-lg bg-brand px-4 py-2 text-xs font-semibold text-white"
            >
              Try Again
            </button>
          </div>
        ) : fundings.length === 0 ? (
          <div className="flex min-h-64 flex-col items-center justify-center px-5 text-center">
            <div className="flex size-14 items-center justify-center rounded-2xl bg-brand-light text-brand">
              <Wallet size={25} />
            </div>
            <h3 className="mt-4 font-bold text-foreground">No Funding Yet</h3>
            <p className="mt-2 max-w-sm text-sm text-muted">
              Successful donor contributions will appear here.
            </p>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[850px] text-left text-sm">
                <thead className="bg-background text-xs uppercase tracking-wider text-muted">
                  <tr>
                    <th className="px-6 py-4 font-semibold">Donor</th>
                    <th className="px-6 py-4 font-semibold">Amount</th>
                    <th className="px-6 py-4 font-semibold">Payment Date</th>
                    <th className="px-6 py-4 font-semibold">Transaction ID</th>
                    <th className="px-6 py-4 font-semibold">Status</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-border">
                  {fundings.map((funding) => (
                    <tr
                      key={funding._id || funding.stripeSessionId}
                      className="transition hover:bg-background/60"
                    >
                      <td className="px-6 py-4">
                        <p className="font-semibold text-foreground">
                          {funding.donorName}
                        </p>
                        <p className="mt-1 text-xs text-muted">
                          {funding.donorEmail}
                        </p>
                      </td>

                      <td className="px-6 py-4 font-bold text-foreground">
                        {formatAmount(funding.amount, funding.currency)}
                        <span className="ml-1 text-xs font-medium text-muted">
                          {funding.currency}
                        </span>
                      </td>

                      <td className="px-6 py-4 text-foreground-secondary">
                        {formatDate(funding.createdAt)}
                      </td>

                      <td className="px-6 py-4">
                        <span
                          className="font-mono text-xs text-muted"
                          title={funding.stripeSessionId}
                        >
                          {funding.stripeSessionId?.slice(0, 20) || "—"}...
                        </span>
                      </td>

                      <td className="px-6 py-4">
                        <span className="inline-flex rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-600">
                          {funding.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="border-t border-border px-6 py-4">
              <p className="text-xs text-muted">
                Showing {fundings.length} successful funding transactions
              </p>
            </div>
          </>
        )}
      </section>
    </div>
  );
}
