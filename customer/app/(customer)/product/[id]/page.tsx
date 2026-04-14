"use client";

import { useState, useEffect, use } from "react";
import { motion } from "framer-motion";
import { 
  ChevronLeft, 
  Plus, 
  Minus, 
  Truck, 
  ShieldCheck, 
  Star, 
  Bell,
  ArrowRight,
  TrendingUp,
  Award,
  PackageCheck
} from "lucide-react";
import Link from "next/link";
import PageLayout from "@/components/layout/PageLayout";
import ProductCard from "@/components/product/ProductCard";
import SkeletonProductCard from "@/components/product/SkeletonProductCard";
import { products, categories } from "@/data/dummy";

interface PageProps {
  params: Promise<{ id: string }>;
}

const ProductDetailContent = ({ id }: { id: string }) => {
  const [qty, setQty] = useState(0);
  const [activeImage, setActiveImage] = useState("");

  const product = products.find((p) => p.id === id);

  useEffect(() => {
    if (product) setActiveImage(product.image);
  }, [id]);

  if (!product) {
    return (
      <PageLayout>
        <div className="container-ismart py-20 text-center">
          <div className="h-24 w-24 rounded-full bg-secondary flex items-center justify-center mx-auto mb-6">
            <PackageCheck className="h-10 w-10 text-muted-foreground" />
          </div>
          <h2 className="text-xl font-black text-foreground">Product not found</h2>
          <p className="text-sm text-muted-foreground mt-2 max-w-xs mx-auto">The product you're looking for might have been removed or updated.</p>
          <Link href="/browse" className="mt-8 inline-block">
             <button className="h-12 px-8 rounded-2xl bg-primary text-white text-xs font-black uppercase tracking-widest shadow-xl shadow-primary/20 transition-all hover:scale-105">
               Back to Catalog
             </button>
          </Link>
        </div>
      </PageLayout>
    );
  }

  const initQty = qty === 0 ? product.moq : qty;
  const discount = Math.round(((product.mrp - product.bulkPrice) / product.mrp) * 100);
  const related = products.filter((p) => p.categoryId === product.categoryId && p.id !== product.id).slice(0, 4);

  return (
    <PageLayout>
      <div className="container-ismart py-6">
        {/* Breadcrumb */}
        <div className="mb-8 flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-muted-foreground">
          <Link href="/browse" className="flex items-center gap-1 hover:text-primary transition-colors">
            <ChevronLeft className="h-3 w-3" /> Browse
          </Link>
          <span className="text-black/10">/</span>
          <span>{product.category}</span>
          <span className="text-black/10">/</span>
          <span className="text-foreground">{product.name}</span>
        </div>

        <div className="grid gap-12 lg:grid-cols-2">
          {/* Image Showcase */}
          <div className="flex flex-col gap-6">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="group relative flex aspect-square items-center justify-center overflow-hidden rounded-[40px] border border-black/5 bg-white p-12 shadow-2xl"
            >
              {discount > 0 && (
                <div className="absolute right-8 top-8 rounded-2xl bg-green-500 px-4 py-1 text-[10px] font-black uppercase tracking-widest text-white shadow-lg shadow-green-500/20">
                  {discount}% Wholesale Off
                </div>
              )}
              
              <img 
                src={activeImage || product.image} 
                alt={product.name} 
                className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-110" 
              />
              
              <div className="absolute inset-x-8 bottom-8 flex justify-between gap-4">
                 <div className="flex items-center gap-2 rounded-2xl bg-white/80 backdrop-blur-md border border-black/5 px-4 py-2 shadow-sm">
                    <Award className="h-4 w-4 text-amber-500" />
                    <span className="text-[10px] font-bold text-foreground">Top Seller</span>
                 </div>
                 <div className="flex items-center gap-2 rounded-2xl bg-white/80 backdrop-blur-md border border-black/5 px-4 py-2 shadow-sm">
                    <ShieldCheck className="h-4 w-4 text-primary" />
                    <span className="text-[10px] font-bold text-foreground">Certified Quality</span>
                 </div>
              </div>
            </motion.div>

            {/* Horizontal Gallery */}
            <div className="flex items-center gap-4 overflow-x-auto pb-4 pt-2 scrollbar-hide">
              {product.images?.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(img)}
                  className={`group relative h-24 w-24 shrink-0 overflow-hidden rounded-[24px] border-2 transition-all duration-300 ${
                    (activeImage === img || (!activeImage && i === 0))
                      ? "border-primary ring-4 ring-primary/10 shadow-lg scale-105" 
                      : "border-black/5 hover:border-black/20 bg-white"
                  }`}
                >
                  <img src={img} alt={`${product.name} gallery ${i + 1}`} className="h-full w-full object-contain p-2 transition-transform duration-300 group-hover:scale-110" />
                </button>
              ))}
            </div>
          </div>

          {/* Details */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col"
          >
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                 <span className="text-[10px] font-black uppercase tracking-widest text-primary">{product.brand}</span>
                 <span className="h-1 w-1 rounded-full bg-black/10" />
                 <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">{product.vendorName}</span>
              </div>
              <h1 className="font-heading text-3xl font-black text-foreground md:text-5xl">{product.name}</h1>
              
              <div className="flex items-center gap-4 pt-2">
                <div className="flex items-center gap-0.5 rounded-xl bg-green-50 px-3 py-1.5 border border-green-100">
                  <Star className="h-3.5 w-3.5 text-green-600 fill-green-600" />
                  <span className="text-xs font-black text-green-700">{product.rating}</span>
                </div>
                <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest">GST Rate: {product.gstRate}%</span>
                <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest">SKU: {product.sku || 'BM-10294'}</span>
              </div>
            </div>

            <div className="mt-8 space-y-1">
              <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Wholesale Unit Price</p>
              <div className="flex items-baseline gap-4">
                <span className="text-4xl font-black text-foreground">₹{product.bulkPrice}</span>
                <span className="text-xl text-muted-foreground line-through decoration-2">₹{product.mrp}</span>
                <span className="text-sm font-black text-green-600">You Save ₹{product.mrp - product.bulkPrice} per unit</span>
              </div>
              <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">
                {product.packSize} · Minimum order quantity: {product.moq} {product.unit}s
              </p>
            </div>

            <p className="mt-8 text-sm font-medium text-muted-foreground leading-relaxed">
              {product.description || "Premium wholesale product sourced directly from verified manufacturers. Assured quality with transparent pricing and reliable logistics support for your business growth."}
            </p>

            {/* Quantity Selector */}
            <div className="mt-10 flex flex-col gap-4 p-6 rounded-[32px] bg-secondary/30 border border-black/5">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black uppercase tracking-widest text-foreground">Set Wholesale Bulk Quantity</span>
                <span className="text-[10px] font-bold text-muted-foreground">Min. {product.moq} {product.unit}s required</span>
              </div>
              
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-2 rounded-2xl bg-white border border-black/5 p-1.5 shadow-sm">
                  <button 
                    onClick={() => setQty(Math.max(product.moq, initQty - (product.packCount || 1)))} 
                    className="flex h-10 w-10 items-center justify-center rounded-xl hover:bg-secondary transition-colors text-muted-foreground"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="w-16 text-center text-lg font-black">{initQty}</span>
                  <button 
                    onClick={() => setQty(initQty + (product.packCount || 1))} 
                    className="flex h-10 w-10 items-center justify-center rounded-xl hover:bg-secondary transition-colors text-muted-foreground"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
                
                <div className="flex-1 flex flex-col items-end">
                   <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-1">Estimated Total Bill</p>
                   <p className="text-2xl font-black text-primary">₹{(product.bulkPrice * initQty).toLocaleString()}</p>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="mt-8 flex flex-wrap gap-4">
              <button className="flex-1 h-16 rounded-2xl bg-primary text-white text-xs font-black uppercase tracking-widest shadow-2xl shadow-primary/20 transition-all hover:scale-[1.02] active:scale-[0.98]">
                Add to Wholesale Cart
              </button>
              <button className="flex h-16 items-center gap-3 px-8 rounded-2xl border border-black/5 bg-white text-xs font-black uppercase tracking-widest text-foreground hover:bg-black/5 transition-all">
                <Bell className="h-5 w-5" /> Price Alert
              </button>
            </div>

            {/* Trust features */}
            <div className="mt-10 grid gap-4 grid-cols-2">
              <div className="flex items-center gap-4 p-4 rounded-2xl bg-white border border-black/5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/5 text-primary">
                  <Truck className="h-5 w-5" />
                </div>
                <div>
                   <p className="text-[10px] font-black uppercase tracking-widest text-foreground">Next-Day</p>
                   <p className="text-[9px] font-bold text-muted-foreground">Wholesale Delivery</p>
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 rounded-2xl bg-white border border-black/5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-green-50 text-green-600">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                   <p className="text-[10px] font-black uppercase tracking-widest text-foreground">Verified</p>
                   <p className="text-[9px] font-bold text-muted-foreground">GST Invoicing</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Related Products Section */}
        {related.length > 0 && (
          <section className="mt-20 pt-16 border-t border-black/5">
             <div className="flex items-center justify-between mb-10">
                <div>
                   <h2 className="font-heading text-2xl font-black text-foreground">Complete Your Sourcing</h2>
                   <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mt-1">Recommended products in {product.category}</p>
                </div>
                <Link href={`/browse?category=${product.categoryId}`}>
                   <button className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-primary hover:translate-x-1 transition-all">
                     View All <ArrowRight className="h-4 w-4" />
                   </button>
                </Link>
             </div>
             
             <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4">
               {related.map((p, i) => (
                 <ProductCard key={p.id} product={p} index={i} />
               ))}
             </div>
          </section>
        )}
      </div>
    </PageLayout>
  );
};

export default function ProductDetailPage({ params }: PageProps) {
  const { id } = use(params);
  return <ProductDetailContent id={id} />;
}
