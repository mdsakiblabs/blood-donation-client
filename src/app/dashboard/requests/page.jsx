import DonationRequestsRouter from "@/features/donations/components/donation-requests-router";

export const metadata = {
  title: "Donation Requests | BLOODLINE",
  description: "View and manage blood donation requests.",
};

export default function DonationRequestsPage() {
  return <DonationRequestsRouter />;
}
