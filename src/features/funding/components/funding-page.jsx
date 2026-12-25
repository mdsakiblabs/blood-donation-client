"use client";

import { useState } from "react";
import {
  ArrowRight,
  Heart,
  LoaderCircle,
  ShieldCheck,
  Wallet,
} from "lucide-react";
import { toast } from "sonner";

import { apiRequest } from "@/services/api-client";
import FundingHistory from "./funding-history";

const amounts = [100, 200, 500, 1000, 2000];

export default function FundingPage() {
  const [amount, setAmount] = useState("500");
  const [currency, setCurrency] = useState("BDT");
  const [loading, setLoading] = useState(false);

  const handleFunding = async (event) => {
    event.preventDefault();

    const numericAmount = Number(amount);

    if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
      toast.error("Please enter a valid funding amount.");
      return;
    }

    if (!Number.isInteger(numericAmount * 100)) {
      toast.error("Amount can have a maximum of two decimal places.");
      return;
    }

    try {
      setLoading(true);

      const result = await apiRequest("/api/funding/create-checkout-session", {
        method: "POST",
        body: JSON.stringify({
          amount: numericAmount,
          currency,
        }),
      });

      if (!result.data?.checkoutUrl) {
        throw new Error("Unable to create the payment session.");
      }

      window.location.assign(result.data.checkoutUrl);
    } catch (error) {
      toast.error(error.message || "Failed to initiate funding.");
      setLoading(false);
    }
  };

  return (
    <div className="space-y-10">
      <section>
        <span className="text-xs font-bold uppercase tracking-wider text-brand">
          Make a Difference
        </span>

        <h1 className="mt-2 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Support BLOODLINE
        </h1>

        <p className="mt-2 max-w-2xl text-sm leading-7 text-muted">
          Your contribution helps us maintain and improve a platform that
          connects blood donors with people in need.
        </p>
      </section>

      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        <section className="rounded-2xl border border-border bg-surface p-6 shadow-soft sm:p-8">
          <div className="flex items-center gap-3">
            <div className="flex size-11 items-center justify-center rounded-xl bg-brand-light text-brand">
              <Wallet size={21} />
            </div>

            <div>
              <h2 className="font-bold text-foreground">Make a Contribution</h2>

              <p className="mt-1 text-xs text-muted">
                Choose an amount to support our platform.
              </p>
            </div>
          </div>

          <form onSubmit={handleFunding} className="mt-8 space-y-6">
            <div>
              <label className="mb-3 block text-sm font-semibold text-foreground">
                Select Amount
              </label>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {amounts.map((value) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setAmount(String(value))}
                    className={`rounded-xl border px-4 py-3 text-sm font-bold transition ${
                      amount === String(value)
                        ? "border-brand bg-brand-light text-brand"
                        : "border-border bg-surface text-foreground-secondary hover:border-brand/40"
                    }`}
                  >
                    {currency === "BDT" ? "৳" : "$"}
                    {value.toLocaleString("en-US")}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label
                htmlFor="funding-amount"
                className="mb-2 block text-sm font-semibold text-foreground"
              >
                Custom Amount
              </label>

              <input
                id="funding-amount"
                type="number"
                min="0.01"
                step="0.01"
                required
                value={amount}
                onChange={(event) => setAmount(event.target.value)}
                placeholder="Enter amount"
                className="form-input w-full"
              />
            </div>

            <div>
              <label
                htmlFor="funding-currency"
                className="mb-2 block text-sm font-semibold text-foreground"
              >
                Currency
              </label>

              <select
                id="funding-currency"
                value={currency}
                onChange={(event) => setCurrency(event.target.value)}
                className="form-input w-full"
              >
                <option value="BDT">BDT — Bangladeshi Taka (৳)</option>
                <option value="USD">USD — US Dollar ($)</option>
              </select>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full rounded-xl px-5 py-3.5 text-sm disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? (
                <>
                  <LoaderCircle size={17} className="animate-spin" />
                  Redirecting to Checkout...
                </>
              ) : (
                <>
                  Continue to Payment
                  <ArrowRight size={17} />
                </>
              )}
            </button>
          </form>
        </section>

        <aside className="space-y-5">
          <div className="rounded-2xl bg-[#20212a] p-6 text-white">
            <div className="flex size-12 items-center justify-center rounded-xl bg-white/10 text-[#f18ba5]">
              <Heart size={23} />
            </div>

            <h2 className="mt-5 text-lg font-bold">
              Every Contribution Counts
            </h2>

            <p className="mt-2 text-sm leading-7 text-white/65">
              Your support helps keep our blood donation community accessible
              and running smoothly.
            </p>

            <div className="mt-6 flex items-center gap-2 border-t border-white/10 pt-5 text-xs font-medium text-white/70">
              <ShieldCheck size={16} className="text-emerald-400" />
              Secure payment powered by Stripe
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-surface p-5">
            <p className="text-sm font-bold text-foreground">
              Your Contribution
            </p>

            <div className="mt-3 flex items-baseline gap-2">
              <span className="text-3xl font-bold text-brand">
                {currency === "BDT" ? "৳" : "$"}
                {Number(amount || 0).toLocaleString("en-US", {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}
              </span>

              <span className="text-xs font-medium text-muted">{currency}</span>
            </div>

            <p className="mt-2 text-xs leading-5 text-muted">
              You will complete your payment securely on Stripe.
            </p>
          </div>
        </aside>
      </div>

      <FundingHistory />
    </div>
  );
}
