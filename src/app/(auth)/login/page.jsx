import { Suspense } from "react";
import Link from "next/link";
import { ArrowLeft, HeartHandshake } from "lucide-react";

import BrandLogo from "@/components/shared/brand-logo";
import LoginForm from "@/features/auth/components/login-form";

export const metadata = {
  title: "Sign In | BLOODLINE",
  description: "Sign in to your BLOODLINE account.",
};

export default function LoginPage() {
  return (
    <div>
      <div className="mb-10 flex justify-center">
        <BrandLogo />
      </div>

      <div className="rounded-3xl border border-border bg-white p-6 shadow-[0_12px_40px_rgba(32,33,42,0.06)] sm:p-9">
        <div className="mb-8 text-center">
          <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-brand-light text-brand">
            <HeartHandshake size={27} />
          </div>

          <h1 className="mt-5 text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
            Welcome back
          </h1>

          <p className="mt-2 text-sm leading-6 text-muted">
            Sign in to continue making a difference.
          </p>
        </div>

        <Suspense
          fallback={
            <div className="py-10 text-center text-sm text-muted">
              Loading login form...
            </div>
          }
        >
          <LoginForm />
        </Suspense>
      </div>

      <div className="mt-6 text-center">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-muted transition hover:text-brand"
        >
          <ArrowLeft size={15} />
          Back to homepage
        </Link>
      </div>
    </div>
  );
}
