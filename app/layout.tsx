import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LaunchLens — Why isn't this product selling?",
  description:
    "Deep-research commercial diagnostics for MedTech and imaging products. Evidence-backed analysis of why products underperform.",
  openGraph: {
    title: "LaunchLens",
    description: "Why isn't this product selling?",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-paper text-ink antialiased">{children}</body>
    </html>
  );
}
