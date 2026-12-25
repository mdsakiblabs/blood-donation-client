import { Geist, Geist_Mono } from "next/font/google";
import { Toaster } from "sonner";
import ChatbotWidget from "@/features/chatbot/components/chatbot-widget";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: {
    default: "BLOODLINE — Every Drop Matters",
    template: "%s | BLOODLINE",
  },
  description:
    "BLOODLINE connects blood donors with people in need. Find donors, create blood donation requests, and help save lives.",
  applicationName: "BLOODLINE",
  keywords: [
    "Blood Donation",
    "Blood Donors",
    "Find Blood Donors",
    "Blood Donation Bangladesh",
    "BLOODLINE",
  ],
  authors: [{ name: "BLOODLINE" }],
  openGraph: {
    title: "BLOODLINE — Every Drop Matters",
    description:
      "Connect with blood donors and help save lives. Every drop matters.",
    siteName: "BLOODLINE",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full font-sans">
        {children}
        <ChatbotWidget />

        <Toaster position="top-right" richColors closeButton duration={4000} />
      </body>
    </html>
  );
}
