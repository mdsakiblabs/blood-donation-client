import { Droplet } from "lucide-react";

import RequestsList from "@/features/donations/components/requests-list";

export const metadata = {
  title: "Find Blood | BLOODLINE",
  description:
    "Browse pending blood donation requests and help people in need.",
};

export default function RequestsPage() {
  return (
    <div className="min-h-screen">
      <section className="border-b border-border bg-white">
        <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-brand-light px-3 py-1.5 text-xs font-bold text-brand">
              <Droplet size={14} />
              BLOOD DONATION REQUESTS
            </div>

            <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              Every request is a chance to{" "}
              <span className="text-brand">save a life.</span>
            </h1>

            <p className="mt-5 max-w-xl text-sm leading-7 text-muted sm:text-base">
              Explore active blood donation requests from people who need your
              help. Your one donation can make a meaningful difference.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-5 py-12 sm:px-8 sm:py-16 lg:px-12">
        <div className="mb-8">
          <h2 className="text-xl font-bold text-foreground sm:text-2xl">
            Pending donation requests
          </h2>
          <p className="mt-2 text-sm text-muted">
            Find a request and see how you can help.
          </p>
        </div>

        <RequestsList />
      </section>
    </div>
  );
}
