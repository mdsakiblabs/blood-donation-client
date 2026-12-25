"use client";

import { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Menu, ArrowLeft } from "lucide-react";

import { authClient } from "@/lib/auth-client";
import DashboardSidebar from "./dashboard-sidebar";

export default function DashboardShell({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const router = useRouter();

  const { data: session, isPending } = authClient.useSession();
  const isAuthenticated = Boolean(session?.user);

  useEffect(() => {
    if (!isPending && !isAuthenticated) {
      router.replace("/login");
    }
  }, [isPending, isAuthenticated, router]);

  if (isPending || !isAuthenticated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="size-9 animate-spin rounded-full border-4 border-brand/20 border-t-brand" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Desktop Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-72 flex-col border-r border-border bg-white lg:flex">
        <div className="min-h-0 flex-1">
          <Suspense fallback={<div className="h-full" />}>
            <DashboardSidebar />
          </Suspense>
        </div>

        <div className="border-t border-border p-5">
          <Link
            href="/"
            className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-foreground-secondary transition hover:bg-brand-light hover:text-brand"
          >
            <ArrowLeft size={18} />
            Back to Homepage
          </Link>
        </div>
      </aside>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            aria-label="Close sidebar overlay"
            onClick={() => setSidebarOpen(false)}
            className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"
          />

          <aside className="absolute inset-y-0 left-0 w-[min(20rem,85vw)] bg-white shadow-2xl">
            <Suspense fallback={<div className="h-full" />}>
              <DashboardSidebar onClose={() => setSidebarOpen(false)} />
            </Suspense>
          </aside>
        </div>
      )}

      {/* Main Area */}
      <div className="min-h-screen lg:pl-72">
        {/* Header */}
        <header className="sticky top-0 z-30 flex h-[72px] items-center justify-between border-b border-border bg-white/95 px-5 backdrop-blur sm:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open dashboard menu"
              className="rounded-xl border border-border p-2.5 text-foreground transition hover:bg-surface-secondary lg:hidden"
            >
              <Menu size={20} />
            </button>

            <div>
              <p className="text-sm font-bold text-foreground">Dashboard</p>
              <p className="hidden text-xs text-muted sm:block">
                Manage your BLOODLINE account
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-xs font-semibold text-foreground transition hover:border-brand/30 hover:bg-brand-light hover:text-brand sm:px-4 sm:text-sm lg:hidden"
            >
              <ArrowLeft size={16} />
              <span>Back to Homepage</span>
            </Link>

            <div className="hidden items-center gap-2 rounded-full bg-brand-light px-3 py-2 text-xs font-bold text-brand sm:flex">
              <span className="size-2 rounded-full bg-success" />
              Active
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="mx-auto w-full max-w-[1600px] p-5 sm:p-8 lg:p-10">
          {children}
        </main>
      </div>
    </div>
  );
}
