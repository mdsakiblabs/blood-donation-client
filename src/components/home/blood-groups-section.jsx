import Link from "next/link";
import { ArrowUpRight, Droplet } from "lucide-react";

const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

export default function BloodGroupsSection() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand">
              Find your match
            </span>

            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              Every blood group
              <span className="text-brand"> matters.</span>
            </h2>

            <p className="mt-4 text-sm leading-7 text-foreground-secondary sm:text-base">
              Select a blood group to find potential donors and help someone get
              the blood they urgently need.
            </p>
          </div>

          <Link
            href="/donors"
            className="inline-flex w-fit items-center gap-2 text-sm font-bold text-brand transition-colors hover:text-brand-hover"
          >
            Browse all donors
            <ArrowUpRight size={17} />
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:gap-5">
          {bloodGroups.map((group) => (
            <Link
              key={group}
              href={`/donors?bloodGroup=${encodeURIComponent(group)}`}
              className="group relative flex min-h-[170px] flex-col items-center justify-center overflow-hidden rounded-2xl border border-border bg-background p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand/30 hover:bg-brand-soft hover:shadow-card sm:min-h-[190px]"
            >
              <div className="absolute -right-5 -top-5 h-24 w-24 rounded-full bg-brand-light/70 transition-transform duration-300 group-hover:scale-150" />

              <div className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-white text-brand shadow-sm transition-colors group-hover:bg-brand group-hover:text-white">
                <Droplet size={23} fill="currentColor" />
              </div>

              <span className="relative mt-4 text-3xl font-extrabold tracking-tight text-foreground transition-colors group-hover:text-brand">
                {group}
              </span>

              <span className="relative mt-2 text-xs font-semibold text-muted">
                Find donors
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
