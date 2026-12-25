"use client";

import { useCallback, useState } from "react";
import {
  Search,
  MapPin,
  Droplet,
  UserRound,
  RefreshCw,
  Heart,
  Users,
  Mail,
} from "lucide-react";

const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

export default function DonorsList() {
  const [filters, setFilters] = useState({
    bloodGroup: "",
    district: "",
    upazila: "",
  });

  const [appliedFilters, setAppliedFilters] = useState({});
  const [donors, setDonors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [hasSearched, setHasSearched] = useState(false);

  const fetchDonors = useCallback(async (searchFilters = {}) => {
    setLoading(true);
    setError("");

    try {
      const query = new URLSearchParams();

      Object.entries(searchFilters).forEach(([key, value]) => {
        if (value?.trim()) {
          query.set(key, value.trim());
        }
      });

      const API_URL = process.env.NEXT_PUBLIC_API_URL;

      const response = await fetch(
        `${API_URL}/api/users/search?${query.toString()}`,
        { cache: "no-store" },
      );

      const result = await response.json();

      if (!response.ok || result.success === false) {
        throw new Error(result.message || "Failed to load donors.");
      }

      setDonors(Array.isArray(result.data) ? result.data : []);
    } catch (err) {
      setError(err.message || "Failed to load donors.");
    } finally {
      setLoading(false);
    }
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFilters((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleSearch = (event) => {
    event.preventDefault();

    const nextFilters = {
      bloodGroup: filters.bloodGroup,
      district: filters.district,
      upazila: filters.upazila,
    };

    setAppliedFilters(nextFilters);
    setHasSearched(true);
    fetchDonors(nextFilters);
  };

  const handleReset = () => {
    const emptyFilters = {
      bloodGroup: "",
      district: "",
      upazila: "",
    };

    setFilters(emptyFilters);
    setAppliedFilters({});
    setDonors([]);
    setError("");
    setLoading(false);
    setHasSearched(false);
  };

  return (
    <section className="space-y-8">
      {/* Page Heading */}
      <div>
        <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-brand">
          <Heart size={16} />
          <span>Find Blood Donors</span>
        </div>

        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Find the right donor.
        </h1>

        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
          Search for active blood donors by blood group and location. Your
          search could help save a life.
        </p>
      </div>

      {/* Search Filters */}
      <form
        onSubmit={handleSearch}
        className="rounded-2xl border border-border bg-surface p-5 shadow-sm sm:p-6"
      >
        <div className="mb-5 flex items-center gap-2">
          <Search size={18} className="text-brand" />
          <h2 className="font-bold text-foreground">Search donors</h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <label
              htmlFor="bloodGroup"
              className="mb-2 block text-sm font-semibold text-foreground"
            >
              Blood Group
            </label>

            <select
              id="bloodGroup"
              name="bloodGroup"
              value={filters.bloodGroup}
              onChange={handleChange}
              className="h-12 w-full rounded-xl border border-border bg-white px-3 text-sm text-foreground outline-none transition focus:border-brand"
            >
              <option value="">All blood groups</option>

              {BLOOD_GROUPS.map((group) => (
                <option key={group} value={group}>
                  {group}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="district"
              className="mb-2 block text-sm font-semibold text-foreground"
            >
              District
            </label>

            <input
              id="district"
              name="district"
              type="text"
              value={filters.district}
              onChange={handleChange}
              placeholder="e.g. Khulna"
              className="h-12 w-full rounded-xl border border-border bg-white px-3 text-sm text-foreground outline-none transition placeholder:text-muted focus:border-brand"
            />
          </div>

          <div>
            <label
              htmlFor="upazila"
              className="mb-2 block text-sm font-semibold text-foreground"
            >
              Upazila
            </label>

            <input
              id="upazila"
              name="upazila"
              type="text"
              value={filters.upazila}
              onChange={handleChange}
              placeholder="e.g. Sonadanga"
              className="h-12 w-full rounded-xl border border-border bg-white px-3 text-sm text-foreground outline-none transition placeholder:text-muted focus:border-brand"
            />
          </div>

          <div className="flex items-end gap-2">
            <button
              type="submit"
              disabled={loading}
              className="btn-primary h-12 flex-1 rounded-xl px-4 text-sm disabled:opacity-60"
            >
              <Search size={16} />
              {loading ? "Searching..." : "Search"}
            </button>

            <button
              type="button"
              onClick={handleReset}
              title="Reset filters"
              aria-label="Reset filters"
              className="btn-secondary h-12 w-12 shrink-0 rounded-xl"
            >
              <RefreshCw size={16} />
            </button>
          </div>
        </div>
      </form>

      {/* Search Results */}
      {hasSearched && (
        <>
          {/* Results Heading */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-foreground">
                Available Donors
              </h2>

              <p className="mt-1 text-sm text-muted">
                {loading
                  ? "Finding donors..."
                  : `${donors.length} donor${donors.length !== 1 ? "s" : ""} found`}
              </p>
            </div>

            <div className="flex items-center gap-2 rounded-full bg-brand-light px-3 py-2 text-xs font-semibold text-brand">
              <Users size={15} />
              Verified active profiles
            </div>
          </div>

          {/* Loading */}
          {loading && (
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {Array.from({ length: 6 }).map((_, index) => (
                <div
                  key={index}
                  className="animate-pulse rounded-2xl border border-border bg-surface p-5"
                >
                  <div className="h-12 w-12 rounded-full bg-surface-secondary" />
                  <div className="mt-4 h-4 w-32 rounded bg-surface-secondary" />
                  <div className="mt-3 h-3 w-44 rounded bg-surface-secondary" />
                  <div className="mt-6 h-10 rounded-lg bg-surface-secondary" />
                </div>
              ))}
            </div>
          )}

          {/* Error */}
          {!loading && error && (
            <div className="rounded-2xl border border-danger/20 bg-white p-8 text-center">
              <p className="font-semibold text-danger">{error}</p>

              <button
                type="button"
                onClick={() => fetchDonors(appliedFilters)}
                className="btn-secondary mt-4 rounded-lg px-4 py-2 text-sm"
              >
                <RefreshCw size={15} />
                Try again
              </button>
            </div>
          )}

          {/* Empty State */}
          {!loading && !error && donors.length === 0 && (
            <div className="rounded-2xl border border-dashed border-border bg-white px-5 py-14 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand-light text-brand">
                <Users size={25} />
              </div>

              <h3 className="mt-4 font-bold text-foreground">
                No donors found
              </h3>

              <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-muted">
                No active donors match your search. Try another blood group or
                location.
              </p>
            </div>
          )}

          {/* Donor Cards */}
          {!loading && !error && donors.length > 0 && (
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {donors.map((donor) => (
                <article
                  key={donor._id}
                  className="group rounded-2xl border border-border bg-surface p-5 transition hover:-translate-y-1 hover:border-brand/30 hover:shadow-card"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-light text-brand">
                        {donor.image ? (
                          <img
                            src={donor.image}
                            alt={donor.name}
                            className="h-full w-full rounded-full object-cover"
                          />
                        ) : (
                          <UserRound size={22} />
                        )}
                      </div>

                      <div className="min-w-0">
                        <h3 className="truncate font-bold text-foreground">
                          {donor.name}
                        </h3>

                        <p className="mt-1 truncate text-xs text-muted">
                          Active donor
                        </p>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-1.5 rounded-lg bg-brand-light px-3 py-2 text-sm font-bold text-brand">
                      <Droplet size={15} />
                      {donor.bloodGroup}
                    </div>
                  </div>

                  <div className="mt-5 flex items-center gap-2 border-t border-border pt-4 text-sm text-foreground-secondary">
                    <MapPin size={16} className="shrink-0 text-muted" />

                    <span className="truncate">
                      {[donor.upazila, donor.district]
                        .filter(Boolean)
                        .join(", ") || "Location not provided"}
                    </span>
                  </div>

                  <div className="mt-4 border-t border-border pt-4">
                    <p className="mb-3 truncate text-xs text-muted">
                      {donor.email}
                    </p>

                    <a
                      href={`mailto:${donor.email}?subject=${encodeURIComponent(
                        "Blood Donation Inquiry",
                      )}`}
                      className="btn-primary flex h-11 w-full items-center justify-center rounded-xl px-4 text-sm"
                    >
                      <Mail size={16} />
                      Contact Donor
                    </a>
                  </div>
                </article>
              ))}
            </div>
          )}
        </>
      )}
    </section>
  );
}
