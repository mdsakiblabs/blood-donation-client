"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  UserRound,
  ClipboardList,
  PlusCircle,
  Users,
  Wallet,
  LogOut,
  Heart,
  X,
} from "lucide-react";
import { toast } from "sonner";

import { authClient } from "@/lib/auth-client";
import BrandLogo from "@/components/shared/brand-logo";

const navigation = {
  donor: [
    { label: "Overview", href: "/dashboard", icon: LayoutDashboard },
    { label: "My Profile", href: "/dashboard/profile", icon: UserRound },
    { label: "My Requests", href: "/dashboard/requests", icon: ClipboardList },
    {
      label: "Create Request",
      href: "/dashboard/requests/create",
      icon: PlusCircle,
    },
    { label: "Funding", href: "/dashboard/funding", icon: Wallet },
  ],
  volunteer: [
    { label: "Overview", href: "/dashboard", icon: LayoutDashboard },
    { label: "My Profile", href: "/dashboard/profile", icon: UserRound },
    { label: "All Requests", href: "/dashboard/requests", icon: ClipboardList },
  ],
  admin: [
    { label: "Overview", href: "/dashboard", icon: LayoutDashboard },
    { label: "My Profile", href: "/dashboard/profile", icon: UserRound },
    { label: "All Requests", href: "/dashboard/requests", icon: ClipboardList },
    { label: "Manage Users", href: "/dashboard/users", icon: Users },
    { label: "Funding", href: "/dashboard/funding", icon: Wallet },
  ],
};

export default function DashboardSidebar({ onClose }) {
  const pathname = usePathname();
  const router = useRouter();

  const { data: session } = authClient.useSession();

  const role = session?.user?.role || "donor";
  const userLinks = navigation[role] || navigation.donor;

  const handleLogout = async () => {
    const { error } = await authClient.signOut();

    if (error) {
      toast.error(error.message || "Unable to sign out.");
      return;
    }

    toast.success("Signed out successfully.");
    router.replace("/login");
    router.refresh();
  };

  return (
    <aside className="flex h-full w-full flex-col bg-white">
      <div className="flex items-center justify-between border-b border-border px-6 py-6">
        <BrandLogo />

        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close sidebar"
            className="rounded-lg p-2 text-muted transition hover:bg-brand-light hover:text-brand"
          >
            <X size={20} />
          </button>
        )}
      </div>

      <div className="border-b border-border px-6 py-5">
        <div className="flex items-center gap-3">
          <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand-light text-brand">
            <Heart size={21} />
          </div>

          <div className="min-w-0">
            <p className="truncate text-sm font-bold text-foreground">
              {session?.user?.name || "BLOODLINE Member"}
            </p>
            <p className="mt-0.5 text-xs font-medium capitalize text-muted">
              {role} account
            </p>
          </div>
        </div>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto px-4 py-6">
        <p className="mb-4 px-3 text-[11px] font-bold uppercase tracking-widest text-muted">
          Workspace
        </p>

        {userLinks.map((item) => {
          const Icon = item.icon;
          const active =
            pathname === item.href ||
            (item.href !== "/dashboard" &&
              pathname.startsWith(`${item.href}/`));

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold transition ${
                active
                  ? "bg-brand-light text-brand"
                  : "text-foreground-secondary hover:bg-surface-secondary hover:text-foreground"
              }`}
            >
              <Icon size={19} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-border p-4">
        <button
          type="button"
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-danger transition hover:bg-red-50"
        >
          <LogOut size={19} />
          Sign Out
        </button>
      </div>
    </aside>
  );
}
