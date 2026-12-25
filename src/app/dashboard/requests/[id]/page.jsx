import { Suspense } from "react";
import DonationRequestDetails from "@/features/donations/components/donation-request-details";

export const metadata = {
  title: "Request Details | BLOODLINE",
  description: "View your blood donation request details.",
};

export default function DashboardRequestDetailsPage() {
  return (
    <div className="px-4 py-8 sm:px-6 lg:px-8">
      <Suspense fallback={<div className="min-h-[400px]" />}>
        <DonationRequestDetails />
      </Suspense>
    </div>
  );
}
