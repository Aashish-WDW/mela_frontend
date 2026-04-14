"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Search as SearchIcon, 
  ChevronRight, 
  ShoppingBag, 
  ArrowRight,
  Filter,
  PackageSearch
} from "lucide-react";
import Link from "next/link";
import PageLayout from "@/components/layout/PageLayout";
import ProductCard from "@/components/product/ProductCard";
import SkeletonProductCard from "@/components/product/SkeletonProductCard";
import { products } from "@/data/dummy";

function SearchContent() {
  const searchParams = useSearchParams();
  const query = searchParams.get("q") || "";
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const t = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(t);
  }, [query]);

  const results = query
    ? products.filter(
        (p) =>
          p.title.toLowerCase().includes(query.toLowerCase()) ||
          p.brand.toLowerCase().includes(query.toLowerCase()) ||
          p.category.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  return (
    <PageLayout>
      <div className="bg-secondary/30 border-b border-black/5">
        <div className="container-ismart py-8">
          <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-2">
            <Link href="/" className="hover:text-primary transition-colors">Home</Link>
            <ChevronRight className="h-3 w-3" />
            <span className="text-foreground">Search Results</span>
          </div>
          <h1 className="font-heading text-3xl font-black text-foreground md:text-4xl">
            {query ? `Search Results for "${query}"` : "Search Bazar Mela"}
          </h1>
          <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest mt-1">
            {results.length} wholesale matches found
          </p>
        </div>
      </div>

      <div className="container-ismart py-10">
        {!query ? (
          <div className="flex flex-col items-center py-20 text-center">
             <div className="h-24 w-24 rounded-full bg-secondary flex items-center justify-center mb-6">
               <SearchIcon className="h-10 w-10 text-muted-foreground" />
             </div>
             <h2 className="text-xl font-black text-foreground">Start Searching</h2>
             <p className="text-sm text-muted-foreground mt-2 max-w-xs">Enter a product name, brand, or category to find wholesale deals.</p>
          </div>
        ) : (
          <div className="space-y-8">
            <div className="flex items-center justify-between">
               <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-primary">
                  <Filter className="h-4 w-4" /> Refine Results
               </div>
            </div>

            <AnimatePresence mode="wait">
              {loading ? (
                <div key="skeleton" className="grid gap-4 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                  {Array.from({ length: 10 }).map((_, i) => (
                    <SkeletonProductCard key={i} />
                  ))}
                </div>
              ) : results.length === 0 ? (
                <motion.div 
                  key="empty"
                  initial={{ opacity: 0 }} 
                  animate={{ opacity: 1 }} 
                  className="flex flex-col items-center py-20 text-center"
                >
                   <div className="h-24 w-24 rounded-full bg-secondary flex items-center justify-center mb-6">
                    <PackageSearch className="h-10 w-10 text-muted-foreground" />
                  </div>
                  <h3 className="text-xl font-black text-foreground">No matches found</h3>
                  <p className="text-sm text-muted-foreground mt-2 max-w-xs">We couldn't find anything for "{query}". Try another search or browse our categories.</p>
                  <Link href="/browse" className="mt-8">
                    <button className="h-12 px-8 rounded-2xl bg-primary text-white text-xs font-black uppercase tracking-widest shadow-xl shadow-primary/20">
                      Browse All Categories
                    </button>
                  </Link>
                </motion.div>
              ) : (
                <motion.div 
                  key="grid"
                  initial={{ opacity: 0 }} 
                  animate={{ opacity: 1 }}
                  className="grid gap-4 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5"
                >
                  {results.map((p, i) => (
                    <ProductCard key={p.id} product={p} index={i} />
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}
      </div>
    </PageLayout>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <SearchContent />
    </Suspense>
  );
}
