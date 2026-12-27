import type { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Dashboard — ReadmeForge AI",
  description: "Generate, edit, and export professional README files.",
};

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // The page reads the URL with useSearchParams, which needs a boundary to be built.
  return <Suspense>{children}</Suspense>;
}
