"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  TrendingUp,
  Settings,
  LogOut,
  Bell,
  ChevronRight,
  BadgeCheck,
  PanelLeftClose,
  PanelLeft,
  Image as ImageIcon,
} from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";

// Must match PageLayout.tsx SPRING constant
const SPRING = { type: "spring", stiffness: 250, damping: 35 } as const;

interface SidebarProps {
  collapsed?: boolean;
  onToggle?: () => void;
}

const navSections = [
  {
    label: "Marketplace",
    links: [
      { label: "Overview",      href: "/vendor",               icon: LayoutDashboard, badge: 0 },
      { label: "Notifications", href: "/vendor/notifications", icon: Bell,            badge: 3 },
    ],
  },
  {
    label: "Store",
    links: [
      { label: "Products",     href: "/vendor/products",  icon: Package,    badge: 0 },
      { label: "Approvals",    href: "/vendor/approvals", icon: BadgeCheck, badge: 2 },
      { label: "Orders",       href: "/vendor/orders",    icon: ShoppingBag, badge: 0 },
      { label: "Media Bucket", href: "/vendor/media",     icon: ImageIcon,  badge: 0 },
      { label: "Analytics",    href: "/vendor/analytics", icon: TrendingUp, badge: 0 },
    ],
  },
  {
    label: "Account",
    links: [
      { label: "Profile", href: "/vendor/settings", icon: Settings, badge: 0 },
    ],
  },
];

export default function Sidebar({ collapsed = false, onToggle }: SidebarProps) {
  const pathname = usePathname();
  const { logout, vendor } = useAuth();
  const initial = vendor?.name ? vendor.name[0].toUpperCase() : "V";

  return (
    // No overflow-hidden here — the toggle button sits on the right edge and must not be clipped.
    // The inner content wrapper carries overflow-hidden instead.
    <motion.aside
      className="fixed left-0 top-0 z-40 hidden lg:flex h-screen flex-col bg-white border-r border-black/[0.06]"
      animate={{ width: collapsed ? 72 : 260 }}
      transition={SPRING}
    >
      {/* Toggle button — positioned on the right edge of the aside.
          Must be a sibling of the overflow-hidden content wrapper, not inside it. */}
      <button
        onClick={onToggle}
        className="absolute right-0 top-9 translate-x-1/2 z-50 flex h-7 w-7 items-center justify-center rounded-full bg-white border border-black/[0.08] shadow-md text-muted-foreground hover:text-primary hover:shadow-lg transition-all"
      >
        {collapsed
          ? <PanelLeft className="h-3.5 w-3.5" />
          : <PanelLeftClose className="h-3.5 w-3.5" />}
      </button>

      {/* Inner wrapper clips animated text so it doesn't overflow the sidebar width */}
      <div className="flex flex-col h-full w-full overflow-hidden">

        {/* ── Logo ──────────────────────────────────────────────── */}
        <div className="flex h-[72px] shrink-0 items-center border-b border-black/[0.06] px-4">
          <Link href="/vendor" className="flex items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary shadow-lg shadow-primary/30 overflow-hidden">
              <img src="/logo.png" alt="Bazar Mela" className="h-full w-full object-contain" />
            </div>
            <div className="overflow-hidden whitespace-nowrap">
              <motion.div
                animate={{ opacity: collapsed ? 0 : 1, x: collapsed ? -6 : 0 }}
                transition={{ duration: 0.15 }}
              >
                <p className="text-xs font-black text-foreground tracking-tight leading-none">Bazar Mela</p>
                <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest leading-none mt-1">
                  Vendor Portal
                </p>
              </motion.div>
            </div>
          </Link>
        </div>

        {/* ── Navigation ────────────────────────────────────────── */}
        <nav className="flex-1 overflow-y-auto py-5 space-y-5 px-3">
          {navSections.map((section) => (
            <div key={section.label}>
              <div className="overflow-hidden">
                <motion.p
                  animate={{ opacity: collapsed ? 0 : 1 }}
                  transition={{ duration: 0.15 }}
                  className="px-3 mb-1.5 text-[9px] font-black uppercase tracking-[0.18em] text-muted-foreground/50 whitespace-nowrap"
                >
                  {section.label}
                </motion.p>
              </div>

              <ul className="space-y-0.5">
                {section.links.map((link) => {
                  const Icon = link.icon;
                  const isActive = pathname === link.href;
                  const hasBadge = link.badge > 0;

                  return (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        title={collapsed ? link.label : undefined}
                        className={`group relative flex items-center rounded-2xl transition-colors duration-150 ${
                          collapsed ? "justify-center p-3" : "gap-3 px-3 py-2.5"
                        } ${
                          isActive
                            ? "bg-primary text-white shadow-lg shadow-primary/20"
                            : "text-muted-foreground hover:bg-secondary/60 hover:text-foreground"
                        }`}
                      >
                        {/* Collapsed badge dot */}
                        {collapsed && hasBadge && !isActive && (
                          <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-primary border-2 border-white" />
                        )}

                        <Icon
                          className={`h-[18px] w-[18px] shrink-0 ${
                            isActive
                              ? "text-white"
                              : "text-muted-foreground group-hover:text-foreground"
                          }`}
                        />

                        {/* Label + badge + chevron — hidden when collapsed via opacity+width */}
                        <motion.span
                          animate={{ opacity: collapsed ? 0 : 1 }}
                          transition={{ duration: 0.12 }}
                          className="flex flex-1 items-center gap-2 overflow-hidden whitespace-nowrap"
                        >
                          <span className="flex-1 text-[11px] font-black uppercase tracking-widest">
                            {link.label}
                          </span>

                          {hasBadge && !isActive && (
                            <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-primary text-[9px] font-black text-white px-1.5 shadow-sm shrink-0">
                              {link.badge}
                            </span>
                          )}

                          {isActive && (
                            <motion.span
                              // Unique layoutId per href — prevents framer-motion fighting itself
                              layoutId={`chevron-${link.href}`}
                              transition={SPRING}
                            >
                              <ChevronRight className="h-3.5 w-3.5 text-white/60 shrink-0" />
                            </motion.span>
                          )}
                        </motion.span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>

        {/* ── Profile card ──────────────────────────────────────── */}
        <div className="shrink-0 p-3 border-t border-black/[0.06]">
          <div className="rounded-[20px] bg-secondary/40 p-3">
            <div className="flex items-center gap-3 overflow-hidden">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[14px] bg-primary text-white text-sm font-black shadow-md shadow-primary/25">
                {initial}
              </div>
              <motion.div
                animate={{ opacity: collapsed ? 0 : 1, x: collapsed ? -8 : 0 }}
                transition={{ duration: 0.15 }}
                className="flex-1 min-w-0 overflow-hidden"
              >
                <p className="text-[11px] font-black text-foreground uppercase tracking-wide truncate leading-tight whitespace-nowrap">
                  {vendor?.name || "Bazar Partner"}
                </p>
                <span className="inline-flex items-center gap-1 mt-0.5">
                  <BadgeCheck className="h-3 w-3 text-emerald-500 shrink-0" />
                  <span className="text-[9px] font-black uppercase tracking-widest text-emerald-600 whitespace-nowrap">
                    Verified Seller
                  </span>
                </span>
              </motion.div>
            </div>

            {/* Single logout button — animates between expanded and icon-only states */}
            <motion.button
              onClick={logout}
              animate={collapsed
                ? { marginTop: 8, paddingLeft: 0, paddingRight: 0 }
                : { marginTop: 12, paddingLeft: 16, paddingRight: 16 }
              }
              transition={{ duration: 0.15 }}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-white py-2.5 text-[10px] font-black uppercase tracking-widest text-muted-foreground border border-black/[0.06] transition-colors hover:border-rose-200 hover:bg-rose-50 hover:text-rose-500"
            >
              <LogOut className="h-3.5 w-3.5 shrink-0" />
              <motion.span
                animate={{ opacity: collapsed ? 0 : 1, width: collapsed ? 0 : "auto" }}
                transition={{ duration: 0.12 }}
                className="overflow-hidden whitespace-nowrap"
              >
                Sign Out
              </motion.span>
            </motion.button>
          </div>
        </div>

      </div>
    </motion.aside>
  );
}
