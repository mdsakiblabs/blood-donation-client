import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  HeartHandshake,
  Search,
  ShieldCheck,
  Droplet,
} from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-white">
      <div className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-brand-soft blur-3xl" />

      <div className="relative mx-auto grid max-w-[1440px] items-center gap-14 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:px-12 lg:py-28">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-brand/15 bg-brand-soft px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-brand">
            <span className="h-2 w-2 rounded-full bg-brand" />
            Every drop matters
          </div>

          <h1 className="mt-7 text-4xl font-extrabold leading-[1.12] tracking-tight text-foreground sm:text-5xl lg:text-[64px]">
            Your blood can be
            <span className="block text-brand">someone’s hope.</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-8 text-foreground-secondary sm:text-lg">
            A simple act of kindness can make a life-changing difference. Find
            blood donors, request help, and become part of a community that
            cares.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/register"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand px-6 py-4 text-sm font-bold text-white shadow-lg shadow-brand/15 transition-all hover:-translate-y-0.5 hover:bg-brand-hover"
            >
              Become a donor
              <ArrowUpRight size={18} />
            </Link>

            <Link
              href="/donors"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-white px-6 py-4 text-sm font-bold text-foreground transition-colors hover:border-brand/30 hover:bg-brand-soft hover:text-brand"
            >
              <Search size={18} />
              Find blood donors
            </Link>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4 border-t border-border pt-7">
            <div className="flex items-center gap-2.5">
              <ShieldCheck size={19} className="text-success" />
              <span className="text-xs font-semibold text-foreground-secondary">
                Community driven
              </span>
            </div>

            <div className="flex items-center gap-2.5">
              <HeartHandshake size={19} className="text-brand" />
              <span className="text-xs font-semibold text-foreground-secondary">
                Built on kindness
              </span>
            </div>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[540px]">
          <div className="absolute inset-8 rounded-full bg-brand-light/70 blur-3xl" />

          <div className="relative flex aspect-square items-center justify-center">
            <div className="absolute h-[82%] w-[82%] rounded-full border border-brand/10" />
            <div className="absolute h-[66%] w-[66%] rounded-full border border-dashed border-brand/20" />

            <div className="absolute left-[8%] top-[19%] flex h-14 w-14 items-center justify-center rounded-2xl border border-border bg-white shadow-lg sm:h-16 sm:w-16">
              <HeartHandshake size={27} className="text-brand" />
            </div>

            <div className="absolute right-[7%] top-[28%] flex h-12 w-12 items-center justify-center rounded-2xl border border-border bg-white shadow-lg sm:h-14 sm:w-14">
              <ShieldCheck size={24} className="text-success" />
            </div>

            <div className="absolute bottom-[15%] left-[13%] flex h-12 w-12 items-center justify-center rounded-2xl border border-border bg-white shadow-lg sm:h-14 sm:w-14">
              <Search size={23} className="text-foreground-secondary" />
            </div>

            <div className="relative flex h-[48%] w-[48%] items-center justify-center rounded-[2.5rem] bg-brand shadow-2xl shadow-brand/25 sm:rounded-[3rem]">
              <div className="absolute inset-3 rounded-[2rem] border border-white/15 sm:rounded-[2.5rem]" />
              <Droplet
                size={112}
                strokeWidth={1.2}
                className="relative text-white"
                fill="rgba(255,255,255,0.12)"
              />
            </div>

            <div className="absolute bottom-[3%] right-[2%] z-10 rounded-2xl border border-border bg-white px-4 py-3 shadow-xl sm:px-5 sm:py-4">
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-muted">
                One community
              </p>
              <p className="mt-1 text-sm font-extrabold text-foreground sm:text-base">
                Many lives to touch
              </p>
              <div className="mt-2 flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((item) => (
                  <span
                    key={item}
                    className="h-1.5 w-6 rounded-full bg-brand"
                  />
                ))}
              </div>
            </div>

            <div className="absolute left-[4%] top-[57%] rounded-xl border border-border bg-white px-3 py-2 shadow-lg">
              <p className="text-xs font-bold text-brand">Give hope.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="h-1 w-full bg-gradient-to-r from-transparent via-brand/30 to-transparent" />
    </section>
  );
}
