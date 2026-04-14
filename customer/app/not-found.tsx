"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Home, Search } from "lucide-react";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-secondary/30 p-4 text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md space-y-8"
      >
        <div className="space-y-2">
          <h1 className="font-heading text-8xl font-black text-primary/20">404</h1>
          <h2 className="text-2xl font-black text-foreground">Lost in the Mela?</h2>
          <p className="text-muted-foreground font-medium">The page you're searching for seems to have moved or doesn't exist.</p>
        </div>

        <div className="flex flex-col gap-3">
          <Link href="/">
            <button className="flex w-full items-center justify-center gap-3 rounded-2xl bg-primary py-4 text-sm font-black uppercase tracking-widest text-white shadow-xl shadow-primary/20 transition-all hover:scale-[1.02]">
              <Home className="h-4 w-4" /> Return Home
            </button>
          </Link>
          <Link href="/browse">
            <button className="flex w-full items-center justify-center gap-3 rounded-2xl bg-white border border-black/5 py-4 text-sm font-black uppercase tracking-widest text-foreground shadow-sm transition-all hover:scale-[1.02]">
              <Search className="h-4 w-4" /> Browse Catalog
            </button>
          </Link>
        </div>

        <div className="pt-8">
           <button 
            onClick={() => window.history.back()}
            className="flex items-center gap-2 mx-auto text-[10px] font-black uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors"
           >
             <ArrowLeft className="h-3.5 w-3.5" /> Go Back
           </button>
        </div>
      </motion.div>
    </div>
  );
}
