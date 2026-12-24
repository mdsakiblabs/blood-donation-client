import DonorsList from "@/features/donors/components/donors-list";

export const metadata = {
  title: "Find Blood Donors | BLOODLINE",
  description:
    "Find active blood donors by blood group and location. Every drop matters.",
};

export default function DonorsPage() {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <DonorsList />
    </div>
  );
}
