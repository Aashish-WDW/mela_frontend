"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  BadgeCheck,
  Clock,
  Search,
  Filter,
  ChevronRight,
  Info,
  ShieldCheck,
  Zap,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  MoreVertical,
  Eye,
  History
} from "lucide-react";
import Link from "next/link";
import Skeleton, { SkeletonCard } from "@/components/ui/Skeleton";

// --- Mock Data ---

interface PendingProduct {
  id: string;
  name: string;
  category: string;
  submittedAt: string;
  eta: string;
  image: string;
  status: "in_review" | "awaiting_audit";
}

const pendingItems: PendingProduct[] = [
  {
    id: "APP-402",
    name: "Handmade Bamboo Lamp Shade",
    category: "Home & Decor",
    submittedAt: "2026-04-14 10:20 AM",
    eta: "24 Hours",
    status: "in_review",
    image: "https://images.unsplash.com/photo-1542728928-1413ee09973d?q=80&w=1770&auto=format&fit=crop",
  },
  {
    id: "APP-405",
    name: "Pure Saffron Threads (10g)",
    category: "Spices & Food",
    submittedAt: "2026-04-14 02:45 PM",
    eta: "48 Hours",
    status: "awaiting_audit",
    image: "https://images.unsplash.com/photo-1599307734125-9f2997384d7d?q=80&w=1771&auto=format&fit=crop",
  }
];

export default function ApprovalsPage() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="flex-1 min-h-screen bg-secondary/5 pb-20">
      {/* Header Area */}
      <div className="bg-white border-b border-black/[0.04] sticky top-0 z-30">
        <div className="container-ismart py-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <BadgeCheck className="h-4 w-4 text-primary" />
                <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Verification Console</span>
              </div>
              <h1 className="text-3xl font-black text-foreground tracking-tight">Product Approvals</h1>
              <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/60 mt-2">
                Manage your submissions currently undergoing quality assurance reviews
              </p>
            </div>

            <div className="flex items-center gap-4">
               <div className="flex -space-x-3 items-center">
                  {[1,2,3].map(i => (
                    <div key={i} className="h-10 w-10 rounded-full border-4 border-white bg-secondary flex items-center justify-center overflow-hidden">
                      <img src={`https://i.pravatar.cc/100?u=${i+10}`} alt="Admin" className="h-full w-full object-cover" />
                    </div>
                  ))}
               </div>
               <div className="h-px w-8 bg-black/5" />
               <div className="text-right">
                  <p className="text-[10px] font-black uppercase tracking-widest text-foreground">3 Active Reviewers</p>
                  <p className="text-[9px] font-bold text-emerald-500 uppercase tracking-widest">Average TAT: 22h</p>
               </div>
            </div>
          </div>
        </div>
        
        {/* Secondary Sub-nav/Tabs */}
        <div className="container-ismart">
          <div className="flex gap-10">
            <button className="relative py-6 text-[10px] font-black uppercase tracking-widest text-primary">
              Active Queue ({pendingItems.length})
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-primary rounded-full shadow-[0_2px_8px_rgba(249,115,22,0.4)]" />
            </button>
            <button className="py-6 text-[10px] font-black uppercase tracking-widest text-muted-foreground/50 hover:text-foreground transition-colors flex items-center gap-2">
              <History className="h-3.5 w-3.5" /> History
            </button>
          </div>
        </div>
      </div>

      <div className="container-ismart py-16">
        <div className="grid lg:grid-cols-12 gap-12">
          
          {/* Main Queue */}
          <div className="lg:col-span-8 space-y-6">
            <AnimatePresence mode="wait">
              {loading ? (
                <div key="loading" className="space-y-4">
                  {[1, 2].map(i => (
                    <div key={i} className="h-40 rounded-[32px] bg-white border border-black/5 p-8 flex gap-8 animate-pulse">
                      <div className="w-24 h-24 rounded-2xl bg-secondary/50" />
                      <div className="flex-1 space-y-4">
                        <div className="h-4 w-1/3 bg-secondary/50 rounded-full" />
                        <div className="h-3 w-1/2 bg-secondary/30 rounded-full" />
                        <div className="h-10 w-full bg-secondary/20 rounded-2xl" />
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-4"
                >
                  {pendingItems.map((item, idx) => (
                    <div 
                      key={item.id}
                      className="group bg-white rounded-[32px] p-8 border border-black/[0.04] shadow-sm hover:shadow-xl hover:shadow-black/5 hover:border-black/5 transition-all duration-500"
                    >
                      <div className="flex items-start gap-8">
                        <div className="h-28 w-28 rounded-3xl bg-secondary/20 overflow-hidden relative border border-black/5">
                          <img src={item.image} alt={item.name} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                          <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors" />
                        </div>

                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-4">
                            <div>
                              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-primary mb-1">{item.category}</p>
                              <h3 className="text-xl font-black text-foreground tracking-tight">{item.name}</h3>
                            </div>
                            <div className="text-right">
                              <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-1">Ref ID</p>
                              <p className="text-[11px] font-black text-foreground">{item.id}</p>
                            </div>
                          </div>

                          <div className="grid grid-cols-3 gap-6 p-5 rounded-2xl bg-secondary/20 border border-black/[0.02]">
                            <div>
                              <p className="text-[9px] font-black uppercase tracking-widest text-muted-foreground/60 mb-1">Submission Date</p>
                              <p className="text-[10px] font-black text-foreground flex items-center gap-1.5 uppercase">
                                <Clock className="h-3 w-3" /> {item.submittedAt}
                              </p>
                            </div>
                            <div>
                              <p className="text-[9px] font-black uppercase tracking-widest text-muted-foreground/60 mb-1">Review Timeframe</p>
                              <p className="text-[10px] font-black text-emerald-500 flex items-center gap-1.5 uppercase tracking-wider">
                                <Zap className="h-3 w-3 shadow-lg" /> ~{item.eta} REMAINING
                              </p>
                            </div>
                            <div>
                               <p className="text-[9px] font-black uppercase tracking-widest text-muted-foreground/60 mb-1">Queue Status</p>
                               <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border ${
                                 item.status === "in_review" 
                                   ? "bg-blue-50 text-blue-600 border-blue-100" 
                                   : "bg-amber-50 text-amber-600 border-amber-100"
                               }`}>
                                 {item.status === "in_review" ? "Now In Review" : "Awaiting Audit"}
                               </span>
                            </div>
                          </div>
                        </div>

                        <div className="flex flex-col gap-2">
                          <button className="h-12 w-12 rounded-xl bg-foreground text-background flex items-center justify-center hover:bg-primary transition-all group/btn shadow-lg shadow-black/10">
                            <Eye className="h-5 w-5 group-hover/btn:scale-110 transition-transform" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>

            {!loading && (
              <div className="p-8 rounded-[40px] bg-primary/5 border border-dashed border-primary/20 flex flex-col items-center text-center">
                 <div className="h-16 w-16 bg-white rounded-2xl flex items-center justify-center shadow-lg mb-6">
                    <Sparkles className="h-8 w-8 text-primary" />
                 </div>
                 <h4 className="text-lg font-black text-foreground mb-2">Automated Pre-Checks Passed</h4>
                 <p className="text-[11px] font-black text-muted-foreground uppercase tracking-widest max-w-sm leading-relaxed">
                   Your submissions have cleared 14 automated compliance tests. A human auditor will finalize the listing shortly.
                 </p>
              </div>
            )}
          </div>

          {/* Sidebar Guidance */}
          <div className="lg:col-span-4 space-y-8">
            <div className="bg-white rounded-[40px] p-10 border border-black/[0.04] shadow-sm relative overflow-hidden">
               <div className="absolute top-0 right-0 p-4 opacity-5">
                  <ShieldCheck className="h-32 w-32 -mr-10 -mt-10" />
               </div>
               
               <h3 className="text-sm font-black text-foreground uppercase tracking-[0.2em] mb-8">Review Standards</h3>
               
               <div className="space-y-8">
                  <div className="flex gap-4">
                    <div className="h-10 w-10 shrink-0 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-100/50">
                      <CheckCircle2 className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-[11px] font-black uppercase tracking-widest text-foreground mb-1">Photography Integrity</p>
                      <p className="text-[10px] font-bold text-muted-foreground/60 uppercase leading-relaxed">Images must be min 2000px, no watermarks, professional lighting.</p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="h-10 w-10 shrink-0 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center border border-blue-100/50">
                      <Zap className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-[11px] font-black uppercase tracking-widest text-foreground mb-1">Instant Activation</p>
                      <p className="text-[10px] font-bold text-muted-foreground/60 uppercase leading-relaxed">Once approved, products go live across global nodes within 12 seconds.</p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="h-10 w-10 shrink-0 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center border border-amber-100/50">
                      <HelpCircle className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-[11px] font-black uppercase tracking-widest text-foreground mb-1">Audit Support</p>
                      <p className="text-[10px] font-bold text-muted-foreground/60 uppercase leading-relaxed">Direct line to catalog specialists available for PRO tiered vendors.</p>
                    </div>
                  </div>
               </div>

               <div className="mt-12 p-6 rounded-3xl bg-secondary/30">
                  <p className="text-[10px] font-black text-foreground uppercase tracking-widest mb-3">Priority Review</p>
                  <p className="text-[10px] font-bold text-muted-foreground uppercase leading-relaxed mb-6">
                    Speed up your audit cycle by up to 4x.
                  </p>
                  <button className="w-full h-12 rounded-xl bg-foreground text-background text-[10px] font-black uppercase tracking-widest hover:bg-primary transition-all flex items-center justify-center gap-2">
                    Upgrade to PRO <ArrowRight className="h-3.5 w-3.5" />
                  </button>
               </div>
            </div>

            <div className="p-10 rounded-[40px] bg-foreground text-white shadow-2xl shadow-black/20">
               <h4 className="text-sm font-black uppercase tracking-widest mb-4">Quality Score</h4>
               <div className="flex items-end gap-3 mb-6">
                  <p className="text-5xl font-black">9.8</p>
                  <p className="text-xs font-black text-white/40 mb-2 whitespace-nowrap uppercase tracking-widest">Global Rank: #42</p>
               </div>
               <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: "98%" }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className="h-full bg-primary"
                  />
               </div>
               <p className="text-[10px] font-black uppercase tracking-widest text-white/40 mt-4 leading-relaxed">
                  Excellent health. Low disapproval rates contribute to faster future audit processing.
               </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
