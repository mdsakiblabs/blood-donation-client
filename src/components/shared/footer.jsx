import Link from "next/link";
import { ArrowUpRight, Droplet, Heart, Mail, MapPin } from "lucide-react";

import BrandLogo from "./brand-logo";

const footerLinks = {
  platform: [
    { label: "Find Blood", href: "/requests" },
    { label: "Find Donors", href: "/donors" },
    { label: "Become a Donor", href: "/register" },
  ],
  account: [
    { label: "Sign In", href: "/login" },
    { label: "Create Account", href: "/register" },
    { label: "Dashboard", href: "/dashboard" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-[#171B25] text-white">
      <div className="mx-auto max-w-[1440px] px-5 pb-8 pt-16 sm:px-8 lg:px-12">
        <div className="grid gap-12 border-b border-white/10 pb-12 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr]">
          <div className="mx-auto max-w-sm text-center lg:mx-0 lg:text-left">
            <div className="flex justify-center lg:justify-start">
              <BrandLogo light />
            </div>

            <p className="mt-6 text-sm leading-7 text-white/60">
              A little act of kindness can make a lifetime of difference.
              Connect with blood donors and help someone get a second chance at
              life.
            </p>

            <Link
              href="/register"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-[#F28BA5]"
            >
              Join our community
              <ArrowUpRight size={16} />
            </Link>
          </div>

          <div className="text-center lg:text-left">
            <h3 className="text-sm font-bold">Explore</h3>

            <ul className="mt-5 space-y-4">
              {footerLinks.platform.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/60 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="text-center lg:text-left">
            <h3 className="text-sm font-bold">Your Account</h3>

            <ul className="mt-5 space-y-4">
              {footerLinks.account.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/60 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="text-center lg:text-left">
            <h3 className="text-sm font-bold">Get in touch</h3>

            <ul className="mt-5 space-y-4">
              <li className="flex items-center justify-center gap-3 lg:justify-start text-sm text-white/60">
                <MapPin size={17} className="mt-0.5 shrink-0 text-[#F28BA5]" />
                <span>Bangladesh</span>
              </li>

              <li className="flex items-start gap-3 lg:justify-startflex items-center justify-center gap-3 lg:justify-start text-sm text-white/60">
                <Mail size={17} className="mt-0.5 shrink-0 text-[#F28BA5]" />
                <span>Contact information coming soon</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center gap-4 pt-7 text-center text-xs text-white/50 sm:flex-row sm:justify-between sm:text-left">
          <p>© 2026 BLOODLINE. All rights reserved.</p>

          <p className="inline-flex items-center gap-1.5">
            Made with{" "}
            <Heart size={13} className="fill-[#F28BA5] text-[#F28BA5]" /> for
            humanity
          </p>
        </div>
      </div>
    </footer>
  );
}
