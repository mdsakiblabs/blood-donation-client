import Navbar from "@/components/shared/navbar";
import Footer from "@/components/shared/footer";
import { Suspense } from "react";
export default function PublicLayout({ children }) {
  return (
    <div className="flex min-h-screen flex-col">
      <Suspense fallback={<div className="h-20" />}>
        <Navbar />
      </Suspense>

      <main className="flex-1">{children}</main>

      <Footer />
    </div>
  );
}
