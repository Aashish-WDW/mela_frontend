"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronRight, Truck, Zap, ChevronLeft, Store, Factory, BarChart3, ShieldCheck } from "lucide-react";
import PageLayout from "@/components/layout/PageLayout";
import ProductCard from "@/components/product/ProductCard";
import SkeletonProductCard from "@/components/product/SkeletonProductCard";
import SkeletonCategoryCard from "@/components/product/SkeletonCategoryCard";
import { categories, products, stats, testimonials } from "@/data/dummy";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const heroSlides = [
  { title: "Wholesale Supplies for Every Shop", subtitle: "Get mandi-rate pricing on 1000+ products. Next-day delivery across 50+ cities.", cta: "Browse Catalogue", bg: "from-primary/10 to-primary/5" },
  { title: "Express Delivery — Same Day", subtitle: "Urgent stock needs? Get same-day delivery on essentials with Bazar Mela Express.", cta: "Order Now", bg: "from-success/10 to-success/5" },
  { title: "Bulk Pricing That Beats the Market", subtitle: "Transparent per-unit rates. No hidden charges. GST invoices on every order.", cta: "Start Saving", bg: "from-amber-100/60 to-amber-50/40" },
];

const faqs = [
  { q: "What is Bazar Mela?", a: "Bazar Mela is a B2B wholesale commerce platform connecting vendors and shopkeepers. We offer bulk pricing, transparent rates, and reliable delivery." },
  { q: "How does pricing work?", a: "All products are listed with transparent per-unit rates and bulk pricing. We offer mandi-rate pricing directly from verified vendors with GST invoicing." },
  { q: "What are the delivery options?", a: "We offer two models: Wholesale Delivery (next-day, scheduled slots) and Express Delivery (same-day for urgent needs)." },
  { q: "How do I become a vendor?", a: "Register with your phone number, complete KYC (GST certificate, Aadhaar), and our team will verify and approve your profile within 24-48 hours." },
  { q: "What is the minimum order quantity?", a: "MOQ varies by product and is clearly displayed on each product card. It's set by vendors based on bulk pricing tiers." },
  { q: "How do refunds work?", a: "Refund requests can be raised within 48 hours of delivery. Our support team reviews and processes refunds within 5-7 business days." },
];

const HomePage = () => {
  const [loading] = useState(false);
  const [heroIndex, setHeroIndex] = useState(0);
  const [testimonialIndex, setTestimonialIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => setHeroIndex((i) => (i + 1) % heroSlides.length), 5000);
    return () => clearInterval(interval);
  }, []);

  const slide = heroSlides[heroIndex];
  const categoryProducts = (catId: string) => products.filter((p) => p.categoryId === catId);

  return (
    <PageLayout>
      {/* Hero */}
      <section className={`relative overflow-hidden bg-gradient-to-br ${slide.bg} transition-colors duration-700 min-h-screen flex flex-col justify-center`}>
        <div className="container-ismart py-16 md:py-24">
          <motion.div
            key={heroIndex}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl"
          >
            <h1 className="font-heading text-3xl font-bold leading-tight text-foreground md:text-5xl">
              {slide.title}
            </h1>
            <p className="mt-4 text-base text-muted-foreground md:text-lg leading-relaxed">{slide.subtitle}</p>
            <Link href="/browse">
              <button className="mt-6 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:scale-105">
                {slide.cta}
                <ChevronRight className="ml-1 inline h-4 w-4" />
              </button>
            </Link>
          </motion.div>
          {/* Dots */}
          <div className="mt-8 flex gap-2">
            {heroSlides.map((_, i) => (
              <button
                key={i}
                onClick={() => setHeroIndex(i)}
                className={`h-2 rounded-full transition-all ${i === heroIndex ? "w-8 bg-primary" : "w-2 bg-foreground/20"}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-b border-border bg-background">
        <div className="container-ismart grid grid-cols-2 gap-4 py-8 md:grid-cols-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex flex-col items-center text-center"
            >
              <span className="text-2xl">{stat.icon}</span>
              <span className="mt-1 font-heading text-2xl font-bold text-foreground md:text-3xl">{stat.value}</span>
              <span className="text-xs text-muted-foreground">{stat.label}</span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="bg-background py-10">
        <div className="container-ismart">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-heading text-xl font-bold text-foreground md:text-2xl">Shop by Category</h2>
            <Link href="/browse" className="text-sm font-medium text-primary hover:underline">View All</Link>
          </div>
          <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-6">
            {loading
              ? Array.from({ length: 12 }).map((_, i) => <SkeletonCategoryCard key={i} />)
              : categories.map((cat, i) => (
                  <motion.div
                    key={cat.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.03 }}
                  >
                    <Link
                      href={`/browse?category=${cat.id}`}
                      className="flex flex-col items-center gap-2 rounded-xl border border-border p-4 text-center transition-all hover:border-primary hover:shadow-md"
                    >
                      <span className="text-3xl">{cat.icon}</span>
                      <span className="text-xs font-medium text-foreground leading-tight">{cat.name}</span>
                      <span className="text-[10px] text-muted-foreground">{cat.productCount} items</span>
                    </Link>
                  </motion.div>
                ))}
          </div>
        </div>
      </section>

      {/* Product Rails */}
      {["1", "2", "4"].map((catId) => {
        const cat = categories.find((c) => c.id === catId)!;
        const prods = categoryProducts(catId);
        if (prods.length === 0) return null;
        return (
          <section key={catId} className="border-t border-border bg-background py-8">
            <div className="container-ismart">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <h2 className="font-heading text-lg font-bold text-foreground md:text-xl">{cat.name}</h2>
                  <p className="text-xs text-muted-foreground">{cat.tagline}</p>
                </div>
                <Link href={`/browse?category=${catId}`} className="text-sm font-medium text-primary hover:underline flex items-center gap-0.5">
                  See All <ChevronRight className="h-3.5 w-3.5" />
                </Link>
              </div>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                {loading
                  ? Array.from({ length: 5 }).map((_, i) => <SkeletonProductCard key={i} />)
                  : prods.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
              </div>
            </div>
          </section>
        );
      })}

      {/* Wholesale Ecosystem Section */}
      <section className="border-t border-border bg-secondary/30 py-20">
        <div className="container-ismart text-center">
          <div className="max-w-3xl mx-auto mb-16">
            <h2 className="mb-4 font-heading text-3xl font-black text-foreground md:text-4xl tracking-tight">The Wholesale Ecosystem</h2>
            <p className="text-muted-foreground text-sm font-medium leading-relaxed uppercase tracking-widest">Bridging the gap between vendors and retailers through technology</p>
          </div>
          
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="group flex flex-col gap-5 rounded-[40px] border border-black/5 bg-white p-8 text-left transition-all hover:shadow-2xl hover:shadow-black/5"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-transform group-hover:scale-110">
                <Factory className="h-7 w-7" />
              </div>
              <div>
                <h3 className="font-heading text-lg font-black text-foreground mb-2">Direct Sourcing</h3>
                <p className="text-[13px] text-muted-foreground leading-relaxed font-medium">Connecting you to verified manufacturers and bulk vendors directly, ensuring you get the most competitive Mandi prices without middlemen.</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="group flex flex-col gap-5 rounded-[40px] border border-black/5 bg-white p-8 text-left transition-all hover:shadow-2xl hover:shadow-black/5"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-50 text-orange-600 transition-transform group-hover:scale-110">
                <Store className="h-7 w-7" />
              </div>
              <div>
                <h3 className="font-heading text-lg font-black text-foreground mb-2">Unified Platform</h3>
                <p className="text-[13px] text-muted-foreground leading-relaxed font-medium">One app for all your needs. Browse thousands of SKUs, compare prices, and manage your entire procurement from a single dashboard.</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="group flex flex-col gap-5 rounded-[40px] border border-black/5 bg-white p-8 text-left transition-all hover:shadow-2xl hover:shadow-black/5"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-success/10 text-success transition-transform group-hover:scale-110">
                <Truck className="h-7 w-7" />
              </div>
              <div>
                <h3 className="font-heading text-lg font-black text-foreground mb-2">Smart Logistics</h3>
                <p className="text-[13px] text-muted-foreground leading-relaxed font-medium">Our intelligent network bridges the gap between vendor warehouses and your retail storefront, optimized for speed, safety, and reliability.</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="group flex flex-col gap-5 rounded-[40px] border border-black/5 bg-white p-8 text-left transition-all hover:shadow-2xl hover:shadow-black/5"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 transition-transform group-hover:scale-110">
                <BarChart3 className="h-7 w-7" />
              </div>
              <div>
                <h3 className="font-heading text-lg font-black text-foreground mb-2">Retail Growth</h3>
                <p className="text-[13px] text-muted-foreground leading-relaxed font-medium">Beyond trading. We provide GST invoicing, price analytics, and credit facilities to help your retail business scale to new heights.</p>
              </div>
            </motion.div>
          </div>
          
          <div className="mt-16 flex flex-wrap justify-center gap-10 opacity-40">
            <div className="flex items-center gap-2">
               <ShieldCheck className="h-5 w-5" />
               <span className="text-[10px] font-black uppercase tracking-widest">Verified Vendors</span>
            </div>
            <div className="flex items-center gap-2">
               <Zap className="h-5 w-5" />
               <span className="text-[10px] font-black uppercase tracking-widest">Fast Settlement</span>
            </div>
            <div className="flex items-center gap-2">
               <Store className="h-5 w-5" />
               <span className="text-[10px] font-black uppercase tracking-widest">Direct-to-Store</span>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="border-t border-border bg-background py-10">
        <div className="container-ismart">
          <h2 className="mb-6 text-center font-heading text-xl font-bold text-foreground md:text-2xl">Trusted by Shopkeepers Across India</h2>
          <div className="relative">
            <motion.div
              key={testimonialIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="mx-auto max-w-2xl text-center"
            >
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-lg font-bold text-primary-foreground">
                {testimonials[testimonialIndex].avatar}
              </div>
              <p className="text-base italic text-foreground leading-relaxed">
                &ldquo;{testimonials[testimonialIndex].quote}&rdquo;
              </p>
              <p className="mt-4 text-sm font-semibold text-foreground">{testimonials[testimonialIndex].name}</p>
              <p className="text-xs text-muted-foreground">
                {testimonials[testimonialIndex].designation}, {testimonials[testimonialIndex].company}
              </p>
            </motion.div>
            <div className="mt-6 flex items-center justify-center gap-3">
              <button
                onClick={() => setTestimonialIndex((i) => (i - 1 + testimonials.length) % testimonials.length)}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-border text-muted-foreground hover:border-primary hover:text-primary"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <div className="flex gap-1.5">
                {testimonials.map((_, i) => (
                  <button key={i} onClick={() => setTestimonialIndex(i)} className={`h-2 rounded-full transition-all ${i === testimonialIndex ? "w-6 bg-primary" : "w-2 bg-border"}`} />
                ))}
              </div>
              <button
                onClick={() => setTestimonialIndex((i) => (i + 1) % testimonials.length)}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-border text-muted-foreground hover:border-primary hover:text-primary"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-border bg-secondary/30 py-10">
        <div className="container-ismart max-w-3xl">
          <h2 className="mb-6 text-center font-heading text-xl font-bold text-foreground md:text-2xl">Frequently Asked Questions</h2>
          <Accordion type="single" collapsible className="space-y-2">
            {faqs.map((faq, i) => (
              <AccordionItem key={i} value={`faq-${i}`} className="rounded-xl border border-border bg-background px-4">
                <AccordionTrigger className="text-sm font-medium text-foreground hover:no-underline">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-sm text-muted-foreground leading-relaxed">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
    </PageLayout>
  );
};

export default HomePage;
