import type { Metadata } from "next";
import "@/index.css";
import Providers from "./providers";
import Preloader from "@/components/layout/Preloader";

export const metadata: Metadata = {
  title: "Bazar Mela — B2B Wholesale Commerce",
  description:
    "B2B wholesale commerce platform connecting vendors and shopkeepers with transparent pricing and reliable delivery.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Preloader />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
