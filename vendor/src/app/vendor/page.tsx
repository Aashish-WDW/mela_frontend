"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Package,
  ShoppingBag,
  Users,
  TrendingUp,
  ChevronRight,
  LayoutDashboard,
  Box,
  Settings,
  Plus,
  Zap,
  Clock,
  Award
} from "lucide-react";
import {
  BarChart,
  Bar,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import Link from "next/link";
import PageLayout from "@/components/layout/PageLayout";

const vendorAnalytics = {
  revenueByMonth: [
    { month: "Jan", revenue: 45000 },
    { month: "Feb", revenue: 52000 },
    { month: "Mar", revenue: 48000 },
    { month: "Apr", revenue: 61000 },
    { month: "May", revenue: 55000 },
    { month: "Jun", revenue: 67000 },
  ],
};

const vendorOrders = [
  {
    id: "ORD-92842",
    orderNumber: "#BM-92842",
    date: "Oct 12, 2023",
    total: 4250,
    status: "delivered",
  },
  {
    id: "ORD-92105",
    orderNumber: "#BM-92105",
    date: "Oct 10, 2023",
    total: 890,
    status: "shipped",
  },
];

const VendorDashboard = () => {
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("overview");

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(t);
  }, []);

  return (
    <PageLayout>
      <div className="bg-secondary/30 border-b border-black/5">
        <div className="container-ismart py-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-2">
                <span className="h-px w-6 bg-black/10" /> Vendor Partner Portal
              </div>
              <h1 className="font-heading text-3xl font-black text-foreground md:text-4xl">Welcome back, Suresh</h1>
              <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest mt-1">Your wholesale business overview for today</p>
            </div>
            <button className="flex h-12 items-center gap-3 px-6 rounded-2xl bg-primary text-white text-[10px] font-black uppercase tracking-widest shadow-xl shadow-primary/20 transition-all hover:scale-105">
               <Plus className="h-4 w-4" /> Add New Listing
            </button>
          </div>

          <div className="flex items-center gap-2 mt-8 overflow-x-auto pb-2 scrollbar-hide">
            {[
              { id: "overview", label: "Overview", icon: <LayoutDashboard className="h-4 w-4" /> },
              { id: "orders", label: "Live Orders", icon: <ShoppingBag className="h-4 w-4" /> },
              { id: "inventory", label: "Inventory", icon: <Box className="h-4 w-4" /> },
              { id: "analytics", label: "Analytics", icon: <TrendingUp className="h-4 w-4" /> },
              { id: "settings", label: "Profile", icon: <Settings className="h-4 w-4" /> },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 shrink-0 h-11 px-6 rounded-full text-[10px] font-black uppercase tracking-widest transition-all border ${
                  activeTab === tab.id
                    ? "bg-white border-black/5 text-primary shadow-lg"
                    : "text-muted-foreground hover:bg-white/50 border-transparent"
                }`}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="container-ismart py-10">
        {activeTab === "overview" && (
          <div className="space-y-8">
            {/* Stats Grid */}
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { label: "Total Revenue", value: "₹4.8L", sub: "+12.5% vs last month", icon: <TrendingUp className="h-5 w-5" />, color: "text-green-600", bg: "bg-green-50" },
                { label: "Today's Orders", value: "24", sub: "8 pending delivery", icon: <ShoppingBag className="h-5 w-5" />, color: "text-primary", bg: "bg-primary/5" },
                { label: "Active Retailers", value: "156", sub: "12 new this week", icon: <Users className="h-5 w-5" />, color: "text-blue-600", bg: "bg-blue-50" },
                { label: "Low Stock Items", value: "3", sub: "Alert: Rice, Oil", icon: <Box className="h-5 w-5" />, color: "text-amber-600", bg: "bg-amber-50" },
              ].map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="rounded-[32px] border border-black/5 bg-white p-8 shadow-sm transition-all hover:shadow-xl hover:translate-y-[-4px]"
                >
                  <div className={`flex h-12 w-12 items-center justify-center rounded-2xl mb-6 ${stat.bg} ${stat.color}`}>
                    {stat.icon}
                  </div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-1">{stat.label}</p>
                  <p className="text-3xl font-black text-foreground">{stat.value}</p>
                  <p className={`mt-3 text-[10px] font-bold uppercase tracking-wider ${stat.color}`}>{stat.sub}</p>
                </motion.div>
              ))}
            </div>

            <div className="grid gap-8 lg:grid-cols-3">
              {/* Recent Orders */}
              <div className="lg:col-span-2 space-y-6">
                <div className="flex items-center justify-between">
                   <h2 className="font-heading text-xl font-black text-foreground">Recent Activity</h2>
                   <Link href="/orders" className="text-[10px] font-black uppercase tracking-widest text-primary hover:underline">View All</Link>
                </div>

                <div className="space-y-4">
                  {vendorOrders.map((order, i) => (
                    <motion.div
                      key={order.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="group flex flex-col sm:flex-row sm:items-center justify-between gap-6 rounded-[32px] border border-black/5 bg-white p-6 transition-all hover:border-primary/20 hover:shadow-lg"
                    >
                      <div className="flex items-center gap-5">
                        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-secondary transition-colors group-hover:bg-primary/5">
                          <Package className="h-7 w-7 text-primary" />
                        </div>
                        <div>
                           <div className="flex items-center gap-3">
                              <span className="text-sm font-black text-foreground uppercase tracking-wider">{order.orderNumber}</span>
                              <span className={`px-2.5 py-0.5 rounded-lg text-[9px] font-black uppercase tracking-widest border ${
                                order.status === "delivered" ? "bg-green-50 text-green-600 border-green-100" : "bg-amber-50 text-amber-600 border-amber-100"
                              }`}>
                                {order.status}
                              </span>
                           </div>
                           <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mt-1">
                             Ordered by <span className="text-foreground">Patel Provisions</span> · {order.date}
                           </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-8">
                         <div className="text-right">
                            <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-1">Total Bill</p>
                            <p className="text-xl font-black text-foreground">₹{order.total}</p>
                         </div>
                         <button className="h-10 w-10 flex items-center justify-center rounded-xl border border-black/5 text-muted-foreground hover:bg-primary hover:text-white hover:border-primary transition-all">
                            <ChevronRight className="h-4 w-4" />
                         </button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Performance */}
              <div className="space-y-6">
                <h2 className="font-heading text-xl font-black text-foreground">Performance</h2>
                <div className="rounded-[40px] border border-black/5 bg-white p-8 shadow-sm">
                   <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-6">Revenue Trend (6m)</p>
                   <ResponsiveContainer width="100%" height={160}>
                    <BarChart data={vendorAnalytics.revenueByMonth}>
                      <Bar dataKey="revenue" fill="#f43f5e" radius={[4, 4, 0, 0]} />
                      <Tooltip
                         cursor={{ fill: 'rgba(0,0,0,0.02)' }}
                         contentStyle={{ borderRadius: '16px', border: 'none', fontSize: '10px', fontWeight: 'bold' }}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                  <Link href="/analytics">
                    <button className="mt-8 w-full h-12 rounded-2xl bg-secondary/50 text-xs font-black uppercase tracking-widest text-foreground hover:bg-secondary transition-all">
                      Detailed Charts
                    </button>
                  </Link>
                </div>

                <div className="rounded-[40px] bg-primary p-8 text-white relative overflow-hidden">
                   <div className="relative z-10 flex flex-col gap-4">
                      <Zap className="h-8 w-8 text-amber-400" />
                      <h3 className="font-heading text-xl font-black">Express Vendor Badge</h3>
                      <p className="text-xs font-medium text-white/70 leading-relaxed">You&apos;ve maintained a 98% next-day delivery rate. You&apos;re eligible for the Express Partner program!</p>
                      <button className="mt-2 h-10 w-fit px-6 rounded-xl bg-white text-primary text-[10px] font-black uppercase tracking-widest shadow-xl">
                         Apply Now
                      </button>
                   </div>
                   <div className="absolute -right-8 -bottom-8 opacity-10">
                      <Award className="h-32 w-32" />
                   </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab !== "overview" && (
           <div className="flex flex-col items-center py-20 text-center">
             <div className="h-24 w-24 rounded-full bg-secondary flex items-center justify-center mb-6">
               <Clock className="h-10 w-10 text-muted-foreground" />
             </div>
             <h2 className="text-xl font-black text-foreground">{activeTab.toUpperCase()} Section Coming Soon</h2>
             <p className="text-sm text-muted-foreground mt-2 max-w-xs">We are currently building the detailed {activeTab} section.</p>
           </div>
        )}
      </div>
    </PageLayout>
  );
};

export default VendorDashboard;
