"use client";

import Link from "next/link";
import { Plus, Check } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";
import type { Product } from "@/data/dummy";
import { useCart } from "@/contexts/CartContext";

interface ProductCardProps {
  product: Product;
  index?: number;
  customPrice?: number;
  tag?: string;
}

const ProductCard = ({ product, index = 0, customPrice, tag }: ProductCardProps) => {
  const displayPrice = customPrice ?? product.bulkPrice;
  const discountPercent = Math.round(((product.mrp - displayPrice) / product.mrp) * 100);
  const { addToCart, items } = useCart();
  const [added, setAdded] = useState(false);
  const cartQty = items.find(i => i.product.id === product.id)?.quantity ?? 0;

  function handleAdd(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      className="group relative flex flex-col h-full bg-white rounded-[48px] border border-black/[0.03] shadow-sm transition-all duration-300 hover:shadow-xl hover:shadow-black/5"
    >
      <Link href={`/product/${product.id}`} className="flex flex-col h-full p-3">
        {/* Image Area */}
        <div className="relative aspect-square w-full rounded-[38px] bg-secondary/40 overflow-hidden flex items-center justify-center p-2">
          {tag && (
            <div className="absolute top-4 left-4 bg-foreground/80 text-white text-[10px] font-black px-2 py-1 rounded-lg">
              {tag}
            </div>
          )}

          <img
            src={product.image}
            alt={product.title}
            className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-110"
            loading="lazy"
          />

          {discountPercent > 0 && (
            <div className="absolute top-4 right-4 bg-[#ef4444] text-white text-sm font-bold px-3 py-1.5 rounded-2xl shadow-lg ring-4 ring-white/10">
              {discountPercent}%
            </div>
          )}
        </div>

        {/* Content */}
        <div className="flex flex-1 flex-col px-4 pt-6 pb-2">
          <div className="flex-1">
            <h3 className="text-[22px] font-black text-[#1a1a1a] leading-tight mb-1 group-hover:text-primary transition-colors line-clamp-2 h-[52px]">
              {product.title}
            </h3>
            <p className="text-sm font-medium text-muted-foreground/60 mb-4">
              {product.packSize.split("×")[0].trim()} /pack
            </p>
          </div>

          <div className="flex items-center justify-between mt-auto pt-2">
            <div className="flex flex-col">
              <span className="text-2xl font-black text-[#1a1a1a]">₹{displayPrice}</span>
              <span className="text-sm font-bold text-red-500 line-through opacity-80">₹{product.mrp}</span>
            </div>
            <button
              onClick={handleAdd}
              className={`relative flex items-center justify-center h-12 rounded-[20px] text-white shadow-lg transition-all hover:scale-105 active:scale-95 ${cartQty > 0 ? "w-20 bg-success shadow-success/20 hover:shadow-success/40" : "w-16 bg-primary shadow-primary/20 hover:shadow-primary/40"}`}
            >
              {added ? (
                <Check className="h-5 w-5 stroke-[3]" />
              ) : (
                <Plus className="h-5 w-5 stroke-[4]" />
              )}
              {cartQty > 0 && (
                <span className="absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-foreground text-[9px] font-black text-white ring-2 ring-white">
                  {cartQty}
                </span>
              )}
            </button>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default ProductCard;
