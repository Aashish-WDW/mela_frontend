"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { 
  Package, 
  ChevronRight, 
  Clock, 
  MapPin, 
  ArrowRight,
  TrendingUp,
  CheckCircle2,
  AlertCircle
} from "lucide-react";
import Link from "next/link";
import PageLayout from "@/components/layout/PageLayout";

const dummyOrders = [
  {
    id: "BM-92842",
    date: "Oct 12, 2023",
    total: 4250,
    status: "delivered",
    items: 12,
    deliveryType: "wholesale",
    deliverySlot: "9 AM - 12 PM"
  },
  {
    id: "BM-92105",
    date: "Oct 10, 2023",
    total: 890,
    status: "processing",
    items: 4,
    deliveryType: "express",
    deliverySlot: "Within 2 hours"
  },
  {
    id: "BM-91823",
    date: "Oct 05, 2023",
    total: 12400,
    status: "delivered",
    items: 45,
    deliveryType: "wholesale",
    deliverySlot: "2 PM - 5 PM"
  }
];

const OrdersPage = () => {
  const loading = false;

  const getStatusColor = (status: string) => {
    switch (status) {
      case "delivered": return "bg-green-100 text-green-700 border-green-200";
      case "processing": return "bg-blue-100 text-blue-700 border-blue-200";
      case "cancelled": return "bg-red-100 text-red-700 border-red-200";
      default: return "bg-gray-100 text-gray-700 border-gray-200";
    }
  };

  return (
    <PageLayout>
      <div className="bg-secondary/30 border-b border-black/5">
        <div className="container-ismart py-8">
          <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-2">
            <Link href="/" className="hover:text-primary transition-colors">Home</Link>
            <ChevronRight className="h-3 w-3" />
            <span className="text-foreground">My Orders</span>
          </div>
          <h1 className="font-heading text-3xl font-black text-foreground md:text-4xl">Order History</h1>
          <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest mt-1">Track your wholesale supply lifecycle</p>
        </div>
      </div>

      <div className="container-ismart py-10">
        {loading ? (
          <div className="space-y-4">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="h-32 w-full animate-pulse rounded-[32px] bg-secondary/50" />
            ))}
          </div>
        ) : dummyOrders.length === 0 ? (
          <div className="flex flex-col items-center py-20 text-center">
            <div className="h-24 w-24 rounded-full bg-secondary flex items-center justify-center mb-6">
              <Package className="h-10 w-10 text-muted-foreground" />
            </div>
            <h2 className="text-xl font-black text-foreground">No orders yet</h2>
            <p className="text-sm text-muted-foreground mt-2 max-w-xs">You haven't placed any wholesale orders with Bazar Mela yet.</p>
            <Link href="/browse" className="mt-8">
              <button className="h-12 px-8 rounded-2xl bg-primary text-white text-xs font-black uppercase tracking-widest shadow-xl shadow-primary/20">
                Start Sourcing
              </button>
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {dummyOrders.map((order, i) => (
              <motion.div
                key={order.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="group flex flex-col md:flex-row md:items-center justify-between gap-6 rounded-[32px] border border-black/5 bg-white p-6 transition-all hover:shadow-xl hover:border-primary/20"
              >
                <div className="flex items-center gap-6">
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-secondary transition-colors group-hover:bg-primary/5">
                    <Package className="h-8 w-8 text-primary" />
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-3">
                      <span className="text-lg font-black text-foreground uppercase tracking-wider">{order.id}</span>
                      <span className={`rounded-full border px-3 py-1 text-[10px] font-black uppercase tracking-widest ${getStatusColor(order.status)}`}>
                        {order.status}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
                      <span className="flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" /> {order.date}</span>
                      <span className="w-1 h-1 rounded-full bg-black/10" />
                      <span>{order.items} Items sourcing</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-4 md:gap-12">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                       <span className={`inline-flex items-center gap-1.5 rounded-lg border border-black/5 bg-secondary/30 px-3 py-1 text-[10px] font-black uppercase tracking-widest ${order.deliveryType === 'express' ? 'text-amber-600' : 'text-primary'}`}>
                        {order.deliveryType === 'express' ? <TrendingUp className="h-3 w-3" /> : <Package className="h-3 w-3" />}
                        {order.deliveryType}
                      </span>
                    </div>
                    <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest text-center">{order.deliverySlot}</p>
                  </div>
                  
                  <div className="text-right">
                    <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-1">Total Bill</p>
                    <p className="text-2xl font-black text-foreground">₹{order.total.toLocaleString()}</p>
                  </div>

                  <Link href={`/orders/${order.id}`} className="shrink-0">
                    <button className="flex h-12 w-12 items-center justify-center rounded-2xl border border-black/5 bg-white text-muted-foreground transition-all hover:border-primary hover:bg-primary hover:text-white hover:shadow-lg">
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Value Prop Banner */}
      <div className="container-ismart py-10">
        <div className="rounded-[40px] bg-primary p-8 md:p-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-1/3 h-full opacity-10 flex items-center justify-center">
             <TrendingUp className="h-64 w-64 text-white" />
          </div>
          <div className="relative z-10 grid gap-8 md:grid-cols-2 md:items-center">
            <div className="space-y-4">
               <h2 className="font-heading text-2xl font-black text-white md:text-3xl">Track Your Business Growth</h2>
               <p className="text-white/70 font-medium leading-relaxed">Download detailed GST invoices and analytics reports for all your wholesale transactions to help you manage your business better.</p>
            </div>
            <div className="flex flex-wrap gap-4">
              <button className="h-12 px-8 rounded-2xl bg-white text-primary text-[10px] font-black uppercase tracking-widest shadow-xl">
                 Get GST History
              </button>
               <button className="h-12 px-8 rounded-2xl border border-white/20 bg-white/5 text-white text-[10px] font-black uppercase tracking-widest backdrop-blur-md">
                 Sales Analytics
              </button>
            </div>
          </div>
        </div>
      </div>
    </PageLayout>
  );
};

export default OrdersPage;
