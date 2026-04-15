"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Package,
  ShoppingBag,
  Users,
  TrendingUp,
  ChevronRight,
  Plus,
  Zap,
  Clock,
  Award,
  Calendar,
  ArrowRight
} from "lucide-react";
import {
  BarChart,
  Bar,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import Skeleton, { SkeletonCard } from "@/components/ui/Skeleton";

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
    total: "4,250",
    status: "delivered",
    customer: "Patel Provisions"
  },
  {
    id: "ORD-92105",
    orderNumber: "#BM-92105",
    date: "Oct 10, 2023",
    total: "8,900",
    status: "shipped",
    customer: "Global Mart"
  },
];

const LiveClock = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 60000); // Update every minute
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex flex-col items-end text-right">
      <div className="flex items-center gap-2 text-primary mb-1">
        <Calendar className="h-3 w-3" />
        <span className="text-[10px] font-black uppercase tracking-widest leading-none">
          {time.toLocaleDateString([], { weekday: 'long', month: 'short', day: 'numeric' })}
        </span>
      </div>
      <p className="text-2xl font-black text-foreground tabular-nums tracking-tighter leading-none">
        {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true })}
      </p>
    </div>
  );
};

const VendorDashboard = () => {
  const { vendor, loading: authLoading } = useAuth();
  const router = useRouter();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(t);
  }, []);

  if (loading || authLoading) {
    return (
      <div className="flex-1">
        <div className="bg-white border-b border-black/5">
          <div className="container-ismart py-10">
            <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
              <div className="space-y-4">
                <Skeleton width={110} height={12} />
                <Skeleton width={400} height={48} />
                <Skeleton width={200} height={10} />
              </div>
              <div className="flex gap-10">
                <div className="space-y-2">
                  <Skeleton width={100} height={40} />
                  <Skeleton width={80} height={10} />
                </div>
                <Skeleton width={140} height={48} borderRadius={16} />
              </div>
            </div>
          </div>
        </div>

        <div className="container-ismart py-12">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-12">
            {[...Array(4)].map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>

          <div className="grid gap-12 lg:grid-cols-3">
            <div className="lg:col-span-2 space-y-8">
              <Skeleton width={200} height={24} />
              {[...Array(2)].map((_, i) => (
                <div key={i} className="h-32 rounded-[40px] border border-black/5 bg-white p-8 flex items-center justify-between">
                  <div className="flex items-center gap-6">
                    <Skeleton width={64} height={64} borderRadius={24} />
                    <div className="space-y-3">
                      <Skeleton width={180} height={16} />
                      <Skeleton width={120} height={10} />
                    </div>
                  </div>
                  <Skeleton width={100} height={40} />
                </div>
              ))}
            </div>
            <div className="space-y-8">
              <Skeleton width="100%" height={300} borderRadius={48} />
              <Skeleton width="100%" height={240} borderRadius={48} />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1">
      {/* Minimal Header */}
      <div className="bg-white border-b border-black/5">
        <div className="container-ismart py-10">
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">System Operational</span>
              </div>
              <h1 className="font-heading text-4xl font-black text-foreground tracking-tight md:text-5xl">
                Welcome, <span className="text-primary">{vendor?.name?.split(' ')[0] || "Partner"}</span>
              </h1>
              <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mt-2 flex items-center gap-2">
                 Bazar Mela Analytics Engine <ArrowRight className="h-3 w-3" /> Dashboard
              </p>
            </div>
            
            <div className="flex items-center gap-10">
              <LiveClock />
              <button
                onClick={() => router.push('/vendor/products')}
                className="flex h-12 items-center gap-3 px-6 rounded-2xl bg-primary text-white text-[10px] font-black uppercase tracking-widest shadow-xl shadow-primary/20 transition-all hover:scale-105 active:scale-95"
              >
                 <Plus className="h-4 w-4" /> New Listing
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="container-ismart py-12">
        <div className="space-y-12">
          {/* Main Analytics Grid */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: "Gross Revenue", value: "₹4.8L", sub: "+12% vs last month", icon: <TrendingUp className="h-5 w-5" />, color: "emerald" },
              { label: "Active Orders", value: "24", sub: "8 pending shipment", icon: <ShoppingBag className="h-5 w-5" />, color: "primary" },
              { label: "Partner Stores", value: "156", sub: "12 registered today", icon: <Users className="h-5 w-5" />, color: "blue" },
              { label: "Inventory Alert", value: "3 Stock-outs", sub: "Restock recommended", icon: <Clock className="h-5 w-5" />, color: "amber" },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="rounded-[32px] border border-black/5 bg-white p-8 shadow-sm transition-all hover:shadow-xl hover:-translate-y-1 group"
              >
                <div className="flex items-center justify-between mb-8">
                  <div className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-${stat.color === 'primary' ? 'primary/5' : stat.color + '-50'} text-${stat.color === 'primary' ? 'primary' : stat.color + '-600'}`}>
                    {stat.icon}
                  </div>
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary/50 opacity-0 group-hover:opacity-100 transition-opacity">
                    <ChevronRight className="h-4 w-4 text-muted-foreground" />
                  </div>
                </div>
                <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-1">{stat.label}</p>
                <p className="text-4xl font-black text-foreground tracking-tighter">{stat.value}</p>
                <div className="mt-4 flex items-center gap-2">
                   <div className={`h-1.5 w-1.5 rounded-full bg-${stat.color === 'primary' ? 'primary' : stat.color + '-500'}`} />
                   <p className="text-[9px] font-black uppercase tracking-widest text-muted-foreground">{stat.sub}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="grid gap-12 lg:grid-cols-3">
            {/* Primary Section: Orders */}
            <div className="lg:col-span-2 space-y-8">
              <div className="flex items-center justify-between">
                 <div className="flex items-center gap-3">
                   <h2 className="font-heading text-2xl font-black text-foreground">Recent Logistics</h2>
                   <span className="px-3 py-1 rounded-full bg-secondary text-[10px] font-black uppercase tracking-widest text-muted-foreground">2 Updates</span>
                 </div>
                 <Link href="/vendor/orders" className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-primary hover:underline">
                    Manage All <ArrowRight className="h-3 w-3" />
                 </Link>
              </div>

              <div className="space-y-4">
                {vendorOrders.map((order, i) => (
                  <motion.div
                    key={order.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="group relative flex flex-col sm:flex-row sm:items-center justify-between gap-6 rounded-[40px] border border-black/5 bg-white p-8 transition-all hover:border-primary/20 hover:shadow-2xl"
                  >
                    <div className="flex items-center gap-6">
                      <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-[24px] bg-secondary/50 text-muted-foreground transition-all group-hover:bg-primary/5 group-hover:text-primary">
                        <Package className="h-8 w-8" />
                      </div>
                      <div>
                         <div className="flex items-center gap-3 mb-1">
                            <span className="text-sm font-black text-foreground tracking-tight">{order.orderNumber}</span>
                            <span className={`px-2.5 py-0.5 rounded-lg text-[9px] font-black uppercase tracking-widest border ${
                              order.status === "delivered" ? "bg-emerald-50 text-emerald-600 border-emerald-100" : "bg-amber-50 text-amber-600 border-amber-100"
                            }`}>
                              {order.status}
                            </span>
                         </div>
                         <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
                           Store: <span className="text-foreground">{order.customer}</span> · {order.date}
                         </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-10">
                       <div className="text-right">
                          <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-1">Settlement</p>
                          <p className="text-2xl font-black text-foreground">₹{order.total}</p>
                       </div>
                       <button className="h-12 w-12 flex items-center justify-center rounded-2xl border border-black/5 text-muted-foreground hover:bg-primary hover:text-white hover:border-primary transition-all">
                          <ChevronRight className="h-5 w-5" />
                       </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Secondary Section: Analytics */}
            <div className="space-y-8">
              <h2 className="font-heading text-2xl font-black text-foreground">Performance</h2>
              
              <div className="rounded-[48px] border border-black/5 bg-white p-10 shadow-sm">
                 <div className="flex items-center justify-between mb-10">
                   <div>
                     <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-1">Revenue Trend</p>
                     <p className="text-2xl font-black text-foreground tracking-tight">Portfolio Growth</p>
                   </div>
                   <div className="p-3 bg-secondary/30 rounded-2xl">
                     <TrendingUp className="h-5 w-5 text-primary" />
                   </div>
                 </div>

                 <div className="h-48 w-full">
                   <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={vendorAnalytics.revenueByMonth}>
                      <Bar dataKey="revenue" radius={[6, 6, 0, 0]}>
                        {vendorAnalytics.revenueByMonth.map((entry, index) => (
                           <Cell 
                             key={`cell-${index}`} 
                             fill={index === vendorAnalytics.revenueByMonth.length - 1 ? "#f43f5e" : "#e5e7eb"} 
                           />
                        ))}
                      </Bar>
                      <Tooltip
                         cursor={{ fill: 'rgba(0,0,0,0.02)' }}
                         contentStyle={{ borderRadius: '24px', border: 'none', fontSize: '10px', fontWeight: 'bold', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                 </div>

                 <p className="mt-8 text-[10px] font-bold text-muted-foreground uppercase tracking-widest leading-relaxed">
                   Your sales are up <span className="text-emerald-500">14%</span> compared to June. Keep optimizing your catalog for better reach.
                 </p>
              </div>

              {/* Promo Card */}
              <div className="rounded-[48px] bg-primary p-10 text-white relative overflow-hidden group shadow-2xl shadow-primary/20">
                 <div className="relative z-10 flex flex-col gap-6">
                    <div className="h-14 w-14 flex items-center justify-center bg-white/10 rounded-[20px] backdrop-blur-md border border-white/10">
                      <Zap className="h-8 w-8 text-amber-300" />
                    </div>
                    <div>
                      <h3 className="font-heading text-2xl font-black mb-2">Express Seller</h3>
                      <p className="text-xs font-medium text-white/70 leading-relaxed">Boost your items to the top of search results with our priority fulfillment program.</p>
                    </div>
                    <button className="h-12 w-full rounded-2xl bg-white text-primary text-[10px] font-black uppercase tracking-widest shadow-xl transition-all hover:scale-105 active:scale-95">
                       Upgrade Catalog
                    </button>
                 </div>
                 <div className="absolute -right-10 -bottom-10 opacity-10 group-hover:scale-110 transition-transform duration-700">
                    <Award className="h-48 w-48" />
                 </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VendorDashboard;
