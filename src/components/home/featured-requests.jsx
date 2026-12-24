"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  MapPin,
  CalendarDays,
  Clock3,
  Droplet,
  LoaderCircle,
} from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export default function FeaturedRequests() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let isMounted = true;

    async function fetchRequests() {
      try {
        const response = await fetch(`${API_URL}/api/donations`);

        if (!response.ok) {
          throw new Error("Failed to fetch donation requests");
        }

        const result = await response.json();

        if (isMounted) {
          setRequests(
            Array.isArray(result.data) ? result.data.slice(0, 3) : [],
          );
        }
      } catch {
        if (isMounted) setError(true);
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    fetchRequests();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <section className="bg-background py-20 sm:py-24">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand">
              Make an impact today
            </span>

            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              People who need
              <span className="text-brand"> your help.</span>
            </h2>

            <p className="mt-4 text-sm leading-7 text-foreground-secondary sm:text-base">
              Explore recent blood donation requests and find someone you can
              help today.
            </p>
          </div>

          <Link
            href="/requests"
            className="inline-flex w-fit items-center gap-2 text-sm font-bold text-brand transition-colors hover:text-brand-hover"
          >
            View all requests
            <ArrowUpRight size={17} />
          </Link>
        </div>

        <div className="mt-12">
          {loading ? (
            <div className="flex min-h-52 items-center justify-center rounded-2xl border border-border bg-white">
              <LoaderCircle className="animate-spin text-brand" size={28} />
            </div>
          ) : error ? (
            <div className="rounded-2xl border border-border bg-white px-6 py-12 text-center">
              <p className="font-semibold text-foreground">
                Unable to load donation requests.
              </p>
              <p className="mt-2 text-sm text-muted">Please try again later.</p>
            </div>
          ) : requests.length === 0 ? (
            <div className="rounded-2xl border border-border bg-white px-6 py-12 text-center">
              <Droplet size={30} className="mx-auto text-brand" />
              <p className="mt-4 font-semibold text-foreground">
                No pending requests right now.
              </p>
              <p className="mt-2 text-sm text-muted">
                Check back later to find someone who needs your help.
              </p>
            </div>
          ) : (
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {requests.map((request) => (
                <article
                  key={request._id}
                  className="group rounded-2xl border border-border bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand/25 hover:shadow-card"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-semibold text-muted">
                        BLOOD NEEDED
                      </p>
                      <h3 className="mt-1 text-lg font-bold text-foreground">
                        {request.recipientName}
                      </h3>
                    </div>

                    <div className="flex h-14 min-w-14 items-center justify-center rounded-xl bg-brand-light px-2 text-xl font-extrabold text-brand">
                      {request.bloodGroup}
                    </div>
                  </div>

                  <div className="mt-6 space-y-3">
                    <div className="flex items-start gap-3 text-sm text-foreground-secondary">
                      <MapPin
                        size={17}
                        className="mt-0.5 shrink-0 text-brand"
                      />
                      <span>
                        {request.hospitalName}, {request.recipientDistrict}
                      </span>
                    </div>

                    <div className="flex items-center gap-3 text-sm text-foreground-secondary">
                      <CalendarDays size={17} className="shrink-0 text-brand" />
                      <span>{request.donationDate}</span>
                    </div>

                    <div className="flex items-center gap-3 text-sm text-foreground-secondary">
                      <Clock3 size={17} className="shrink-0 text-brand" />
                      <span>{request.donationTime}</span>
                    </div>
                  </div>

                  <div className="mt-6 border-t border-border pt-5">
                    <Link
                      href={`/requests/${request._id}`}
                      className="inline-flex items-center gap-2 text-sm font-bold text-brand transition-all group-hover:gap-3"
                    >
                      View request
                      <ArrowRight size={16} />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
