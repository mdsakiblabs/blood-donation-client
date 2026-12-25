"use client";

import { authClient } from "@/lib/auth-client";
import FundingPage from "./funding-page";
import AllFunding from "./all-funding";
import { LoaderCircle, ShieldAlert } from "lucide-react";

export default function FundingPageRouter() {
  const { data: session, isPending } = authClient.useSession();

  const role = session?.user?.role || "donor";

  if (isPending) {
    return (
      <div className="flex min-h-64 items-center justify-center gap-3 text-sm text-muted">
        <LoaderCircle size={20} className="animate-spin text-brand" />
        Loading funding page...
      </div>
    );
  }

  if (role === "admin") {
    return <AllFunding />;
  }

  if (role === "donor") {
    return <FundingPage />;
  }

  return (
    <div className="flex min-h-64 flex-col items-center justify-center text-center">
      <div className="flex size-14 items-center justify-center rounded-2xl bg-red-500/10 text-red-500">
        <ShieldAlert size={26} />
      </div>

      <h2 className="mt-4 text-lg font-bold text-foreground">
        Access Restricted
      </h2>

      <p className="mt-2 max-w-sm text-sm text-muted">
        You do not have permission to access the funding page.
      </p>
    </div>
  );
}
