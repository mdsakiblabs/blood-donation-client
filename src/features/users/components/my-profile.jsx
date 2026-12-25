"use client";

import { useCallback, useEffect, useState } from "react";
import {
  UserRound,
  Mail,
  MapPin,
  Droplet,
  Save,
  RefreshCw,
  Camera,
  Pencil,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { apiRequest } from "@/services/api-client";
import { uploadImage } from "@/services/image-upload-service";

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
  const [editing, setEditing] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);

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

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const isDirty =
    form.name !== (profile?.name || "") ||
    form.image !== (profile?.image || "") ||
    form.bloodGroup !== (profile?.bloodGroup || "") ||
    form.district !== (profile?.district || "") ||
    form.upazila !== (profile?.upazila || "");

  const handleImageChange = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setUploadingImage(true);

    try {
      const imageUrl = await uploadImage(file);

      setForm((prev) => ({
        ...prev,
        image: imageUrl,
      }));

      toast.success("Profile image uploaded successfully.");
    } catch (err) {
      toast.error(err.message || "Image upload failed.");
    } finally {
      setUploadingImage(false);
      event.target.value = "";
    }
  };

  const handleCancel = () => {
    setForm({
      name: profile?.name || "",
      image: profile?.image || "",
      bloodGroup: profile?.bloodGroup || "",
      district: profile?.district || "",
      upazila: profile?.upazila || "",
    });

    setEditing(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!editing) {
      setEditing(true);
      return;
    }

    if (!isDirty) {
      handleCancel();
      return;
    }

    if (uploadingImage) {
      toast.error("Please wait for image upload to finish.");
      return;
    }

    setSaving(true);

    try {
      const result = await apiRequest("/api/users/me", {
        method: "PATCH",
        body: JSON.stringify(form),
      });

      const updatedUser = result.data;

      setProfile((prev) => ({
        ...prev,
        ...updatedUser,
      }));

      setForm({
        name: updatedUser.name || "",
        image: updatedUser.image || "",
        bloodGroup: updatedUser.bloodGroup || "",
        district: updatedUser.district || "",
        upazila: updatedUser.upazila || "",
      });

      setEditing(false);
      toast.success("Profile updated successfully.");
    } catch (err) {
      toast.error(err.message || "Failed to update profile.");
    } finally {
      setSaving(false);
    }
  };

  const buttonLabel = !editing
    ? "Edit Profile"
    : isDirty
      ? "Save Changes"
      : "Cancel";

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
                alt={form.name || "Profile image"}
                className="h-full w-full object-cover"
              />
            ) : (
              <UserRound size={30} />
            )}
          </div>

          <div className="min-w-0">
            <h2 className="truncate text-lg font-bold text-foreground">
              {form.name || "Your Name"}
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
              {editing
                ? "Update your information and save your changes."
                : "Your personal information and donor details."}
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
                disabled={!editing || saving}
                required
                maxLength={100}
                className="h-12 w-full rounded-xl border border-border bg-background px-4 text-sm outline-none transition focus:border-brand disabled:cursor-not-allowed disabled:bg-surface-secondary disabled:text-muted"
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
                  disabled={!editing || saving}
                  required
                  className="h-12 w-full appearance-none rounded-xl border border-border bg-background pl-11 pr-4 text-sm outline-none transition focus:border-brand disabled:cursor-not-allowed disabled:bg-surface-secondary disabled:text-muted"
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
              <label className="mb-2 block text-sm font-semibold text-foreground">
                Profile Image
              </label>

              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-full border border-border bg-surface-secondary text-muted">
                  {form.image ? (
                    <img
                      src={form.image}
                      alt="Profile preview"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <UserRound size={28} />
                  )}
                </div>

                <div>
                  <label
                    className={`inline-flex cursor-pointer items-center gap-2 rounded-xl border border-border px-4 py-2.5 text-sm font-semibold transition hover:border-brand hover:text-brand ${
                      !editing || uploadingImage || saving
                        ? "pointer-events-none opacity-50"
                        : ""
                    }`}
                  >
                    {uploadingImage ? (
                      <RefreshCw size={16} className="animate-spin" />
                    ) : (
                      <Camera size={16} />
                    )}

                    {uploadingImage ? "Uploading..." : "Choose Image"}

                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                      disabled={!editing || uploadingImage || saving}
                      className="hidden"
                    />
                  </label>

                  <p className="mt-2 text-xs text-muted">
                    Maximum image size: 5MB.
                  </p>
                </div>
              </div>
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
                  disabled={!editing || saving}
                  required
                  className="h-12 w-full rounded-xl border border-border bg-background pl-11 pr-4 text-sm outline-none transition focus:border-brand disabled:cursor-not-allowed disabled:bg-surface-secondary disabled:text-muted"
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
                  disabled={!editing || saving}
                  required
                  className="h-12 w-full rounded-xl border border-border bg-background pl-11 pr-4 text-sm outline-none transition focus:border-brand disabled:cursor-not-allowed disabled:bg-surface-secondary disabled:text-muted"
                  placeholder="Your upazila"
                />
              </div>
            </div>
          </div>

          <div className="border-t border-border pt-5">
            <button
              type="submit"
              disabled={saving || uploadingImage}
              className={`btn-primary flex h-12 w-full items-center justify-center gap-2 rounded-xl px-6 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-60 ${
                !editing || !isDirty
                  ? "sm:ml-auto sm:w-auto"
                  : "sm:ml-auto sm:w-auto"
              }`}
            >
              {saving ? (
                <RefreshCw size={17} className="animate-spin" />
              ) : !editing ? (
                <Pencil size={17} />
              ) : isDirty ? (
                <Save size={17} />
              ) : (
                <X size={17} />
              )}

              {saving ? "Saving..." : buttonLabel}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
