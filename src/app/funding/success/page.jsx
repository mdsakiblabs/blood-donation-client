import Link from "next/link";
import { CheckCircle2, Clock3, Heart } from "lucide-react";

export const metadata = {
  title: "Payment Submitted",
};

export default function FundingSuccessPage() {
  return (
    <main className="flex min-h-[75vh] items-center justify-center px-5 py-16">
      <section className="w-full max-w-lg rounded-2xl border border-border bg-surface p-8 text-center shadow-soft sm:p-10">
        <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
          <CheckCircle2 size={34} />
        </div>

        <h1 className="mt-6 text-2xl font-bold text-foreground">
          Thank You for Your Contribution!
        </h1>

        <p className="mt-3 text-sm leading-7 text-muted">
          Your payment process has been completed on Stripe. We are waiting for
          payment confirmation from our payment provider.
        </p>

        <div className="mt-6 flex items-start gap-3 rounded-xl bg-brand-light p-4 text-left">
          <Clock3 size={20} className="mt-0.5 shrink-0 text-brand" />
          <p className="text-xs leading-6 text-foreground-secondary">
            Your contribution history will update after Stripe confirms the
            payment through its webhook.
          </p>
        </div>

        <Link
          href="/dashboard/funding"
          className="btn-primary mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm"
        >
          <Heart size={17} />
          View Funding History
        </Link>

        <Link
          href="/"
          className="mt-4 inline-block text-sm font-semibold text-muted transition hover:text-brand"
        >
          Back to Homepage
        </Link>
      </section>
    </main>
  );
}
