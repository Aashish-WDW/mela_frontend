"use client";

import PageLayout from "@/components/layout/PageLayout";

export default function VendorRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <PageLayout>{children}</PageLayout>;
}
