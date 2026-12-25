"use client";

import { Suspense } from "react";
import { LoaderCircle } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import MyDonationRequests from "./my-donation-requests";
import AllDonationRequests from "./all-donation-requests";

function DonationRequestsContent() {
  const { data: session, isPending } = authClient.useSession();

  if (isPending) {
    return (
      <div className="flex min-h-80 items-center justify-center">
        <LoaderCircle size={28} className="animate-spin text-brand" />
      </div>
    );
  }

  const role = session?.user?.role || "donor";

  if (role === "admin" || role === "volunteer") {
    return <AllDonationRequests role={role} />;
  }

  return <MyDonationRequests />;
}

export default function DonationRequestsRouter() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-80 items-center justify-center">
          <LoaderCircle size={28} className="animate-spin text-brand" />
        </div>
      }
    >
      <DonationRequestsContent />
    </Suspense>
  );
}
