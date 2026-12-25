"use client";

import { useCallback, useEffect, useState } from "react";
import {
  UserRound,
  Mail,
  MapPin,
  Droplet,
  Save,
  RefreshCw,
} from "lucide-react";
import { toast } from "sonner";
import { apiRequest } from "@/services/api-client";

const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

const initialForm = {
  name: "",
  image: "",
  bloodGroup: "",
  district: "",
  upazila: "",
};

export default function MyProfile() {
  const [profile, setProfile] = useState(null);
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const fetchProfile = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const result = await apiRequest("/api/users/me");
      const user = result.data;

      setProfile(user);
      setForm({
        name: user.name || "",
        image: user.image || "",
        bloodGroup: user.bloodGroup || "",
        district: user.district || "",
        upazila: user.upazila || "",
      });
    } catch (err) {
      setError(err.message || "Failed to load your profile.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProfile();
  }, [fetchProfile]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    try {
      const updateData = { ...form };

     
      if (!updateData.image.trim()) {
        delete updateData.image;
      }

      const result = await apiRequest("/api/users/me", {
        method: "PATCH",
        body: JSON.stringify(updateData),
      });

      const updatedUser = result.data;

      setProfile((prev) => ({ ...prev, ...updatedUser }));
      setForm({
        name: updatedUser.name || "",
        image: updatedUser.image || "",
        bloodGroup: updatedUser.bloodGroup || "",
        district: updatedUser.district || "",
        upazila: updatedUser.upazila || "",
      });

      toast.success("Profile updated successfully.");
    } catch (err) {
      toast.error(err.message || "Failed to update profile.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="space-y-5">
        <div className="h-8 w-48 animate-pulse rounded-lg bg-surface-secondary" />
        <div className="h-80 animate-pulse rounded-2xl border border-border bg-surface" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-2xl border border-border bg-surface p-8 text-center">
        <p className="mb-4 text-sm text-danger">{error}</p>
        <button
          onClick={fetchProfile}
          className="btn-primary mx-auto h-10 rounded-xl px-5 text-sm"
        >
          <RefreshCw size={15} />
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-4xl space-y-7">
      <div>
        <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-brand">
          Account Settings
        </p>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          My Profile
        </h1>
        <p className="mt-2 text-sm text-muted">
          Manage your personal information and donor details.
        </p>
      </div>

      <div className="overflow-hidden rounded-2xl border border-border bg-surface shadow-sm">
        <div className="flex flex-col gap-4 border-b border-border p-6 sm:flex-row sm:items-center">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-full bg-brand-light text-brand">
            {form.image ? (
              <img
                src={form.image}
                alt={form.name}
                className="h-full w-full object-cover"
              />
            ) : (
              <UserRound size={30} />
            )}
          </div>

          <div className="min-w-0">
            <h2 className="truncate text-lg font-bold text-foreground">
              {profile?.name || "Your Name"}
            </h2>
            <p className="mt-1 text-sm text-muted">{profile?.email}</p>
            <span className="mt-2 inline-flex rounded-full bg-brand-light px-3 py-1 text-xs font-semibold capitalize text-brand">
              {profile?.role || "Donor"}
            </span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 p-6">
          <div>
            <h3 className="text-base font-bold text-foreground">
              Personal Information
            </h3>
            <p className="mt-1 text-xs text-muted">
              Update the information associated with your account.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="name"
                className="mb-2 block text-sm font-semibold text-foreground"
              >
                Full Name
              </label>
              <input
                id="name"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                maxLength={100}
                className="h-12 w-full rounded-xl border border-border bg-background px-4 text-sm outline-none transition focus:border-brand"
                placeholder="Your full name"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-semibold text-foreground"
              >
                Email Address
              </label>
              <div className="relative">
                <Mail
                  size={16}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-muted"
                />
                <input
                  id="email"
                  value={profile?.email || ""}
                  disabled
                  className="h-12 w-full cursor-not-allowed rounded-xl border border-border bg-surface-secondary pl-11 pr-4 text-sm text-muted"
                />
              </div>
              <p className="mt-1.5 text-xs text-muted">
                Email address cannot be changed here.
              </p>
            </div>

            <div>
              <label
                htmlFor="bloodGroup"
                className="mb-2 block text-sm font-semibold text-foreground"
              >
                Blood Group
              </label>
              <div className="relative">
                <Droplet
                  size={16}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-brand"
                />
                <select
                  id="bloodGroup"
                  name="bloodGroup"
                  value={form.bloodGroup}
                  onChange={handleChange}
                  required
                  className="h-12 w-full appearance-none rounded-xl border border-border bg-background pl-11 pr-4 text-sm outline-none transition focus:border-brand"
                >
                  <option value="">Select blood group</option>
                  {BLOOD_GROUPS.map((group) => (
                    <option key={group} value={group}>
                      {group}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="image"
                className="mb-2 block text-sm font-semibold text-foreground"
              >
                Profile Image URL
              </label>
              <input
                id="image"
                name="image"
                type="url"
                value={form.image}
                onChange={handleChange}
                className="h-12 w-full rounded-xl border border-border bg-background px-4 text-sm outline-none transition focus:border-brand"
                placeholder="https://example.com/image.jpg"
              />
            </div>

            <div>
              <label
                htmlFor="district"
                className="mb-2 block text-sm font-semibold text-foreground"
              >
                District
              </label>
              <div className="relative">
                <MapPin
                  size={16}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-muted"
                />
                <input
                  id="district"
                  name="district"
                  value={form.district}
                  onChange={handleChange}
                  required
                  className="h-12 w-full rounded-xl border border-border bg-background pl-11 pr-4 text-sm outline-none transition focus:border-brand"
                  placeholder="Your district"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="upazila"
                className="mb-2 block text-sm font-semibold text-foreground"
              >
                Upazila
              </label>
              <div className="relative">
                <MapPin
                  size={16}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-muted"
                />
                <input
                  id="upazila"
                  name="upazila"
                  value={form.upazila}
                  onChange={handleChange}
                  required
                  className="h-12 w-full rounded-xl border border-border bg-background pl-11 pr-4 text-sm outline-none transition focus:border-brand"
                  placeholder="Your upazila"
                />
              </div>
            </div>
          </div>

          <div className="flex justify-end border-t border-border pt-5">
            <button
              type="submit"
              disabled={saving}
              className="btn-primary h-11 rounded-xl px-6 text-sm disabled:cursor-not-allowed disabled:opacity-60"
            >
              {saving ? (
                <RefreshCw size={16} className="animate-spin" />
              ) : (
                <Save size={16} />
              )}
              {saving ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
