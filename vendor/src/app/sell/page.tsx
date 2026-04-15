"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import PageLayout from "@/components/layout/PageLayout";
import { CheckCircle2, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function SellPage() {
  return (
    <PageLayout>
      <div className="container-ismart py-16">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="font-heading text-4xl font-bold text-foreground md:text-5xl">Grow Your Business with Bazar Mela</h1>
            <p className="mt-4 text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              Reach thousands of verified retailers across the country. We handle the logistics, payments, and technology so you can focus on what you do best—sourcing and supplying great products.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
              <Link 
                href="/signup"
                className="flex h-14 items-center justify-center gap-2 rounded-full bg-primary px-10 text-base font-bold text-primary-foreground shadow-xl shadow-primary/20 transition-transform hover:scale-105 active:scale-95"
              >
                Sell on Bazar Mela <ArrowRight className="h-5 w-5" />
              </Link>
            </div>
          </div>

          <h2 className="font-heading text-2xl font-bold text-foreground text-center mb-10">Why Sell on Bazar Mela?</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: "Pan-India Reach", desc: "Access a vast network of verified shopkeepers and expand your wholesale business beyond local markets." },
              { title: "Secure & Fast Payments", desc: "Enjoy guaranteed and timely payouts with our T+1 settlement cycle directly to your bank account." },
              { title: "Hassle-Free Logistics", desc: "We take care of pickup and delivery. Just pack your orders and our fleet will handle the rest." },
              { title: "Zero Registration Fee", desc: "No upfront costs or hidden charges to become a seller. Pay only a small commission when you make a sale." },
              { title: "Smart Dashboard", desc: "Manage bulk orders, track inventory, and analyze your sales with our intuitive vendor dashboard." },
              { title: "Dedicated Support", desc: "Get round-the-clock assistance from our vendor support team to help you grow your business." },
            ].map((benefit, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * i }}
                className="rounded-xl border border-border bg-card p-6 hover:shadow-md transition-shadow"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary mb-4">
                  <CheckCircle2 className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2">{benefit.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{benefit.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </PageLayout>
  );
}
