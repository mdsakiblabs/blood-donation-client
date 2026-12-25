import { Suspense } from "react";
import DonationRequestDetails from "@/features/donations/components/donation-request-details";

export default function PublicRequestDetailsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <DonationRequestDetails />
    </Suspense>
  );
}
