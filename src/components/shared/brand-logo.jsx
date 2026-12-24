import Link from "next/link";
import { Droplet } from "lucide-react";

export default function BrandLogo({ light = false }) {
  return (
    <Link
      href="/"
      aria-label="BLOODLINE homepage"
      className="inline-flex w-fit items-center gap-2.5"
    >
      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand text-white">
        <Droplet size={23} strokeWidth={2.5} fill="currentColor" />
      </span>

      <span className="flex flex-col">
        <span
          className={`text-xl font-extrabold leading-none tracking-tight ${
            light ? "text-white" : "text-foreground"
          }`}
        >
          BLOODLINE
        </span>

        <span
          className={`mt-1 text-[9px] font-semibold uppercase tracking-[0.19em] ${
            light ? "text-white/65" : "text-muted"
          }`}
        >
          Every Drop Matters
        </span>
      </span>
    </Link>
  );
}
