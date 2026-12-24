import CreateDonationForm from "@/features/donations/components/create-donation-form";

export const metadata = {
  title: "Create Donation Request | BLOODLINE",
  description: "Create a blood donation request on BLOODLINE.",
};

export default function CreateDonationRequestPage() {
  return (
    <div className="space-y-6">
      <CreateDonationForm />
    </div>
  );
}
