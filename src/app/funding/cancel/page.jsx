import Link from "next/link";
import { ArrowLeft, CreditCard, XCircle } from "lucide-react";

export const metadata = {
  title: "Payment Cancelled",
};

export default function FundingCancelPage() {
  return (
    <main className="flex min-h-[75vh] items-center justify-center px-5 py-16">
      <section className="w-full max-w-lg rounded-2xl border border-border bg-surface p-8 text-center shadow-soft sm:p-10">
        <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-red-50 text-red-500">
          <XCircle size={34} />
        </div>

        <h1 className="mt-6 text-2xl font-bold text-foreground">
          Payment Cancelled
        </h1>

        <p className="mt-3 text-sm leading-7 text-muted">
          Your payment was cancelled or you left the checkout process. No
          contribution has been recorded from this attempt.
        </p>

        <Link
          href="/dashboard/funding"
          className="btn-primary mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm"
        >
          <CreditCard size={17} />
          Try Again
        </Link>

        <Link
          href="/"
          className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-muted transition hover:text-brand"
        >
          <ArrowLeft size={15} />
          Back to Homepage
        </Link>
      </section>
    </main>
  );
}
