"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShoppingBag,
  Search,
  Filter,
  ArrowUpDown,
  MoreVertical,
  Eye,
  Truck,
  CheckCircle2,
  AlertCircle,
  XCircle,
  Clock,
  Download,
  Printer,
  ChevronRight,
  ArrowRight,
  User,
  Package,
  Calendar
} from "lucide-react";

// --- Mock Orders Data ---
const mockOrders = [
  {
    id: "ORD-7241",
    customer: "Arjun Sharma",
    date: "Feb 24, 2024",
    items: 3,
    total: 1240,
    status: "processing",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1780&auto=format&fit=crop"
  },
  {
    id: "ORD-7240",
    customer: "Priya Patel",
    date: "Feb 24, 2024",
    items: 1,
    total: 899,
    status: "shipped",
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?q=80&w=1926&auto=format&fit=crop"
  },
  {
    id: "ORD-7239",
    customer: "Rahul Verma",
    date: "Feb 23, 2024",
    items: 2,
    total: 3500,
    status: "delivered",
    image: "https://images.unsplash.com/photo-1594932224031-9ffb0d96ee67?q=80&w=1780&auto=format&fit=crop"
  },
  {
    id: "ORD-7238",
    customer: "Sneha Reddy",
    date: "Feb 23, 2024",
    items: 5,
    total: 780,
    status: "cancelled",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=1887&auto=format&fit=crop"
  },
  {
    id: "ORD-7237",
    customer: "Vikram Singh",
    date: "Feb 22, 2024",
    items: 2,
    total: 1599,
    status: "pending",
    image: "https://images.unsplash.com/photo-1624222247344-550fb60583dc?q=80&w=1770&auto=format&fit=crop"
  }
];

const StatusBadge = ({ status }: { status: string }) => {
  switch (status) {
    case "delivered":
      return (
        <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-[10px] font-black uppercase tracking-widest text-emerald-600 border border-emerald-100">
          <CheckCircle2 className="h-3 w-3" /> Delivered
        </span>
      );
    case "shipped":
      return (
        <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-[10px] font-black uppercase tracking-widest text-blue-600 border border-blue-100">
          <Truck className="h-3 w-3" /> Shipped
        </span>
      );
    case "processing":
      return (
        <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-[10px] font-black uppercase tracking-widest text-primary border border-primary/10">
          <Clock className="h-3 w-3" /> Processing
        </span>
      );
    case "pending":
      return (
        <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 text-[10px] font-black uppercase tracking-widest text-amber-600 border border-amber-100">
          <AlertCircle className="h-3 w-3" /> Pending
        </span>
      );
    case "cancelled":
      return (
        <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-50 text-[10px] font-black uppercase tracking-widest text-rose-600 border border-rose-100">
          <XCircle className="h-3 w-3" /> Cancelled
        </span>
      );
    default:
      return null;
  }
};

export default function OrdersPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState("All");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(t);
  }, []);

  const filteredOrders = mockOrders.filter(order => {
    const matchesSearch = order.id.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         order.customer.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTab = activeTab === "All" || order.status === activeTab.toLowerCase();
    return matchesSearch && matchesTab;
  });

  if (loading) {
    return (
      <div className="flex-1">
        <div className="flex h-[80vh] items-center justify-center">
          <div className="flex flex-col items-center gap-4">
            <div className="h-12 w-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
            <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Syncing Orders...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1">
      {/* Premium Header */}
      <div className="bg-white border-b border-black/5">
        <div className="container-ismart py-10">
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <ShoppingBag className="h-4 w-4 text-primary" />
                <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Order Management</span>
              </div>
              <h1 className="font-heading text-4xl font-black text-foreground tracking-tight md:text-5xl">Store Orders</h1>
              <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mt-2 flex items-center gap-2">
                 Bazar Mela Logistics <ArrowRight className="h-3 w-3" /> Track Shipments
              </p>
            </div>
            
            <div className="flex items-center gap-3">
              <button className="flex h-12 items-center gap-3 px-6 rounded-2xl bg-secondary/50 text-[10px] font-black uppercase tracking-widest text-foreground hover:bg-secondary transition-all">
                <Download className="h-4 w-4" /> Export CSV
              </button>
              <button className="flex h-12 items-center gap-3 px-6 rounded-2xl bg-primary text-white text-[10px] font-black uppercase tracking-widest shadow-xl shadow-primary/20 transition-all hover:scale-105 active:scale-95">
                <Printer className="h-4 w-4" /> Batch Print
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="container-ismart py-12">
        {/* Order Summary Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          {[
            { label: "Active Orders", value: 42, icon: <Clock className="h-5 w-5" />, color: "primary" },
            { label: "Pending Shipments", value: 18, icon: <Truck className="h-5 w-5" />, color: "amber" },
            { label: "Revenue (MTD)", value: "₹4.2L", icon: <Package className="h-5 w-5" />, color: "emerald" },
            { label: "Completed Today", value: 12, icon: <CheckCircle2 className="h-5 w-5" />, color: "blue" },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="p-8 rounded-[40px] bg-white border border-black/5 shadow-sm hover:shadow-xl transition-all"
            >
              <div className={`p-3 rounded-2xl bg-secondary/50 text-foreground w-fit mb-6`}>
                {stat.icon}
              </div>
              <h3 className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-1">{stat.label}</h3>
              <p className="text-4xl font-black text-foreground tracking-tighter">{stat.value}</p>
            </motion.div>
          ))}
        </div>

        {/* Filters & Tabs */}
        <div className="flex flex-col gap-8 mb-10">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="flex items-center gap-1 p-1 bg-secondary/30 rounded-2xl border border-black/5 w-full md:w-auto">
              {["All", "Pending", "Processing", "Shipped", "Delivered"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`flex-1 md:flex-none px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                    activeTab === tab 
                      ? "bg-white text-primary shadow-sm" 
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-96">
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input 
                type="text" 
                placeholder="Search Order ID, Customer..."
                className="w-full h-14 pl-14 pr-6 rounded-2xl bg-white border border-black/5 focus:outline-none focus:ring-4 focus:ring-primary/5 transition-all font-medium text-sm"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Orders Table */}
        <div className="bg-white rounded-[48px] border border-black/5 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-secondary/20 border-b border-black/5">
                  <th className="px-10 py-6 text-[10px] font-black uppercase tracking-widest text-muted-foreground">Order Details</th>
                  <th className="px-6 py-6 text-[10px] font-black uppercase tracking-widest text-muted-foreground">Customer</th>
                  <th className="px-6 py-6 text-[10px] font-black uppercase tracking-widest text-muted-foreground text-center">Items</th>
                  <th className="px-6 py-6 text-[10px] font-black uppercase tracking-widest text-muted-foreground">Date</th>
                  <th className="px-6 py-6 text-[10px] font-black uppercase tracking-widest text-muted-foreground">Total Amount</th>
                  <th className="px-6 py-6 text-[10px] font-black uppercase tracking-widest text-muted-foreground text-center">Status</th>
                  <th className="px-10 py-6 text-[10px] font-black uppercase tracking-widest text-muted-foreground text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                <AnimatePresence>
                  {filteredOrders.map((order, i) => (
                    <motion.tr 
                      key={order.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: i * 0.05 }}
                      className="group border-b border-black/5 last:border-0 hover:bg-secondary/10 transition-colors"
                    >
                      <td className="px-10 py-5">
                        <div className="flex items-center gap-5">
                          <div className="h-16 w-16 rounded-2xl overflow-hidden border border-black/5 bg-secondary/50 flex-shrink-0">
                            <img src={order.image} alt={order.id} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
                          </div>
                          <div>
                            <h4 className="text-sm font-black text-foreground mb-1 tracking-tight">{order.id}</h4>
                            <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest flex items-center gap-1.5">
                              <Calendar className="h-3 w-3" /> Standard Delivery
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-5">
                        <h4 className="text-sm font-black text-foreground mb-0.5">{order.customer}</h4>
                        <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Premium Member</p>
                      </td>
                      <td className="px-6 py-5 text-center">
                        <span className="text-[11px] font-black text-foreground bg-secondary/50 px-3 py-1.5 rounded-xl">{order.items} Items</span>
                      </td>
                      <td className="px-6 py-5">
                        <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">{order.date}</span>
                      </td>
                      <td className="px-6 py-5">
                        <span className="text-sm font-black text-foreground">₹{order.total.toLocaleString()}</span>
                      </td>
                      <td className="px-6 py-5">
                        <div className="flex justify-center">
                          <StatusBadge status={order.status} />
                        </div>
                      </td>
                      <td className="px-10 py-5 text-right">
                        <div className="flex items-center justify-end gap-3 text-muted-foreground opacity-20 group-hover:opacity-100 transition-opacity">
                          <button className="h-11 w-11 flex items-center justify-center rounded-2xl hover:bg-white hover:text-primary hover:shadow-xl transition-all border border-transparent hover:border-black/5">
                            <Eye className="h-4 w-4" />
                          </button>
                          <button className="h-11 w-11 flex items-center justify-center rounded-2xl hover:bg-white hover:text-foreground hover:shadow-xl transition-all border border-transparent hover:border-black/5">
                            <MoreVertical className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                  {filteredOrders.length === 0 && (
                    <tr>
                      <td colSpan={7} className="px-10 py-20 text-center">
                        <div className="flex flex-col items-center gap-4">
                          <div className="h-20 w-20 rounded-full bg-secondary/30 flex items-center justify-center">
                            <Search className="h-8 w-8 text-muted-foreground/30" />
                          </div>
                          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">No orders found matching your criteria</p>
                        </div>
                      </td>
                    </tr>
                  )}
                </AnimatePresence>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
