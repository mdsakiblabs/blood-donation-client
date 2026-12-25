"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Menu,
  X,
  ArrowUpRight,
  UserRound,
  ChevronDown,
  LayoutDashboard,
  LogOut,
} from "lucide-react";
import { toast } from "sonner";

import { authClient } from "@/lib/auth-client";
import BrandLogo from "./brand-logo";

const navigation = [
  { label: "Home", href: "/" },
  { label: "Find Blood", href: "/requests" },
  { label: "Find Donors", href: "/donors" },
  { label: "Funding", href: "/dashboard/funding", authOnly: true },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const { data: session, isPending } = authClient.useSession();

  const user = session?.user;
  const isLoggedIn = Boolean(user);

  const isActive = (href) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  const closeMenus = () => {
    setMobileMenuOpen(false);
    setUserMenuOpen(false);
  };

  const handleLogout = async () => {
    const { error } = await authClient.signOut();

    if (error) {
      toast.error(error.message || "Unable to sign out.");
      return;
    }

    toast.success("Signed out successfully.");
    closeMenus();
    router.replace("/login");
    router.refresh();
  };

  // Shared profile content for desktop and mobile
  const ProfileCard = ({ desktop = false }) => (
    <button
      type="button"
      aria-label="Toggle user menu"
      aria-expanded={userMenuOpen}
      onClick={() => {
        setUserMenuOpen((previous) => !previous);
        setMobileMenuOpen(false);
      }}
      className={`flex items-center text-left transition-colors ${
        desktop
          ? "gap-3 rounded-xl p-2 hover:bg-surface-secondary"
          : "gap-2 rounded-xl border-0 p-1 hover:bg-surface-secondary"
      }`}
    >
      {user?.image ? (
        <img
          src={user.image}
          alt={user.name || "Profile"}
          className={`shrink-0 rounded-full border border-border object-cover ${
            desktop ? "size-11" : "size-12"
          }`}
        />
      ) : (
        <div
          className={`flex shrink-0 items-center justify-center rounded-full bg-brand-light text-brand ${
            desktop ? "size-11" : "size-12"
          }`}
        >
          <UserRound size={desktop ? 22 : 25} />
        </div>
      )}

      {desktop && (
        <div className="min-w-0 text-left">
          <p className="max-w-[150px] truncate text-sm font-bold text-foreground">
            {user?.name || "BLOODLINE Member"}
          </p>

          <p className="max-w-[180px] truncate text-xs text-muted">
            {user?.email}
          </p>
        </div>
      )}

      <ChevronDown
        size={desktop ? 17 : 19}
        className={`shrink-0 text-muted transition-transform ${
          userMenuOpen ? "rotate-180" : ""
        }`}
      />
    </button>
  );

  // Desktop dropdown actions
  const DesktopUserMenu = () => (
    <div className="absolute right-0 top-full z-50 mt-3 w-64 rounded-2xl border border-border bg-white p-2 shadow-xl">
      <Link
        href="/dashboard"
        onClick={closeMenus}
        className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-surface-secondary"
      >
        <LayoutDashboard size={18} />
        Go to Dashboard
      </Link>

      <button
        type="button"
        onClick={handleLogout}
        className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-danger transition-colors hover:bg-red-50"
      >
        <LogOut size={18} />
        Sign Out
      </button>
    </div>
  );

  // Only show authenticated navigation items to logged-in users
  const visibleNavigation = navigation.filter(
    (item) => !item.authOnly || (!isPending && isLoggedIn),
  );

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-white/95 backdrop-blur-xl">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12"
      >
        <BrandLogo />

        {/* Desktop navigation */}
        <div className="hidden items-center gap-9 lg:flex">
          {visibleNavigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={`relative py-2 text-sm font-semibold transition-colors ${
                isActive(item.href)
                  ? "text-brand"
                  : "text-foreground-secondary hover:text-brand"
              }`}
            >
              {item.label}

              {isActive(item.href) && (
                <span className="absolute inset-x-0 -bottom-[2px] h-0.5 rounded-full bg-brand" />
              )}
            </Link>
          ))}
        </div>

        {/* Desktop authentication */}
        <div className="hidden items-center gap-3 lg:flex">
          {!isPending && !isLoggedIn && (
            <>
              <Link
                href="/login"
                className="rounded-xl px-4 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-surface-secondary"
              >
                Sign in
              </Link>

              <Link
                href="/register"
                className="inline-flex items-center gap-2 rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-brand-hover"
              >
                Become a donor
                <ArrowUpRight size={16} />
              </Link>
            </>
          )}

          {!isPending && isLoggedIn && (
            <div className="relative">
              <ProfileCard desktop />

              {userMenuOpen && <DesktopUserMenu />}
            </div>
          )}
        </div>

        {/* Mobile logged-in profile */}
        {!isPending && isLoggedIn ? (
          <div className="relative ml-auto max-w-[calc(100%-110px)] lg:hidden">
            <ProfileCard />

            {userMenuOpen && (
              <div className="absolute right-0 top-full z-50 mt-3 w-[min(320px,calc(100vw-40px))] rounded-2xl border border-border bg-white p-2 shadow-xl">
                <div className="space-y-1">
                  {visibleNavigation.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      onClick={closeMenus}
                      className={`block rounded-xl px-4 py-3 text-sm font-semibold transition-colors ${
                        isActive(item.href)
                          ? "bg-brand-light text-brand"
                          : "text-foreground-secondary hover:bg-surface-secondary"
                      }`}
                    >
                      {item.label}
                    </Link>
                  ))}

                  <div className="my-2 border-t border-border" />

                  <Link
                    href="/dashboard"
                    onClick={closeMenus}
                    className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-surface-secondary"
                  >
                    <LayoutDashboard size={18} />
                    Go to Dashboard
                  </Link>

                  <button
                    type="button"
                    onClick={handleLogout}
                    className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-danger transition-colors hover:bg-red-50"
                  >
                    <LogOut size={18} />
                    Sign Out
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          /* Mobile logged-out hamburger */
          <button
            type="button"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => {
              setMobileMenuOpen((previous) => !previous);
              setUserMenuOpen(false);
            }}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-border text-foreground transition-colors hover:bg-surface-secondary lg:hidden"
          >
            {mobileMenuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        )}
      </nav>

      {/* Mobile logged-out navigation */}
      {mobileMenuOpen && !isLoggedIn && (
        <div
          id="mobile-navigation"
          className="border-t border-border bg-white px-5 py-5 shadow-lg lg:hidden"
        >
          <div className="mx-auto flex max-w-[1440px] flex-col gap-2">
            {visibleNavigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                onClick={closeMenus}
                className={`rounded-xl px-4 py-3 text-sm font-semibold transition-colors ${
                  isActive(item.href)
                    ? "bg-brand-light text-brand"
                    : "text-foreground-secondary hover:bg-surface-secondary"
                }`}
              >
                {item.label}
              </Link>
            ))}

            <div className="my-2 border-t border-border" />

            <Link
              href="/login"
              onClick={closeMenus}
              className="rounded-xl px-4 py-3 text-sm font-semibold text-foreground hover:bg-surface-secondary"
            >
              Sign in
            </Link>

            <Link
              href="/register"
              onClick={closeMenus}
              className="flex items-center justify-center gap-2 rounded-xl bg-brand px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-hover"
            >
              Become a donor
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
