import Link from "next/link";
import { ArrowLeft, UserPlus } from "lucide-react";

import BrandLogo from "@/components/shared/brand-logo";
import RegisterForm from "@/features/auth/components/register-form";

export const metadata = {
  title: "Create Account | BLOODLINE",
  description: "Join BLOODLINE and become a blood donor.",
};

export default function RegisterPage() {
  return (
    <div>
      <div className="mb-10 flex justify-center">
        <BrandLogo />
      </div>

      <div className="rounded-3xl border border-border bg-white p-6 shadow-[0_12px_40px_rgba(32,33,42,0.06)] sm:p-9">
        <div className="mb-8 text-center">
          <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-brand-light text-brand">
            <UserPlus size={27} />
          </div>

          <h1 className="mt-5 text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
            Join BLOODLINE
          </h1>

          <p className="mt-2 text-sm leading-6 text-muted">
            Create an account and become someone&apos;s lifesaver.
          </p>
        </div>

        <RegisterForm />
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
