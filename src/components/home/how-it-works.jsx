import Link from "next/link";
import {
  Search,
  ClipboardList,
  HeartHandshake,
  ArrowUpRight,
  ArrowRight,
} from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Find a donor",
    description:
      "Search for available blood donors using blood group and location filters.",
    icon: Search,
  },
  {
    number: "02",
    title: "Make a request",
    description:
      "Create a donation request with the patient's information and hospital details.",
    icon: ClipboardList,
  },
  {
    number: "03",
    title: "Save a life",
    description:
      "Connect with a donor and make a meaningful difference in someone's life.",
    icon: HeartHandshake,
  },
];

export default function HowItWorks() {
  return (
    <section className="bg-background py-20 sm:py-24">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand">
            Simple process, powerful impact
          </span>

          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Making a difference is
            <span className="text-brand"> easier than ever.</span>
          </h2>

          <p className="mt-4 text-sm leading-7 text-foreground-secondary sm:text-base">
            Every life-saving connection starts with a simple step. Here is how
            you can be part of it.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <div
                key={step.number}
                className="group relative rounded-2xl border border-border bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-brand/25 hover:shadow-card sm:p-8"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-light text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                    <Icon size={25} strokeWidth={1.8} />
                  </div>

                  <span className="text-3xl font-extrabold tracking-tight text-border-strong">
                    {step.number}
                  </span>
                </div>

                <h3 className="mt-7 text-xl font-bold text-foreground">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-foreground-secondary">
                  {step.description}
                </p>

                {index !== steps.length - 1 && (
                  <div className="absolute -right-4 top-1/2 z-10 hidden h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-white text-muted md:flex">
                    <ArrowRight size={15} />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/requests"
            className="inline-flex items-center gap-2 text-sm font-bold text-brand transition-colors hover:text-brand-hover"
          >
            Explore donation requests
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </div>
    </section>
  );
}
