"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
  Trash2,
  Minus,
  Plus,
  ArrowRight,
  ShoppingCart,
  ChevronRight,
  ShieldCheck,
  Truck
} from "lucide-react";
import Link from "next/link";
import PageLayout from "@/components/layout/PageLayout";
import { useCart } from "@/contexts/CartContext";

const CartPage = () => {
  const { items, removeFromCart, updateQuantity } = useCart();

  const subtotal = items.reduce((acc, item) => acc + item.product.bulkPrice * item.quantity, 0);
  const gst = subtotal * 0.18;
  const deliveryFee = subtotal > 2000 ? 0 : 150;
  const total = subtotal + gst + deliveryFee;

  return (
    <PageLayout>
      <div className="bg-secondary/30 border-b border-black/5">
        <div className="container-ismart py-8">
          <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-2">
            <Link href="/" className="hover:text-primary transition-colors">Home</Link>
            <ChevronRight className="h-3 w-3" />
            <span className="text-foreground">Shopping Cart</span>
          </div>
          <h1 className="font-heading text-3xl font-black text-foreground md:text-4xl">Your Cart</h1>
          <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest mt-1">Review your wholesale selection</p>
        </div>
      </div>

      <div className="container-ismart py-10">
        {items.length === 0 ? (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col items-center py-20 text-center">
            <div className="h-24 w-24 rounded-full bg-secondary flex items-center justify-center mb-6">
              <ShoppingCart className="h-10 w-10 text-muted-foreground" />
            </div>
            <h2 className="text-xl font-black text-foreground">Your cart is empty</h2>
            <p className="text-sm text-muted-foreground mt-2 max-w-xs">Looks like you haven&apos;t added any products to your cart yet.</p>
            <Link href="/browse" className="mt-8">
              <button className="h-12 px-8 rounded-2xl bg-primary text-white text-xs font-black uppercase tracking-widest shadow-xl shadow-primary/20 transition-transform hover:scale-105">
                Browse Products
              </button>
            </Link>
          </motion.div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-3">
            {/* Items List */}
            <div className="lg:col-span-2 space-y-4">
              <AnimatePresence>
                {items.map((item) => (
                  <motion.div
                    key={item.product.id}
                    layout
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="flex flex-col sm:flex-row items-center gap-6 rounded-[32px] border border-black/5 bg-white p-6 transition-all hover:shadow-xl hover:border-primary/20"
                  >
                    <div className="h-24 w-24 shrink-0 overflow-hidden rounded-2xl border border-black/5">
                      <img src={item.product.image} alt={item.product.title} className="h-full w-full object-contain p-2" />
                    </div>

                    <div className="flex-1 flex flex-col gap-1 min-w-0 w-full">
                      <div className="flex items-start justify-between">
                        <div>
                          <p className="text-[10px] font-black uppercase tracking-widest text-primary mb-1">{item.product.brand}</p>
                          <h3 className="font-heading text-lg font-black text-foreground truncate">{item.product.title}</h3>
                        </div>
                        <button
                          onClick={() => removeFromCart(item.product.id)}
                          className="p-2 text-muted-foreground hover:text-red-500 transition-colors"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                        <div className="flex items-center gap-1 rounded-xl border border-black/5 bg-secondary/30 p-1">
                          <button
                            onClick={() => updateQuantity(item.product.id, -1)}
                            className="flex h-8 w-8 items-center justify-center rounded-lg hover:bg-white transition-colors text-muted-foreground"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="w-8 text-center text-xs font-black">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.product.id, 1)}
                            className="flex h-8 w-8 items-center justify-center rounded-lg hover:bg-white transition-colors text-muted-foreground"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>

                        <div className="text-right">
                          <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-1 items-center flex gap-1 justify-end">
                            ₹{item.product.bulkPrice} × {item.quantity}
                          </p>
                          <p className="text-lg font-black text-foreground">₹{(item.product.bulkPrice * item.quantity).toLocaleString()}</p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Summary Sidebar */}
            <aside className="space-y-6">
              <div className="rounded-[40px] border border-black/5 bg-white p-8 shadow-2xl">
                <h2 className="font-heading text-xl font-black text-foreground mb-6">Bill Summary</h2>

                <div className="space-y-3 pb-6 border-b border-black/5">
                  <div className="flex justify-between text-sm font-medium text-muted-foreground">
                    <span>Subtotal</span>
                    <span className="text-foreground">₹{subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm font-medium text-muted-foreground">
                    <span>GST (18%)</span>
                    <span className="text-foreground">₹{Math.round(gst).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm font-medium text-muted-foreground">
                    <span>Delivery Fee</span>
                    <span className={deliveryFee === 0 ? "text-green-500 font-bold" : "text-foreground"}>
                      {deliveryFee === 0 ? "FREE" : `₹${deliveryFee}`}
                    </span>
                  </div>
                </div>

                <div className="pt-6 flex justify-between items-center mb-8">
                  <span className="text-base font-black text-foreground">Grand Total</span>
                  <span className="text-2xl font-black text-primary">₹{Math.round(total).toLocaleString()}</span>
                </div>

                <Link href="/checkout">
                  <button className="w-full flex items-center justify-center gap-3 rounded-[24px] bg-primary py-4 text-sm font-black uppercase tracking-widest text-white shadow-xl shadow-primary/20 transition-all hover:scale-[1.02] active:scale-[0.98]">
                    Checkout Now <ArrowRight className="h-4 w-4" />
                  </button>
                </Link>

                {deliveryFee > 0 && (
                  <div className="mt-6 flex items-center gap-3 rounded-2xl bg-amber-50 p-4 border border-amber-100">
                    <Truck className="h-5 w-5 text-amber-600" />
                    <p className="text-[10px] font-bold text-amber-700 leading-normal">
                      Add ₹{(2000 - subtotal).toLocaleString()} more for <span className="font-black">FREE WHOLESALE DELIVERY</span>
                    </p>
                  </div>
                )}
              </div>

              <div className="rounded-3xl border border-black/5 bg-primary/5 p-6 space-y-4">
                <div className="flex items-center gap-3">
                  <ShieldCheck className="h-5 w-5 text-primary" />
                  <p className="text-xs font-black uppercase tracking-widest text-foreground">Secure Wholesale Checkout</p>
                </div>
                <p className="text-[10px] font-medium text-muted-foreground leading-relaxed">
                  Every order on Bazar Mela is protected by our Quality Guarantee. We verify each vendor to ensure you receive authentic products.
                </p>
              </div>
            </aside>
          </div>
        )}
      </div>
    </PageLayout>
  );
};

export default CartPage;
