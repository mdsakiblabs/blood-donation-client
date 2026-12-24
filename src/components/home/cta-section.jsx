import Link from "next/link";
import {
  ArrowUpRight,
  HeartHandshake,
  Droplet,
  ShieldCheck,
} from "lucide-react";

export default function CTASection() {
  return (
    <section className="bg-white px-5 py-20 sm:px-8 sm:py-24 lg:px-12">
      <div className="relative mx-auto max-w-[1440px] overflow-hidden rounded-[2rem] bg-[#171B25] px-7 py-14 sm:px-12 sm:py-16 lg:px-20">
        <div className="pointer-events-none absolute -right-20 -top-32 h-96 w-96 rounded-full border border-white/10" />
        <div className="pointer-events-none absolute -right-5 -top-16 h-72 w-72 rounded-full border border-white/10" />
        <div className="pointer-events-none absolute -bottom-40 left-1/3 h-80 w-80 rounded-full bg-brand/20 blur-3xl" />

        <div className="relative grid items-center gap-12 lg:grid-cols-[1fr_auto]">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-white/80">
              <HeartHandshake size={15} className="text-[#F28BA5]" />
              Be someone&apos;s reason to smile
            </div>

            <h2 className="mt-6 text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
              Someone out there
              <span className="block text-[#F28BA5]">needs your kindness.</span>
            </h2>

            <p className="mt-5 max-w-xl text-sm leading-7 text-white/60 sm:text-base">
              Your decision to donate blood could give someone another tomorrow.
              Join BLOODLINE and become part of something meaningful.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/register"
                className="btn-primary rounded-xl px-6 py-4 text-sm"
              >
                Join as a donor
                <ArrowUpRight size={18} />
              </Link>

              <Link
                href="/requests"
                className="btn-dark rounded-xl px-6 py-4 text-sm"
              >
                Explore requests
                <ArrowUpRight size={17} />
              </Link>
            </div>
          </div>

          <div className="relative mx-auto flex h-48 w-48 items-center justify-center sm:h-56 sm:w-56">
            <div className="absolute inset-0 rounded-full border border-white/10" />
            <div className="absolute inset-5 rounded-full border border-dashed border-white/20" />

            <div className="flex h-28 w-28 items-center justify-center rounded-[2rem] bg-brand shadow-2xl shadow-brand/30 sm:h-32 sm:w-32">
              <Droplet
                size={70}
                strokeWidth={1.3}
                className="text-white"
                fill="rgba(255,255,255,0.12)"
              />
            </div>

            <div className="absolute -right-3 top-5 flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-[#252A36] text-[#F28BA5]">
              <ShieldCheck size={24} />
            </div>

            <div className="absolute -bottom-1 -left-4 flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-[#252A36] text-white">
              <HeartHandshake size={23} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
