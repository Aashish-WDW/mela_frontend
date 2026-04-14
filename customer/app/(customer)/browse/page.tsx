"use client";

import { useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { 
  SlidersHorizontal, 
  Grid3X3, 
  List, 
  ChevronRight, 
  Search,
  Filter,
  Sparkles,
  Zap,
  Clock,
  LayoutGrid
} from "lucide-react";
import Link from "next/link";
import PageLayout from "@/components/layout/PageLayout";
import ProductCard from "@/components/product/ProductCard";
import { categories, products } from "@/data/dummy";

const filterTabs = [
  { id: "all", label: "All Products", icon: <LayoutGrid className="h-3.5 w-3.5" /> },
  { id: "featured", label: "Featured", icon: <Sparkles className="h-3.5 w-3.5" /> },
  { id: "newly-listed", label: "Newly Listed", icon: <Clock className="h-3.5 w-3.5" /> },
  { id: "price-drop", label: "Price Drop", icon: <Zap className="h-3.5 w-3.5" /> },
];

function BrowseContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  
  const [gridView, setGridView] = useState(true);

  const activeCat = searchParams.get("category") || "";
  const activeFilter = searchParams.get("filter") || "all";

  function updateParams(updates: Record<string, string | null>) {
    const params = new URLSearchParams(searchParams.toString());
    Object.entries(updates).forEach(([key, value]) => {
      if (value === null) params.delete(key);
      else params.set(key, value);
    });
    router.push(`/browse?${params.toString()}`);
  }

  // Filtering Logic
  let filtered = products;
  if (activeCat) {
    filtered = filtered.filter((p) => p.categoryId === activeCat);
  }
  
  if (activeFilter === "featured") {
    filtered = filtered.filter(p => p.rating >= 4.5);
  } else if (activeFilter === "price-drop") {
    filtered = filtered.filter(p => p.oldPrice);
  } else if (activeFilter === "newly-listed") {
    // Just a slice for demo
    filtered = [...filtered].reverse().slice(0, 10);
  }

  const activeCatName = categories.find((c) => c.id === activeCat)?.name || "All Products";

  return (
    <PageLayout>
      <div className="bg-secondary/30 border-b border-black/5">
        <div className="container-ismart py-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-2">
                <Link href="/" className="hover:text-primary transition-colors">Home</Link>
                <ChevronRight className="h-3 w-3" />
                <span className="text-foreground">Browse</span>
              </div>
              <h1 className="font-heading text-3xl font-black text-foreground md:text-4xl">
                {activeCatName}
              </h1>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex h-12 items-center gap-1 rounded-2xl bg-white border border-black/5 p-1 shadow-sm">
                <button 
                  onClick={() => setGridView(true)} 
                  className={`flex h-10 w-10 items-center justify-center rounded-xl transition-all ${gridView ? "bg-primary text-white shadow-lg shadow-primary/20" : "text-muted-foreground hover:bg-secondary"}`}
                >
                  <Grid3X3 className="h-4 w-4" />
                </button>
                <button 
                  onClick={() => setGridView(false)} 
                  className={`flex h-10 w-10 items-center justify-center rounded-xl transition-all ${!gridView ? "bg-primary text-white shadow-lg shadow-primary/20" : "text-muted-foreground hover:bg-secondary"}`}
                >
                  <List className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-2 mt-8 overflow-x-auto pb-2 scrollbar-hide">
            {filterTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => updateParams({ filter: tab.id === "all" ? null : tab.id })}
                className={`flex items-center gap-2 shrink-0 h-10 px-5 rounded-full text-[10px] font-black uppercase tracking-widest transition-all border ${
                  activeFilter === tab.id 
                    ? "bg-primary border-primary text-white shadow-lg shadow-primary/20" 
                    : "bg-white border-black/5 text-muted-foreground hover:border-primary/30 hover:text-primary"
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
        <div className="flex flex-col gap-8 lg:flex-row">
          {/* Detailed Sidebar Filters */}
          <aside className="w-full shrink-0 lg:w-64">
            <div className="sticky top-24 space-y-6">
              <div className="rounded-[32px] border border-black/5 bg-white p-6 shadow-sm">
                <div className="flex items-center gap-2 mb-6">
                  <Filter className="h-4 w-4 text-primary" />
                  <span className="text-xs font-black uppercase tracking-widest text-foreground">Categories</span>
                </div>
                <div className="space-y-1">
                  <button
                    onClick={() => updateParams({ category: null })}
                    className={`w-full flex items-center justify-between rounded-xl px-4 py-3 text-left transition-all ${!activeCat ? "bg-primary/5 text-primary font-black scale-[1.02]" : "text-muted-foreground hover:bg-secondary/50 font-bold"}`}
                  >
                    <span className="text-[10px] uppercase tracking-wider">All Categories</span>
                    {!activeCat && <div className="h-1.5 w-1.5 rounded-full bg-primary" />}
                  </button>
                  {categories.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => updateParams({ category: cat.id })}
                      className={`w-full flex items-center justify-between rounded-xl px-4 py-3 text-left transition-all ${activeCat === cat.id ? "bg-primary/5 text-primary font-black scale-[1.02]" : "text-muted-foreground hover:bg-secondary/50 font-bold"}`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-lg">{cat.icon}</span>
                        <span className="text-[10px] uppercase tracking-wider">{cat.name}</span>
                      </div>
                      {activeCat === cat.id && <div className="h-1.5 w-1.5 rounded-full bg-primary" />}
                    </button>
                  ))}
                </div>
              </div>
              
              <div className="rounded-[32px] border border-black/5 bg-white p-6 shadow-sm">
                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-black uppercase tracking-widest text-foreground">Rating</span>
                    <Search className="h-3 w-3 text-muted-foreground" />
                  </div>
                  <div className="space-y-2">
                    {[4, 3, 2].map((r) => (
                      <label key={r} className="flex items-center gap-3 cursor-pointer group">
                        <div className="flex h-4 w-4 items-center justify-center rounded border border-black/10 transition-colors group-hover:border-primary" />
                        <div className="flex items-center gap-1">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <div key={i} className={`h-2.5 w-2.5 rounded-full ${i < r ? "bg-amber-400" : "bg-black/5"}`} />
                          ))}
                          <span className="text-[10px] font-bold text-muted-foreground ml-1">{r}+ Stars</span>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </aside>

          {/* Product Grid */}
          <div className="flex-1">
            <AnimatePresence mode="wait">
              {filtered.length === 0 ? (
                <motion.div 
                  key="empty"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center py-20 text-center"
                >
                  <div className="h-24 w-24 rounded-full bg-secondary flex items-center justify-center text-4xl mb-6">
                    📦
                  </div>
                  <h3 className="text-xl font-bold text-foreground">No products found</h3>
                  <p className="text-sm text-muted-foreground mt-2 max-w-xs">We couldn't find any products matching your current filters. Try resetting them.</p>
                  <button 
                    onClick={() => router.push('/browse')}
                    className="mt-8 h-12 px-8 rounded-2xl bg-primary text-white text-xs font-black uppercase tracking-widest shadow-xl shadow-primary/20"
                  >
                    Clear All Filters
                  </button>
                </motion.div>
              ) : (
                <motion.div 
                  key="grid"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className={`grid gap-4 ${gridView ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4" : "grid-cols-1 sm:grid-cols-2"}`}
                >
                  {filtered.map((p, i) => (
                    <ProductCard key={p.id} product={p} index={i} />
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}

export default function BrowsePage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <BrowseContent />
    </Suspense>
  );
}
