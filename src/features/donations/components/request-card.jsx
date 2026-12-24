import Link from "next/link";
import { ArrowUpRight, CalendarDays, Clock3, MapPin } from "lucide-react";

export default function RequestCard({ request }) {
  const {
    _id,
    recipientName,
    recipientDistrict,
    recipientUpazila,
    hospitalName,
    fullAddress,
    bloodGroup,
    donationDate,
    donationTime,
  } = request;

  const formattedDate = donationDate
    ? new Date(donationDate).toLocaleDateString("en-BD", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : "Not specified";

  return (
    <article className="flex h-full flex-col rounded-2xl border border-border bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md sm:p-6">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted">
            Blood donation request
          </p>
          <h3 className="mt-2 truncate text-lg font-bold text-foreground">
            {recipientName}
          </h3>
        </div>

        <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-brand-light text-sm font-extrabold text-brand">
          {bloodGroup}
        </span>
      </div>

      <div className="mt-5 space-y-3 text-sm text-foreground-secondary">
        <div className="flex items-start gap-3">
          <MapPin size={17} className="mt-0.5 shrink-0 text-brand" />
          <div className="min-w-0">
            <p className="font-semibold text-foreground">{hospitalName}</p>
            <p className="mt-0.5 break-words text-muted">
              {fullAddress || `${recipientUpazila}, ${recipientDistrict}`}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <CalendarDays size={17} className="shrink-0 text-brand" />
          <span>{formattedDate}</span>
        </div>

        <div className="flex items-center gap-3">
          <Clock3 size={17} className="shrink-0 text-brand" />
          <span>{donationTime || "Not specified"}</span>
        </div>
      </div>

      <div className="mt-auto pt-6">
        <Link
          href={`/requests/${_id}`}
          className="btn-primary w-full rounded-xl px-4 py-3 text-sm"
        >
          View Details
          <ArrowUpRight size={16} />
        </Link>
      </div>
    </article>
  );
}
