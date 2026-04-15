"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  ShoppingBag,
  Users,
  Target,
  ArrowUpRight,
  Calendar,
  Download,
  Filter,
  ArrowRight,
  TrendingUp as TrendingIcon,
  ChevronRight,
  MousePointer2,
  Package
} from "lucide-react";

// --- Mock Data ---

const metrics = [
  { 
    label: "Gross Revenue", 
    value: "₹8,42,900", 
    change: "+12.5%", 
    isPositive: true, 
    icon: <DollarSign className="h-5 w-5" />, 
    color: "emerald",
    trend: [30, 45, 35, 60, 55, 80, 75]
  },
  { 
    label: "Total Orders", 
    value: "1,248", 
    change: "+8.2%", 
    isPositive: true, 
    icon: <ShoppingBag className="h-5 w-5" />, 
    color: "primary",
    trend: [40, 30, 50, 45, 70, 65, 90]
  },
  { 
    label: "Average Order Value", 
    value: "₹675", 
    change: "-2.4%", 
    isPositive: false, 
    icon: <Target className="h-5 w-5" />, 
    color: "amber",
    trend: [60, 70, 65, 55, 50, 45, 40]
  },
  { 
    label: "Customer Base", 
    value: "842", 
    change: "+15.8%", 
    isPositive: true, 
    icon: <Users className="h-5 w-5" />, 
    color: "blue",
    trend: [20, 40, 35, 50, 60, 75, 95]
  },
];

const salesData = [
  { day: "Mon", sales: 42000 },
  { day: "Tue", sales: 38000 },
  { day: "Wed", sales: 56000 },
  { day: "Thu", sales: 88000 },
  { day: "Fri", sales: 74000 },
  { day: "Sat", sales: 95000 },
  { day: "Sun", sales: 120000 },
];

const topProducts = [
  { id: 1, name: "Premium Cotton Shirt", category: "Men's Apparel", sales: 450, growth: "+12%", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1780&auto=format&fit=crop" },
  { id: 2, name: "Classic Blue Jeans", category: "Bottomwear", sales: 382, growth: "+8%", image: "https://images.unsplash.com/photo-1542272604-787c3835535d?q=80&w=1926&auto=format&fit=crop" },
  { id: 3, name: "Casual Linen Blazer", category: "Outerwear", sales: 290, growth: "+15%", image: "https://images.unsplash.com/photo-1594932224031-9ffb0d96ee67?q=80&w=1780&auto=format&fit=crop" },
];

// --- Sub-Components ---

const Sparkline = ({ data, color }: { data: number[], color: string }) => {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min;
  const points = data.map((d, i) => `${(i / (data.length - 1)) * 100},${100 - ((d - min) / range) * 100}`).join(" ");

  return (
    <svg className="w-full h-12 overflow-visible" viewBox="0 0 100 100" preserveAspectRatio="none">
      <motion.polyline
        fill="none"
        stroke={color === 'emerald' ? '#10b981' : color === 'primary' ? '#F4A261' : color === 'amber' ? '#f59e0b' : '#3b82f6'}
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={points}
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.5, ease: "easeInOut" }}
      />
    </svg>
  );
};

const PerformanceChart = ({ data }: { data: typeof salesData }) => {
  const max = Math.max(...data.map(d => d.sales));
  
  return (
    <div className="relative h-64 w-full flex items-end gap-2 px-2 mt-8">
      {data.map((d, i) => {
        const height = (d.sales / max) * 100;
        return (
          <div key={i} className="flex-1 flex flex-col items-center gap-3 group">
            <div className="w-full relative flex items-end justify-center">
              <motion.div
                initial={{ height: 0 }}
                animate={{ height: `${height}%` }}
                transition={{ duration: 1, delay: i * 0.1, ease: "circOut" }}
                className="w-full max-w-[40px] bg-secondary/30 rounded-t-2xl group-hover:bg-primary/20 transition-colors relative"
              >
                <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-foreground text-background text-[10px] font-black px-2 py-1 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
                  ₹{(d.sales / 1000).toFixed(1)}k
                </div>
              </motion.div>
            </div>
            <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">{d.day}</span>
          </div>
        );
      })}
    </div>
  );
};

export default function AnalyticsPage() {
  const [period, setPeriod] = useState("Last 7 Days");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(t);
  }, []);

  if (loading) {
    return (
      <div className="flex-1">
        <div className="flex h-[80vh] items-center justify-center">
          <div className="flex flex-col items-center gap-6">
            <div className="h-14 w-14 border-4 border-primary/10 border-t-primary rounded-full animate-spin" />
            <div className="text-center">
              <p className="text-[11px] font-black uppercase tracking-[0.2em] text-foreground mb-1">Processing Market Data</p>
              <p className="text-[9px] font-bold text-muted-foreground uppercase tracking-widest">Bazar Mela Analytics Engine Engine v2.4</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1">
      {/* Header Block */}
      <div className="bg-white border-b border-black/5">
        <div className="container-ismart py-10">
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-primary/10 rounded-xl">
                  <TrendingUp className="h-4 w-4 text-primary" />
                </div>
                <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Performance Intelligence</span>
              </div>
              <h1 className="font-heading text-4xl font-black text-foreground tracking-tight md:text-5xl">Business Analytics</h1>
              <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mt-2 flex items-center gap-2">
                 Market Insights <ArrowRight className="h-3 w-3" /> Growth Metrics
              </p>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1 p-1.5 bg-secondary/50 rounded-2xl border border-black/5">
                {["Week", "Month", "Year"].map((p) => (
                  <button 
                    key={p}
                    onClick={() => setPeriod(p)}
                    className={`px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                      period === p ? "bg-white text-primary shadow-sm" : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
              <button className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white border border-black/5 text-muted-foreground hover:bg-secondary transition-all">
                <Download className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="container-ismart py-12">
        {/* Main Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {metrics.map((metric, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="p-8 rounded-[40px] bg-white border border-black/5 shadow-sm hover:shadow-xl transition-all group overflow-hidden relative"
            >
              <div className="flex justify-between items-start mb-6">
                <div className={`p-4 rounded-[20px] bg-${metric.color === 'primary' ? 'primary/10' : metric.color + '-50'} text-${metric.color === 'primary' ? 'primary' : metric.color + '-600'}`}>
                  {metric.icon}
                </div>
                <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] font-black transition-colors ${
                  metric.isPositive ? "bg-emerald-50 text-emerald-600" : "bg-rose-50 text-rose-600"
                }`}>
                  {metric.isPositive ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                  {metric.change}
                </div>
              </div>
              
              <h3 className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-1">{metric.label}</h3>
              <p className="text-3xl font-black text-foreground tracking-tighter mb-6">{metric.value}</p>
              
              <div className="pt-2">
                <Sparkline data={metric.trend} color={metric.color} />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Large Chart Section */}
        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="lg:col-span-2 p-10 rounded-[48px] bg-white border border-black/5 shadow-sm"
          >
            <div className="flex items-center justify-between mb-10">
              <div>
                <h3 className="text-xl font-black text-foreground tracking-tight">Revenue Trends</h3>
                <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Performance over the last 7 days</p>
              </div>
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-primary" />
                  <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Current Period</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-secondary" />
                  <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Previous</span>
                </div>
              </div>
            </div>
            
            <PerformanceChart data={salesData} />
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="p-10 rounded-[48px] bg-foreground text-background shadow-2xl relative overflow-hidden group"
          >
            <div className="relative z-10">
              <div className="h-14 w-14 rounded-2xl bg-white/10 flex items-center justify-center mb-8">
                <Target className="h-7 w-7 text-primary" />
              </div>
              <h3 className="text-2xl font-black tracking-tight mb-2">Sales Target</h3>
              <p className="text-xs font-medium text-white/50 mb-10">You've reached 84% of your monthly goal of ₹10,00,000</p>
              
              <div className="space-y-6">
                <div className="space-y-3">
                  <div className="flex justify-between items-end">
                    <span className="text-[10px] font-black uppercase tracking-widest text-white/70">Completion</span>
                    <span className="text-xl font-black text-primary">84%</span>
                  </div>
                  <div className="h-3 w-full bg-white/10 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: "84%" }}
                      transition={{ duration: 1.5, ease: "circOut" }}
                      className="h-full bg-primary rounded-full shadow-[0_0_20px_rgba(244,162,97,0.5)]"
                    />
                  </div>
                </div>
                
                <button className="w-full h-14 rounded-2xl bg-white text-foreground text-[10px] font-black uppercase tracking-widest transition-all hover:bg-primary hover:text-white mt-6">
                  Set New Goal
                </button>
              </div>
            </div>
            
            {/* Decorative BG element */}
            <div className="absolute top-0 right-0 h-40 w-40 bg-primary/20 blur-[80px] rounded-full -translate-y-1/2 translate-x-1/2" />
          </motion.div>
        </div>

        {/* Bottom Split Section */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Top Products */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="p-10 rounded-[48px] bg-white border border-black/5"
          >
            <div className="flex items-center justify-between mb-10">
              <h3 className="text-xl font-black text-foreground tracking-tight">Best Performers</h3>
              <button className="text-[10px] font-black uppercase tracking-widest text-primary hover:gap-3 transition-all flex items-center gap-2">
                View All <ChevronRight className="h-4 w-4" />
              </button>
            </div>
            
            <div className="space-y-6">
              {topProducts.map((product, i) => (
                <div key={i} className="flex items-center justify-between group cursor-pointer">
                  <div className="flex items-center gap-5">
                    <div className="h-16 w-16 rounded-2xl overflow-hidden bg-secondary/50 border border-black/5">
                      <img src={product.image} alt={product.name} className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-500" />
                    </div>
                    <div>
                      <h4 className="text-sm font-black text-foreground mb-1">{product.name}</h4>
                      <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">{product.category}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-black text-foreground">{product.sales} Sales</p>
                    <p className="text-[10px] font-black text-emerald-500 uppercase tracking-widest">{product.growth} Growth</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* User Behavior / Stats Card */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="p-10 rounded-[48px] bg-primary group hover:bg-primary/95 transition-all text-white relative overflow-hidden"
          >
            <div className="relative z-10 flex flex-col h-full">
              <div className="mb-auto">
                <div className="flex items-center gap-3 mb-8">
                  <div className="p-3 bg-white/20 rounded-2xl backdrop-blur-md">
                    <Package className="h-6 w-6" />
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-widest text-white/50">Market Intelligence</span>
                </div>
                <h3 className="text-3xl font-black tracking-tight mb-4">Stock Efficiency</h3>
                <p className="text-sm font-medium text-white/70 max-w-sm mb-10">
                  Your inventory turnover rate is **14% higher** than the market average for your category. Keep it up!
                </p>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="p-6 rounded-3xl bg-white/10 backdrop-blur-md border border-white/10">
                  <p className="text-[10px] font-black uppercase tracking-widest text-white/50 mb-2">Turnover Rate</p>
                  <p className="text-2xl font-black">4.2x</p>
                </div>
                <div className="p-6 rounded-3xl bg-white/10 backdrop-blur-md border border-white/10">
                  <p className="text-[10px] font-black uppercase tracking-widest text-white/50 mb-2">Restock Time</p>
                  <p className="text-2xl font-black">3 Days</p>
                </div>
              </div>
            </div>
            
            {/* Visual Flare */}
            <TrendingIcon className="absolute -bottom-10 -right-10 h-64 w-64 text-white/5 rotate-[-15deg] transition-transform group-hover:scale-110" />
          </motion.div>
        </div>
      </div>
    </div>
  );
}
