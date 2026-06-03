import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/layout/Sidebar";
import MobileNav from "@/components/layout/MobileNav";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "LearnSpace — Student Dashboard",
  description:
    "A next-generation learning dashboard to track courses, streaks, and activity.",
  keywords: ["learning", "education", "courses", "dashboard", "student"],
  authors: [{ name: "LearnSpace" }],
  openGraph: {
    title: "LearnSpace — Student Dashboard",
    description: "Track your learning journey with LearnSpace.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full`}>
      <body className="h-full antialiased overflow-hidden" style={{ background: "var(--bg-base)" }}>
        {/* Top header bar — visible on mobile */}
        <header
          className="md:hidden flex items-center justify-between px-4 py-3 shrink-0"
          style={{ borderBottom: "1px solid var(--border-subtle)" }}
        >
          <div className="flex items-center gap-2">
            <div
              className="w-7 h-7 rounded-lg flex items-center justify-center"
              style={{
                background: "linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))",
              }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                <path d="M6 12v5c3 3 9 3 12 0v-5" />
              </svg>
            </div>
            <span className="font-bold text-sm text-[var(--text-primary)]">LearnSpace</span>
          </div>
          <div
            className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white"
            style={{
              background: "linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))",
            }}
          >
            AJ
          </div>
        </header>

        {/* Main app shell */}
        <div className="flex h-full md:h-screen overflow-hidden">
          <Sidebar />
          <main
            className="flex-1 overflow-y-auto pb-16 md:pb-0"
            id="main-content"
            aria-label="Dashboard main content"
          >
            {children}
          </main>
        </div>

        {/* Mobile bottom nav */}
        <MobileNav />
      </body>
    </html>
  );
}
