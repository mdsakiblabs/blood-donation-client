"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, LoaderCircle } from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";
import { apiRequest } from "@/services/api-client";

const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

const initialFormData = {
  recipientName: "",
  recipientDistrict: "",
  recipientUpazila: "",
  hospitalName: "",
  fullAddress: "",
  bloodGroup: "",
  donationDate: "",
  donationTime: "",
  requestMessage: "",
};

const inputClass =
  "mt-2 w-full rounded-xl border border-border bg-white px-4 py-3 text-sm text-foreground outline-none transition placeholder:text-muted focus:border-brand focus:ring-2 focus:ring-brand/10";

const labelClass = "text-sm font-semibold text-foreground";

export default function CreateDonationForm() {
  const router = useRouter();

  const [formData, setFormData] = useState(initialFormData);
  const [submitting, setSubmitting] = useState(false);
  const [minDate, setMinDate] = useState("");

  useEffect(() => {
    setMinDate(new Date().toLocaleDateString("en-CA"));
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (submitting) return;

    try {
      setSubmitting(true);

      const payload = {
        ...formData,
        recipientName: formData.recipientName.trim(),
        recipientDistrict: formData.recipientDistrict.trim(),
        recipientUpazila: formData.recipientUpazila.trim(),
        hospitalName: formData.hospitalName.trim(),
        fullAddress: formData.fullAddress.trim(),
        requestMessage: formData.requestMessage.trim(),
      };

      await apiRequest("/api/donations", {
        method: "POST",
        body: JSON.stringify(payload),
      });

      toast.success("Donation request created successfully!");

      setFormData(initialFormData);
      router.push("/dashboard");
      router.refresh();
    } catch (error) {
      toast.error(error.message || "Failed to create donation request.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl">
      <Link
        href="/dashboard"
        className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-muted transition hover:text-brand lg:hidden"
      >
        <ArrowLeft size={16} />
        Back to Dashboard
      </Link>

      <div className="mb-7">
        <span className="inline-flex rounded-full bg-brand-light px-3 py-1.5 text-xs font-semibold text-brand">
          BLOODLINE · Donation Request
        </span>

        <h1 className="mt-4 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Create a Donation Request
        </h1>

        <p className="mt-2 max-w-2xl text-sm leading-7 text-muted">
          Provide the required information to help connect a blood donor with
          someone who needs it.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-7 rounded-2xl border border-border bg-surface p-5 shadow-soft sm:p-8"
      >
        {/* Recipient Information */}
        <section>
          <h2 className="text-base font-bold text-foreground">
            Recipient Information
          </h2>
          <p className="mt-1 text-sm text-muted">
            Enter the details of the person who needs blood.
          </p>

          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <label className={labelClass}>
              Recipient Name *
              <input
                type="text"
                name="recipientName"
                value={formData.recipientName}
                onChange={handleChange}
                placeholder="Enter recipient's name"
                className={inputClass}
                required
              />
            </label>

            <label className={labelClass}>
              Blood Group *
              <select
                name="bloodGroup"
                value={formData.bloodGroup}
                onChange={handleChange}
                className={inputClass}
                required
              >
                <option value="">Select blood group</option>
                {bloodGroups.map((group) => (
                  <option key={group} value={group}>
                    {group}
                  </option>
                ))}
              </select>
            </label>

            <label className={labelClass}>
              District *
              <input
                type="text"
                name="recipientDistrict"
                value={formData.recipientDistrict}
                onChange={handleChange}
                placeholder="Enter district"
                className={inputClass}
                required
              />
            </label>

            <label className={labelClass}>
              Upazila *
              <input
                type="text"
                name="recipientUpazila"
                value={formData.recipientUpazila}
                onChange={handleChange}
                placeholder="Enter upazila"
                className={inputClass}
                required
              />
            </label>
          </div>
        </section>

        <div className="border-t border-border" />

        {/* Hospital Information */}
        <section>
          <h2 className="text-base font-bold text-foreground">
            Hospital & Location
          </h2>
          <p className="mt-1 text-sm text-muted">
            Where should the donor go to donate blood?
          </p>

          <div className="mt-5 space-y-5">
            <label className={labelClass}>
              Hospital Name *
              <input
                type="text"
                name="hospitalName"
                value={formData.hospitalName}
                onChange={handleChange}
                placeholder="Enter hospital name"
                className={inputClass}
                required
              />
            </label>

            <label className={labelClass}>
              Full Address *
              <textarea
                name="fullAddress"
                value={formData.fullAddress}
                onChange={handleChange}
                placeholder="Enter detailed hospital address"
                rows={3}
                className={`${inputClass} resize-y`}
                required
              />
            </label>
          </div>
        </section>

        <div className="border-t border-border" />

        {/* Donation Schedule */}
        <section>
          <h2 className="text-base font-bold text-foreground">
            Donation Schedule
          </h2>
          <p className="mt-1 text-sm text-muted">
            Select the preferred donation date and time.
          </p>

          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <label className={labelClass}>
              Donation Date *
              <input
                type="date"
                name="donationDate"
                value={formData.donationDate}
                onChange={handleChange}
                min={minDate || undefined}
                className={inputClass}
                required
              />
            </label>

            <label className={labelClass}>
              Donation Time *
              <input
                type="time"
                name="donationTime"
                value={formData.donationTime}
                onChange={handleChange}
                className={inputClass}
                required
              />
            </label>
          </div>
        </section>

        <div className="border-t border-border" />

        {/* Additional Message */}
        <section>
          <h2 className="text-base font-bold text-foreground">
            Additional Information
          </h2>

          <label className={`${labelClass} mt-5 block`}>
            Request Message
            <textarea
              name="requestMessage"
              value={formData.requestMessage}
              onChange={handleChange}
              placeholder="Share any additional information about this request..."
              rows={4}
              className={`${inputClass} resize-y`}
            />
          </label>
        </section>

        {/* Submit */}
        <div className="flex flex-col-reverse gap-3 border-t border-border pt-6 sm:flex-row sm:justify-end">
          <Link
            href="/dashboard"
            className="btn-secondary rounded-xl px-6 py-3 text-sm"
          >
            Cancel
          </Link>

          <button
            type="submit"
            disabled={submitting}
            className="btn-primary rounded-xl px-6 py-3 text-sm disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting ? (
              <>
                <LoaderCircle size={17} className="animate-spin" />
                Submitting...
              </>
            ) : (
              <>
                Submit Request
                <ArrowRight size={17} />
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
