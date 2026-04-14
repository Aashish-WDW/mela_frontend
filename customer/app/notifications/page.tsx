"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  BellOff, Package, TrendingDown, Tag, Settings,
  ChevronRight, X, Check, CheckCheck,
} from "lucide-react";
import PageLayout from "@/components/layout/PageLayout";

type NotifCategory = "all" | "orders" | "price_alerts" | "deals" | "system";

interface Notification {
  id: string;
  category: Exclude<NotifCategory, "all">;
  iconBg: string;
  iconKey: "package" | "trend" | "tag" | "settings";
  title: string;
  body: string;
  time: string;
  date: "today" | "yesterday" | "earlier";
  read: boolean;
  href?: string;
  meta?: string;
}

const initialNotifications: Notification[] = [
  { id: "n1",  category: "orders",       iconBg: "bg-blue-100 text-blue-600",    iconKey: "package",  title: "Order Dispatched",       body: "Your order #BZM-2025-00148 has been picked up and is on the way.",                         time: "9:42 AM",  date: "today",     read: false, href: "/orders",             meta: "#BZM-2025-00148" },
  { id: "n2",  category: "price_alerts", iconBg: "bg-amber-100 text-amber-600",  iconKey: "trend",    title: "Price Drop Alert",        body: "Tata Salt 1kg dropped to ₹14/kg — your target price reached!",                           time: "8:15 AM",  date: "today",     read: false, href: "/product/1",          meta: "₹14/kg" },
  { id: "n3",  category: "deals",        iconBg: "bg-rose-100 text-rose-600",    iconKey: "tag",      title: "Flash Deal: Amul Butter", body: "Limited-time offer: 15% off on Amul Butter 500g. Ends in 3 hours.",                      time: "7:00 AM",  date: "today",     read: false, href: "/browse",             meta: "15% off" },
  { id: "n4",  category: "orders",       iconBg: "bg-emerald-100 text-emerald-600", iconKey: "package", title: "Order Delivered",       body: "Order #BZM-2025-00147 was successfully delivered. Rate your experience.",               time: "6:30 AM",  date: "today",     read: true,  href: "/orders",             meta: "#BZM-2025-00147" },
  { id: "n5",  category: "price_alerts", iconBg: "bg-amber-100 text-amber-600",  iconKey: "trend",    title: "Price Drop Alert",        body: "Dettol Handwash 900ml is now ₹135 — ₹5 below your alert target.",                        time: "3:20 PM",  date: "yesterday", read: true,  href: "/product/5",          meta: "₹135" },
  { id: "n6",  category: "deals",        iconBg: "bg-rose-100 text-rose-600",    iconKey: "tag",      title: "Weekend Deal Bundle",     body: "Save up to 20% on Snacks & Beverages this weekend. Shop before Sunday.",                 time: "12:00 PM", date: "yesterday", read: true,  href: "/browse" },
  { id: "n7",  category: "orders",       iconBg: "bg-purple-100 text-purple-600", iconKey: "package", title: "Order Confirmed",         body: "Order #BZM-2025-00149 is confirmed and being prepared for dispatch.",                   time: "10:05 AM", date: "yesterday", read: true,  href: "/orders",             meta: "#BZM-2025-00149" },
  { id: "n8",  category: "system",       iconBg: "bg-slate-100 text-slate-600",  iconKey: "settings", title: "Profile Verified",        body: "Your shop profile and GSTIN have been verified. You can now access all features.",       time: "9:00 AM",  date: "yesterday", read: true },
  { id: "n9",  category: "orders",       iconBg: "bg-amber-100 text-amber-700",  iconKey: "package",  title: "Payment Pending",         body: "Order #BZM-2025-00150 is awaiting payment confirmation.",                               time: "2:45 PM",  date: "earlier",   read: true,  href: "/orders",             meta: "#BZM-2025-00150" },
  { id: "n10", category: "price_alerts", iconBg: "bg-amber-100 text-amber-600",  iconKey: "trend",    title: "Price Alert Set",         body: "You set a price alert for Red Label Tea 500g at ₹170.",                                  time: "11:30 AM", date: "earlier",   read: true,  href: "/product/9" },
  { id: "n11", category: "deals",        iconBg: "bg-rose-100 text-rose-600",    iconKey: "tag",      title: "New Arrivals in Grocery", body: "12 new products added in Grocery & Staples. Check out the latest listings.",            time: "9:00 AM",  date: "earlier",   read: true,  href: "/browse?category=1" },
  { id: "n12", category: "system",       iconBg: "bg-slate-100 text-slate-600",  iconKey: "settings", title: "App Update Available",    body: "A new version of Bazar Mela is available with performance improvements.",               time: "8:00 AM",  date: "earlier",   read: true },
];

function NotifIcon({ k, className }: { k: Notification["iconKey"]; className?: string }) {
  if (k === "package")  return <Package   className={className ?? "h-5 w-5"} />;
  if (k === "trend")    return <TrendingDown className={className ?? "h-5 w-5"} />;
  if (k === "tag")      return <Tag       className={className ?? "h-5 w-5"} />;
  return                       <Settings  className={className ?? "h-5 w-5"} />;
}

const tabs: { key: NotifCategory; label: string }[] = [
  { key: "all",          label: "All" },
  { key: "orders",       label: "Orders" },
  { key: "price_alerts", label: "Price Alerts" },
  { key: "deals",        label: "Deals" },
  { key: "system",       label: "System" },
];

const dateLabel = { today: "Today", yesterday: "Yesterday", earlier: "Earlier" };

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState<Notification[]>(initialNotifications);
  const [activeTab, setActiveTab]         = useState<NotifCategory>("all");
  const [hoveredId, setHoveredId]         = useState<string | null>(null);

  const markRead   = (id: string) => setNotifications((p) => p.map((n) => n.id === id ? { ...n, read: true } : n));
  const dismiss    = (id: string) => setNotifications((p) => p.filter((n) => n.id !== id));
  const markAllRead = ()          => setNotifications((p) => p.map((n) => ({ ...n, read: true })));
  const clearRead  = ()           => setNotifications((p) => p.filter((n) => !n.read));

  const filtered = activeTab === "all" ? notifications : notifications.filter((n) => n.category === activeTab);

  const unreadCount = (cat: NotifCategory) =>
    cat === "all"
      ? notifications.filter((n) => !n.read).length
      : notifications.filter((n) => n.category === cat && !n.read).length;

  const totalUnread = unreadCount("all");

  const groups = (["today", "yesterday", "earlier"] as const).map((d) => ({
    key: d,
    items: filtered.filter((n) => n.date === d),
  }));

  return (
    <PageLayout>
      {/* Page header */}
      <div className="bg-secondary/30 border-b border-black/5">
        <div className="container-ismart py-8">
          <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-2">
            <Link href="/" className="hover:text-primary transition-colors">Home</Link>
            <ChevronRight className="h-3 w-3" />
            <span className="text-foreground">Notifications</span>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <h1 className="font-heading text-3xl font-black text-foreground md:text-4xl">Notifications</h1>
              {totalUnread > 0 && (
                <span className="flex h-7 min-w-[28px] items-center justify-center rounded-full bg-primary px-2 text-xs font-black text-white">
                  {totalUnread}
                </span>
              )}
            </div>
            <div className="flex items-center gap-2">
              {totalUnread > 0 && (
                <button onClick={markAllRead} className="flex items-center gap-1.5 rounded-xl border border-border px-4 py-2 text-xs font-bold text-foreground hover:bg-secondary transition-colors">
                  <CheckCheck className="h-3.5 w-3.5" /> Mark all read
                </button>
              )}
              {notifications.some((n) => n.read) && (
                <button onClick={clearRead} className="flex items-center gap-1.5 rounded-xl border border-border px-4 py-2 text-xs font-bold text-muted-foreground hover:bg-secondary transition-colors">
                  <X className="h-3.5 w-3.5" /> Clear read
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="container-ismart py-6 max-w-3xl">
        {/* Tabs */}
        <div className="mb-6 flex items-center gap-2 overflow-x-auto scrollbar-hide pb-1">
          {tabs.map((tab) => {
            const count = unreadCount(tab.key);
            return (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition-all ${
                  activeTab === tab.key ? "bg-primary text-white shadow-md shadow-primary/20" : "bg-secondary text-muted-foreground hover:bg-border/60"
                }`}
              >
                {tab.label}
                {count > 0 && (
                  <span className={`flex h-4 min-w-[16px] items-center justify-center rounded-full px-1 text-[9px] font-black ${
                    activeTab === tab.key ? "bg-white/25 text-white" : "bg-primary/15 text-primary"
                  }`}>
                    {count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* List */}
        {filtered.length === 0 ? (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center py-24 text-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-secondary mb-6">
              <BellOff className="h-9 w-9 text-muted-foreground" />
            </div>
            <p className="font-bold text-foreground">No notifications here</p>
            <p className="text-sm text-muted-foreground mt-1">You're all caught up!</p>
          </motion.div>
        ) : (
          <div className="space-y-8">
            {groups.map(({ key, items }) => {
              if (items.length === 0) return null;
              return (
                <div key={key}>
                  <p className="mb-3 text-[10px] font-black uppercase tracking-widest text-muted-foreground">
                    {dateLabel[key]}
                  </p>
                  <div className="space-y-2">
                    <AnimatePresence>
                      {items.map((notif) => (
                        <motion.div
                          key={notif.id}
                          layout
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, x: 40, scale: 0.96 }}
                          onMouseEnter={() => setHoveredId(notif.id)}
                          onMouseLeave={() => setHoveredId(null)}
                          className={`relative flex items-start gap-4 rounded-2xl border p-4 transition-all ${
                            !notif.read
                              ? "border-primary/20 bg-primary/5 shadow-sm"
                              : "border-border/40 bg-background hover:bg-secondary/30"
                          }`}
                        >
                          <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${notif.iconBg}`}>
                            <NotifIcon k={notif.iconKey} />
                          </div>

                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-2 flex-wrap">
                              <div className="flex items-center gap-2 flex-wrap">
                                <p className="text-sm font-bold text-foreground">{notif.title}</p>
                                {notif.meta && (
                                  <span className="rounded-full bg-secondary px-2 py-0.5 text-[10px] font-bold text-muted-foreground">
                                    {notif.meta}
                                  </span>
                                )}
                              </div>
                              <span className="shrink-0 text-[10px] text-muted-foreground font-medium">{notif.time}</span>
                            </div>
                            <p className="mt-0.5 text-xs text-muted-foreground leading-relaxed">{notif.body}</p>
                            <div className="mt-2 flex items-center gap-3">
                              {notif.href && (
                                <Link href={notif.href} className="text-[10px] font-black uppercase tracking-wider text-primary hover:underline">
                                  View
                                </Link>
                              )}
                              {!notif.read && (
                                <button
                                  onClick={() => markRead(notif.id)}
                                  className="flex items-center gap-1 text-[10px] font-black uppercase tracking-wider text-muted-foreground hover:text-foreground transition-colors"
                                >
                                  <Check className="h-3 w-3" /> Mark read
                                </button>
                              )}
                            </div>
                          </div>

                          <AnimatePresence>
                            {hoveredId === notif.id && (
                              <motion.button
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.8 }}
                                onClick={() => dismiss(notif.id)}
                                className="absolute right-3 top-3 flex h-6 w-6 items-center justify-center rounded-full bg-secondary text-muted-foreground hover:bg-border hover:text-foreground transition-colors"
                              >
                                <X className="h-3 w-3" />
                              </motion.button>
                            )}
                          </AnimatePresence>

                          {!notif.read && (
                            <span className="absolute right-4 top-4 h-2 w-2 rounded-full bg-primary" />
                          )}
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </PageLayout>
  );
}
