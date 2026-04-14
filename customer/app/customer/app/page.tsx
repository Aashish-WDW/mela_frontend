"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  User, ShoppingCart, Package, Bell,
  ChevronRight, LogOut, Star, Shield,
  X, ArrowRight, BellOff, Edit3,
} from "lucide-react";
import PageLayout from "@/components/layout/PageLayout";
import { useAuth } from "@/contexts/AuthContext";
import { products } from "@/data/dummy";

interface PriceAlert {
  id: string;
  productId: string;
  productTitle: string;
  productImage: string;
  productUnit: string;
  currentPrice: number;
  targetPrice: number;
}

const initialAlerts: PriceAlert[] = [
  { id: "a1", productId: "1", productTitle: products[0].title, productImage: products[0].image, productUnit: products[0].unit, currentPrice: products[0].bulkPrice, targetPrice: 14 },
  { id: "a2", productId: "3", productTitle: products[2].title, productImage: products[2].image, productUnit: products[2].unit, currentPrice: products[2].bulkPrice, targetPrice: 68 },
  { id: "a3", productId: "5", productTitle: products[4].title, productImage: products[4].image, productUnit: products[4].unit, currentPrice: products[4].bulkPrice, targetPrice: 130 },
];

const capabilities = [
  { icon: "🛍️", label: "Browse & order from 1,200+ products", href: "/browse" },
  { icon: "🛒", label: "Manage your wholesale cart", href: "/cart" },
  { icon: "📦", label: "Track your order history", href: "/orders" },
  { icon: "📁", label: "Create and manage product bundles", href: "/customer/bundles" },
  { icon: "🔔", label: "Set price drop alerts on products", href: "/browse" },
];

const nextSteps = [
  { num: "01", title: "Complete your first order", desc: "Browse products and add them to your cart", href: "/browse" },
  { num: "02", title: "Set up a price alert", desc: "Get notified when a product price drops to your target", href: "/browse" },
  { num: "03", title: "Create a bundle", desc: "Group frequently ordered items for one-click reordering", href: "/customer/bundles" },
  { num: "04", title: "Explore delivery slots", desc: "Schedule bulk wholesale deliveries for your store", href: "/cart" },
];

export default function BuyerWorkspacePage() {
  const { user, logout } = useAuth();
  const [alerts, setAlerts] = useState<PriceAlert[]>(initialAlerts);

  const removeAlert = (id: string) => setAlerts((prev) => prev.filter((a) => a.id !== id));

  const summaryCards = [
    { icon: <Shield className="h-5 w-5 text-primary" />, label: "Your Role", value: "Buyer", bg: "bg-primary/5 border-primary/15" },
    { icon: <ShoppingCart className="h-5 w-5 text-blue-500" />, label: "Cart Items", value: "3", bg: "bg-blue-50 border-blue-100", href: "/cart" },
    { icon: <Package className="h-5 w-5 text-emerald-600" />, label: "Orders", value: "4", bg: "bg-emerald-50 border-emerald-100", href: "/orders" },
    { icon: <Bell className="h-5 w-5 text-amber-500" />, label: "Price Alerts", value: String(alerts.length), bg: "bg-amber-50 border-amber-100" },
  ];

  return (
    <PageLayout>
      <div className="container-ismart py-8 max-w-5xl">

        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
          className="mb-8 overflow-hidden rounded-[28px] bg-gradient-to-br from-primary to-orange-600 p-8 text-white shadow-2xl shadow-primary/25"
        >
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
            <div>
              <p className="text-white/70 text-xs font-bold uppercase tracking-widest mb-2">Buyer Workspace</p>
              <h1 className="font-heading text-3xl font-black leading-tight">Welcome back 👋</h1>
              <p className="mt-2 text-white/75 text-sm font-medium">{user ? `+91 ${user.phone}` : "Kumar General Store"}</p>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-sm border border-white/25">
                <User className="h-7 w-7 text-white" />
              </div>
              <button
                onClick={logout}
                className="flex items-center gap-2 rounded-xl bg-white/10 border border-white/20 px-4 py-2.5 text-sm font-bold text-white hover:bg-white/20 transition-colors"
              >
                <LogOut className="h-4 w-4" /> Sign Out
              </button>
            </div>
          </div>
        </motion.div>

        {/* Summary Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          {summaryCards.map((card, i) => (
            <motion.div key={card.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}>
              {card.href ? (
                <Link href={card.href} className={`block rounded-2xl border p-4 transition-all hover:scale-[1.03] hover:shadow-md ${card.bg}`}>
                  <div className="mb-2">{card.icon}</div>
                  <p className="text-2xl font-black text-foreground">{card.value}</p>
                  <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mt-0.5">{card.label}</p>
                </Link>
              ) : (
                <div className={`rounded-2xl border p-4 ${card.bg}`}>
                  <div className="mb-2">{card.icon}</div>
                  <p className="text-2xl font-black text-foreground">{card.value}</p>
                  <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mt-0.5">{card.label}</p>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Capabilities + Next Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}
            className="rounded-[24px] border border-border/60 bg-background p-6 shadow-sm">
            <h2 className="font-heading text-lg font-black text-foreground mb-4 flex items-center gap-2">
              <Star className="h-5 w-5 text-primary" /> Buyer Capabilities
            </h2>
            <div className="space-y-2">
              {capabilities.map((cap, i) => (
                <Link key={i} href={cap.href}
                  className="flex items-center justify-between rounded-xl bg-secondary/40 px-4 py-3 hover:bg-secondary transition-colors group">
                  <div className="flex items-center gap-3">
                    <span className="text-base">{cap.icon}</span>
                    <span className="text-sm font-semibold text-foreground">{cap.label}</span>
                  </div>
                  <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors shrink-0" />
                </Link>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25 }}
            className="rounded-[24px] border border-border/60 bg-background p-6 shadow-sm">
            <h2 className="font-heading text-lg font-black text-foreground mb-4 flex items-center gap-2">
              <ArrowRight className="h-5 w-5 text-primary" /> Next Steps
            </h2>
            <div className="space-y-2">
              {nextSteps.map((step, i) => (
                <Link key={i} href={step.href}
                  className="flex items-start gap-4 rounded-xl border border-border/40 p-3.5 hover:border-primary/30 hover:bg-primary/5 transition-all group">
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-[11px] font-black text-primary">
                    {step.num}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-foreground">{step.title}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{step.desc}</p>
                  </div>
                  <ChevronRight className="h-4 w-4 text-muted-foreground shrink-0 mt-1 group-hover:text-primary transition-colors" />
                </Link>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Price Alerts */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="rounded-[24px] border border-border/60 bg-background shadow-sm overflow-hidden">
          <div className="flex items-center justify-between px-6 py-5 border-b border-border/40 bg-amber-50/50">
            <h2 className="font-heading text-lg font-black text-foreground flex items-center gap-2">
              <Bell className="h-5 w-5 text-amber-500" />
              Price Alerts
              {alerts.length > 0 && (
                <span className="ml-1 rounded-full bg-amber-100 text-amber-700 px-2.5 py-0.5 text-xs font-bold border border-amber-200">
                  {alerts.length}
                </span>
              )}
            </h2>
            <Link href="/browse" className="flex items-center gap-1 text-xs font-bold text-primary hover:underline">
              <Edit3 className="h-3.5 w-3.5" /> Add Alert
            </Link>
          </div>

          {alerts.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center px-6">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-amber-50 mb-4">
                <BellOff className="h-7 w-7 text-amber-400" />
              </div>
              <p className="font-bold text-foreground">No price alerts set</p>
              <p className="text-sm text-muted-foreground mt-1 max-w-xs">Set a target price on any product and we'll notify you when it drops.</p>
              <Link href="/browse" className="mt-6 rounded-xl bg-primary px-6 py-2.5 text-sm font-bold text-primary-foreground shadow-md shadow-primary/20 hover:scale-[1.02] transition-transform inline-block">
                Browse Products
              </Link>
            </div>
          ) : (
            <div className="divide-y divide-border/40">
              <AnimatePresence>
                {alerts.map((alert, i) => {
                  const dropPercent = Math.round(((alert.currentPrice - alert.targetPrice) / alert.currentPrice) * 100);
                  return (
                    <motion.div key={alert.id} layout initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 40, scale: 0.96 }} transition={{ delay: i * 0.05 }}
                      className="flex items-center gap-4 px-6 py-4 hover:bg-secondary/30 transition-colors">
                      <div className="h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-border/40 bg-card p-1">
                        <img src={alert.productImage} alt={alert.productTitle} className="h-full w-full object-contain mix-blend-multiply" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <Link href={`/product/${alert.productId}`} className="text-sm font-bold text-foreground line-clamp-1 hover:text-primary transition-colors">
                          {alert.productTitle}
                        </Link>
                        <div className="flex flex-wrap items-center gap-2 mt-1">
                          <span className="text-xs text-muted-foreground font-medium">
                            Current: <span className="font-bold text-foreground">₹{alert.currentPrice}/{alert.productUnit}</span>
                          </span>
                          <span className="text-xs font-bold text-amber-700 bg-amber-50 rounded-full px-2 py-0.5 border border-amber-100">
                            Alert at ₹{alert.targetPrice}
                          </span>
                          <span className="text-xs text-muted-foreground">({dropPercent}% drop needed)</span>
                        </div>
                      </div>
                      <button onClick={() => removeAlert(alert.id)} aria-label="Remove alert"
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-destructive/10 text-destructive hover:bg-destructive hover:text-white transition-colors">
                        <X className="h-4 w-4" />
                      </button>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
          )}
        </motion.div>

      </div>
    </PageLayout>
  );
}
