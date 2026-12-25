"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Eye,
  EyeOff,
  LoaderCircle,
  UserRound,
  Mail,
  LockKeyhole,
  Droplet,
  MapPin,
  Camera,
  X,
} from "lucide-react";
import { toast } from "sonner";
import bd from "bd-geojson";

import { authClient } from "@/lib/auth-client";
import { uploadImage } from "@/services/image-upload-service";

const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

const districts = bd.getDistricts();

export default function RegisterForm() {
  const router = useRouter();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [image, setImage] = useState("");
  const [preview, setPreview] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    bloodGroup: "",
    district: "",
    upazila: "",
  });

  const selectedDistrict = districts.find(
    (district) => district.name === formData.district,
  );

  const upazilas = selectedDistrict
    ? bd.getUpazilasByDistrict(String(selectedDistrict.id))
    : [];

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
      ...(name === "district" ? { upazila: "" } : {}),
    }));
  };

  const handleImageChange = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image size must not exceed 5MB.");
      event.target.value = "";
      return;
    }

    const localPreview = URL.createObjectURL(file);
    setPreview(localPreview);
    setUploadingImage(true);

    try {
      const imageUrl = await uploadImage(file);

      setImage(imageUrl);
      setPreview(imageUrl);

      toast.success("Profile image uploaded successfully.");
    } catch (error) {
      setImage("");
      setPreview("");
      toast.error(error.message || "Image upload failed.");
    } finally {
      URL.revokeObjectURL(localPreview);
      setUploadingImage(false);
      event.target.value = "";
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (uploadingImage) {
      toast.error("Please wait for the image upload to finish.");
      return;
    }

    if (formData.password.length < 8) {
      toast.error("Password must be at least 8 characters long.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      toast.error("Passwords do not match.");
      return;
    }

    if (!selectedDistrict || !formData.upazila) {
      toast.error("Please select your district and upazila.");
      return;
    }

    try {
      setLoading(true);

      const { error } = await authClient.signUp.email({
        name: formData.name.trim(),
        email: formData.email.trim(),
        password: formData.password,
        image: image || undefined,
        bloodGroup: formData.bloodGroup,
        district: formData.district,
        upazila: formData.upazila,
      });

      if (error) {
        throw new Error(error.message || "Unable to create your account.");
      }

      toast.success("Account created successfully!");
      router.push("/dashboard");
      router.refresh();
    } catch (error) {
      toast.error(error.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-border bg-white py-3.5 pl-11 pr-4 text-sm text-foreground outline-none transition placeholder:text-muted focus:border-brand focus:ring-4 focus:ring-brand/10";

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Profile Image */}
      <div>
        <label className="mb-2 block text-sm font-semibold text-foreground">
          Profile Image
        </label>

        <div className="flex items-center gap-4">
          <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-full border border-border bg-surface-secondary text-muted">
            {preview ? (
              <img
                src={preview}
                alt="Profile preview"
                className="h-full w-full object-cover"
              />
            ) : (
              <UserRound size={32} />
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <label
              className={`inline-flex cursor-pointer items-center gap-2 rounded-xl border border-border px-4 py-2.5 text-sm font-semibold transition hover:border-brand hover:text-brand ${
                uploadingImage ? "pointer-events-none opacity-60" : ""
              }`}
            >
              {uploadingImage ? (
                <LoaderCircle size={16} className="animate-spin" />
              ) : (
                <Camera size={16} />
              )}

              {uploadingImage ? "Uploading..." : "Choose Image"}

              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                disabled={uploadingImage || loading}
                className="hidden"
              />
            </label>

            {image && (
              <button
                type="button"
                onClick={() => {
                  setImage("");
                  setPreview("");
                }}
                className="inline-flex items-center gap-1 rounded-xl px-3 py-2.5 text-sm text-danger hover:bg-danger/10"
              >
                <X size={15} />
                Remove
              </button>
            )}
          </div>
        </div>

        <p className="mt-2 text-xs text-muted">
          Optional. JPG, PNG or other image formats, maximum 5MB.
        </p>
      </div>

      {/* Full Name */}
      <div>
        <label
          htmlFor="name"
          className="mb-2 block text-sm font-semibold text-foreground"
        >
          Full Name
        </label>

        <div className="relative">
          <UserRound
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-muted"
          />

          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Enter your full name"
            value={formData.name}
            onChange={handleChange}
            required
            className={inputClass}
          />
        </div>
      </div>

      {/* Email */}
      <div>
        <label
          htmlFor="email"
          className="mb-2 block text-sm font-semibold text-foreground"
        >
          Email Address
        </label>

        <div className="relative">
          <Mail
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-muted"
          />

          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={formData.email}
            onChange={handleChange}
            required
            className={inputClass}
          />
        </div>
      </div>

      {/* Password */}
      <div>
        <label
          htmlFor="password"
          className="mb-2 block text-sm font-semibold text-foreground"
        >
          Password
        </label>

        <div className="relative">
          <LockKeyhole
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-muted"
          />

          <input
            id="password"
            name="password"
            type={showPassword ? "text" : "password"}
            autoComplete="new-password"
            placeholder="At least 8 characters"
            value={formData.password}
            onChange={handleChange}
            required
            minLength={8}
            className={`${inputClass} pr-12`}
          />

          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-muted transition hover:text-foreground"
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>
      </div>

      {/* Confirm Password */}
      <div>
        <label
          htmlFor="confirmPassword"
          className="mb-2 block text-sm font-semibold text-foreground"
        >
          Confirm Password
        </label>

        <div className="relative">
          <LockKeyhole
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-muted"
          />

          <input
            id="confirmPassword"
            name="confirmPassword"
            type={showConfirmPassword ? "text" : "password"}
            autoComplete="new-password"
            placeholder="Re-enter your password"
            value={formData.confirmPassword}
            onChange={handleChange}
            required
            minLength={8}
            className={`${inputClass} pr-12`}
          />

          <button
            type="button"
            onClick={() => setShowConfirmPassword((prev) => !prev)}
            aria-label={showConfirmPassword ? "Hide password" : "Show password"}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-muted transition hover:text-foreground"
          >
            {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>
      </div>

      {/* Blood Group */}
      <div>
        <label
          htmlFor="bloodGroup"
          className="mb-2 block text-sm font-semibold text-foreground"
        >
          Blood Group
        </label>

        <div className="relative">
          <Droplet
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-muted"
          />

          <select
            id="bloodGroup"
            name="bloodGroup"
            value={formData.bloodGroup}
            onChange={handleChange}
            required
            className={`${inputClass} appearance-none`}
          >
            <option value="">Select your blood group</option>

            {bloodGroups.map((group) => (
              <option key={group} value={group}>
                {group}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* District and Upazila */}
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="district"
            className="mb-2 block text-sm font-semibold text-foreground"
          >
            District
          </label>

          <div className="relative">
            <MapPin
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-muted"
            />

            <select
              id="district"
              name="district"
              value={formData.district}
              onChange={handleChange}
              required
              className={`${inputClass} appearance-none`}
            >
              <option value="">Select district</option>

              {districts
                .slice()
                .sort((a, b) => a.name.localeCompare(b.name))
                .map((district) => (
                  <option key={district.id} value={district.name}>
                    {district.name}
                  </option>
                ))}
            </select>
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
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-muted"
            />

            <select
              id="upazila"
              name="upazila"
              value={formData.upazila}
              onChange={handleChange}
              required
              disabled={!selectedDistrict}
              className={`${inputClass} appearance-none disabled:cursor-not-allowed disabled:opacity-50`}
            >
              <option value="">
                {selectedDistrict ? "Select upazila" : "Select district first"}
              </option>

              {upazilas
                .slice()
                .sort((a, b) => a.name.localeCompare(b.name))
                .map((upazila) => (
                  <option key={upazila.id} value={upazila.name}>
                    {upazila.name}
                  </option>
                ))}
            </select>
          </div>
        </div>
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={loading || uploadingImage}
        className="btn-primary w-full rounded-xl px-5 py-3.5 text-sm disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? (
          <>
            <LoaderCircle size={18} className="animate-spin" />
            Creating account...
          </>
        ) : (
          "Create Account"
        )}
      </button>

      <p className="text-center text-sm text-muted">
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-bold text-brand transition hover:text-brand-hover"
        >
          Sign in
        </Link>
      </p>
    </form>
  );
}
