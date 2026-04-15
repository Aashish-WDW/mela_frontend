"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import Header from "./Header";
import Footer from "./Footer";
import Sidebar from "./Sidebar";

// Spring config — must match Sidebar.tsx exactly so they animate in sync
const SPRING = { type: "spring", stiffness: 250, damping: 35 } as const;

const PageLayout = ({ children }: { children: React.ReactNode }) => {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  // usePathname() is synchronous in App Router client components — no mounted dance needed
  const isDashboardRoute =
    pathname?.startsWith("/vendor") && !pathname?.startsWith("/vendor-portal");
  const isAuthRoute = pathname === "/login" || pathname === "/signup";

  if (isDashboardRoute) {
    return (
      <div className="flex min-h-screen bg-[#f7f7f8]">
        <Sidebar collapsed={collapsed} onToggle={() => setCollapsed((c) => !c)} />
        <motion.main
          className="flex-1 min-h-screen flex flex-col"
          animate={{ marginLeft: collapsed ? 72 : 260 }}
          transition={SPRING}
        >
          <div className="flex-1">{children}</div>
        </motion.main>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col">
      {!isAuthRoute && <Header />}
      <main className="flex-1">{children}</main>
      {!isAuthRoute && <Footer />}
    </div>
  );
};

export default PageLayout;
