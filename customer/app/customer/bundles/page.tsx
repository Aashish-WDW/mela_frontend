"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Plus, Trash2, Edit3, Check, X, Search, Package,
  ChevronRight, ArrowLeft, Truck, Zap, MapPin, Clock,
  ShieldCheck, CheckCircle2,
} from "lucide-react";
import PageLayout from "@/components/layout/PageLayout";
import { products } from "@/data/dummy";

// ── Types ─────────────────────────────────────────────────────────────────────
interface BundleItem {
  productId: string;
  title: string;
  image: string;
  bulkPrice: number;
  unit: string;
  quantity: number;
}

interface Bundle {
  id: string;
  name: string;
  items: BundleItem[];
}

// ── Initial data ──────────────────────────────────────────────────────────────
const seed: Bundle[] = [
  {
    id: "b1",
    name: "Weekly Staples",
    items: [
      { productId: products[0].id, title: products[0].title, image: products[0].image, bulkPrice: products[0].bulkPrice, unit: products[0].unit, quantity: 2 },
      { productId: products[2].id, title: products[2].title, image: products[2].image, bulkPrice: products[2].bulkPrice, unit: products[2].unit, quantity: 1 },
    ],
  },
  {
    id: "b2",
    name: "Snack Restock",
    items: [
      { productId: products[6].id, title: products[6].title, image: products[6].image, bulkPrice: products[6].bulkPrice, unit: products[6].unit, quantity: 3 },
      { productId: products[8].id, title: products[8].title, image: products[8].image, bulkPrice: products[8].bulkPrice, unit: products[8].unit, quantity: 2 },
    ],
  },
];

type Screen = "list" | "checkout" | "confirmation";

export default function BundlesPage() {
  const [screen, setScreen] = useState<Screen>("list");
  const [bundles, setBundles] = useState<Bundle[]>(seed);
  const [activeBundle, setActiveBundle] = useState<Bundle | null>(null);

  // Rename state
  const [renamingId, setRenamingId] = useState<string | null>(null);
  const [renameVal, setRenameVal] = useState("");

  // Add item panel
  const [addPanelId, setAddPanelId] = useState<string | null>(null);
  const [searchVal, setSearchVal] = useState("");

  // Checkout form
  const [deliveryType, setDeliveryType] = useState<"wholesale" | "express">("wholesale");
  const [address, setAddress] = useState({
    name: "Kumar General Store",
    line1: "Shop No. 12, Market Road",
    line2: "Ameerpet, Hyderabad",
    pincode: "500016",
    phone: "9876543210",
    gstin: "36AABCK1234F1Z5",
  });

  // ── Helpers ────────────────────────────────────────────────────────────────
  const bundleTotal = (b: Bundle) =>
    b.items.reduce((sum, i) => sum + i.bulkPrice * i.quantity, 0);

  const filteredProducts = products.filter((p) =>
    p.title.toLowerCase().includes(searchVal.toLowerCase()) ||
    p.brand.toLowerCase().includes(searchVal.toLowerCase())
  );

  // ── Bundle CRUD ────────────────────────────────────────────────────────────
  function createBundle() {
    const nb: Bundle = { id: `b${Date.now()}`, name: "New Bundle", items: [] };
    setBundles((prev) => [...prev, nb]);
    setRenamingId(nb.id);
    setRenameVal("New Bundle");
  }

  function deleteBundle(id: string) {
    setBundles((prev) => prev.filter((b) => b.id !== id));
  }

  function startRename(b: Bundle) {
    setRenamingId(b.id);
    setRenameVal(b.name);
  }

  function commitRename(id: string) {
    if (renameVal.trim()) {
      setBundles((prev) => prev.map((b) => b.id === id ? { ...b, name: renameVal.trim() } : b));
    }
    setRenamingId(null);
  }

  function addItem(bundleId: string, product: typeof products[0]) {
    setBundles((prev) => prev.map((b) => {
      if (b.id !== bundleId) return b;
      const exists = b.items.find((i) => i.productId === product.id);
      if (exists) {
        return { ...b, items: b.items.map((i) => i.productId === product.id ? { ...i, quantity: i.quantity + 1 } : i) };
      }
      return {
        ...b,
        items: [...b.items, {
          productId: product.id,
          title: product.title,
          image: product.image,
          bulkPrice: product.bulkPrice,
          unit: product.unit,
          quantity: 1,
        }],
      };
    }));
  }

  function updateItemQty(bundleId: string, productId: string, delta: number) {
    setBundles((prev) => prev.map((b) => {
      if (b.id !== bundleId) return b;
      return {
        ...b,
        items: b.items
          .map((i) => i.productId === productId ? { ...i, quantity: Math.max(1, i.quantity + delta) } : i),
      };
    }));
  }

  function removeItem(bundleId: string, productId: string) {
    setBundles((prev) => prev.map((b) => {
      if (b.id !== bundleId) return b;
      return { ...b, items: b.items.filter((i) => i.productId !== productId) };
    }));
  }

  function startCheckout(b: Bundle) {
    setActiveBundle(b);
    setScreen("checkout");
  }

  function placeOrder() {
    setScreen("confirmation");
  }

  // ── Screens ────────────────────────────────────────────────────────────────

  if (screen === "confirmation" && activeBundle) {
    return (
      <PageLayout>
        <div className="container-ismart py-20 flex flex-col items-center text-center max-w-lg mx-auto">
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 200, damping: 15 }}
            className="flex h-24 w-24 items-center justify-center rounded-full bg-emerald-100 mb-6">
            <CheckCircle2 className="h-12 w-12 text-emerald-500" />
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <h1 className="font-heading text-3xl font-black text-foreground mb-2">Order Placed!</h1>
            <p className="text-sm text-muted-foreground mb-1">
              Bundle: <span className="font-bold text-foreground">{activeBundle.name}</span>
            </p>
            <p className="text-sm text-muted-foreground mb-6">
              {deliveryType === "wholesale" ? "Wholesale delivery — next day" : "Express delivery — within 2–4 hrs"}
            </p>
            <p className="text-xs text-muted-foreground mb-8">
              Delivering to <span className="font-semibold text-foreground">{address.name}</span>, {address.line2}
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/orders">
                <button className="h-12 px-8 rounded-2xl bg-primary text-white text-xs font-black uppercase tracking-widest shadow-lg shadow-primary/20 hover:scale-[1.02] transition-transform">
                  Track Orders
                </button>
              </Link>
              <button
                onClick={() => { setScreen("list"); setActiveBundle(null); }}
                className="h-12 px-8 rounded-2xl border border-border text-xs font-black uppercase tracking-widest hover:bg-secondary transition-colors"
              >
                Back to Bundles
              </button>
            </div>
          </motion.div>
        </div>
      </PageLayout>
    );
  }

  if (screen === "checkout" && activeBundle) {
    const subtotal = bundleTotal(activeBundle);
    const gst = activeBundle.items.reduce((sum, i) => {
      const p = products.find((x) => x.id === i.productId);
      return sum + (i.bulkPrice * i.quantity * (p?.gstRate ?? 5)) / 100;
    }, 0);
    const deliveryFee = subtotal > 2000 ? 0 : deliveryType === "express" ? 99 : 49;
    const total = subtotal + gst + deliveryFee;

    return (
      <PageLayout>
        <div className="container-ismart py-6 max-w-5xl">
          <div className="mb-6 flex items-center gap-3">
            <button onClick={() => setScreen("list")} className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground hover:text-foreground">
              <ArrowLeft className="h-4 w-4" />
            </button>
            <div>
              <h1 className="font-heading text-2xl font-bold text-foreground">Checkout Bundle</h1>
              <p className="text-xs text-muted-foreground font-semibold">{activeBundle.name}</p>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row gap-8">
            {/* Left: Form */}
            <div className="flex-1 space-y-6">
              {/* Delivery address */}
              <div className="rounded-2xl border border-border bg-background p-6">
                <div className="flex items-center gap-2 mb-4">
                  <MapPin className="h-5 w-5 text-primary" />
                  <h2 className="font-heading text-base font-bold text-foreground">Delivery Address</h2>
                </div>
                <div className="space-y-3">
                  {[
                    { key: "name", label: "Business Name" },
                    { key: "line1", label: "Address Line 1" },
                    { key: "line2", label: "Area / City" },
                    { key: "pincode", label: "Pincode" },
                    { key: "phone", label: "Phone Number" },
                    { key: "gstin", label: "GSTIN" },
                  ].map(({ key, label }) => (
                    <div key={key}>
                      <label className="mb-1 block text-xs font-medium text-foreground">{label}</label>
                      <input
                        value={address[key as keyof typeof address]}
                        onChange={(e) => setAddress({ ...address, [key]: e.target.value })}
                        className="h-10 w-full rounded-lg border border-border bg-background px-3 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Delivery type */}
              <div className="rounded-2xl border border-border bg-background p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Truck className="h-5 w-5 text-primary" />
                  <h2 className="font-heading text-base font-bold text-foreground">Delivery Type</h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    { type: "wholesale" as const, icon: <Truck className="h-5 w-5" />, label: "Wholesale", sub: "Next-day delivery", price: subtotal > 2000 ? "FREE" : "₹49" },
                    { type: "express" as const, icon: <Zap className="h-5 w-5" />, label: "Express", sub: "Same-day (2–4 hrs)", price: "₹99" },
                  ].map((opt) => (
                    <button
                      key={opt.type}
                      onClick={() => setDeliveryType(opt.type)}
                      className={`flex items-center gap-3 rounded-xl border-2 p-4 text-left transition-colors ${deliveryType === opt.type ? "border-primary bg-primary/5" : "border-border hover:border-primary/40"}`}
                    >
                      <span className={deliveryType === opt.type ? "text-primary" : "text-muted-foreground"}>{opt.icon}</span>
                      <div>
                        <p className="text-sm font-semibold text-foreground">{opt.label}</p>
                        <p className="text-xs text-muted-foreground">{opt.sub}</p>
                        <p className="text-xs font-bold text-primary mt-0.5">{opt.price}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={placeOrder}
                className="w-full rounded-xl bg-primary py-3 text-sm font-bold text-primary-foreground shadow-md shadow-primary/20 hover:scale-[1.02] transition-transform"
              >
                Place Order — ₹{Math.round(total).toLocaleString()}
              </button>
            </div>

            {/* Right: Summary */}
            <aside className="lg:w-80 shrink-0">
              <div className="sticky top-24 rounded-2xl border border-border bg-background p-6 space-y-4">
                <h3 className="font-heading text-base font-bold text-foreground">Order Summary</h3>
                <div className="space-y-3 max-h-60 overflow-y-auto">
                  {activeBundle.items.map((item) => (
                    <div key={item.productId} className="flex items-center gap-3">
                      <div className="h-10 w-10 shrink-0 rounded-lg border border-border bg-secondary p-1 overflow-hidden">
                        <img src={item.image} alt={item.title} className="h-full w-full object-contain" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-semibold text-foreground truncate">{item.title}</p>
                        <p className="text-[10px] text-muted-foreground">× {item.quantity}</p>
                      </div>
                      <p className="text-xs font-bold text-foreground shrink-0">₹{(item.bulkPrice * item.quantity).toLocaleString()}</p>
                    </div>
                  ))}
                </div>
                <div className="border-t border-border pt-3 space-y-2 text-sm">
                  <div className="flex justify-between text-muted-foreground">
                    <span>Subtotal</span><span>₹{subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-muted-foreground">
                    <span>GST</span><span>₹{Math.round(gst).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-muted-foreground">
                    <span>Delivery</span>
                    <span className={deliveryFee === 0 ? "text-emerald-600 font-bold" : ""}>{deliveryFee === 0 ? "FREE" : `₹${deliveryFee}`}</span>
                  </div>
                  <div className="flex justify-between font-black text-foreground border-t border-border pt-2">
                    <span>Total</span><span className="text-primary">₹{Math.round(total).toLocaleString()}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 rounded-xl bg-primary/5 border border-primary/10 p-3">
                  <ShieldCheck className="h-4 w-4 text-primary shrink-0" />
                  <p className="text-[10px] font-medium text-muted-foreground">GST invoice included with every order</p>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </PageLayout>
    );
  }

  // ── List screen ────────────────────────────────────────────────────────────
  return (
    <PageLayout>
      <div className="bg-secondary/30 border-b border-black/5">
        <div className="container-ismart py-8">
          <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-2">
            <Link href="/" className="hover:text-primary transition-colors">Home</Link>
            <ChevronRight className="h-3 w-3" />
            <span className="text-foreground">My Bundles</span>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <h1 className="font-heading text-3xl font-black text-foreground md:text-4xl">My Bundles</h1>
              <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest mt-1">Group products for quick reordering</p>
            </div>
            <button
              onClick={createBundle}
              className="flex items-center gap-2 rounded-2xl bg-primary px-5 py-3 text-xs font-black uppercase tracking-widest text-white shadow-lg shadow-primary/20 hover:scale-[1.02] transition-transform"
            >
              <Plus className="h-4 w-4" /> New Bundle
            </button>
          </div>
        </div>
      </div>

      <div className="container-ismart py-10">
        {bundles.length === 0 ? (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col items-center py-20 text-center">
            <div className="h-20 w-20 rounded-full bg-secondary flex items-center justify-center mb-6">
              <Package className="h-9 w-9 text-muted-foreground" />
            </div>
            <h2 className="text-xl font-black text-foreground">No bundles yet</h2>
            <p className="text-sm text-muted-foreground mt-2 max-w-xs">Create a bundle to group products you order frequently.</p>
            <button onClick={createBundle} className="mt-6 rounded-2xl bg-primary px-6 py-3 text-xs font-black uppercase tracking-widest text-white shadow-lg shadow-primary/20 hover:scale-[1.02] transition-transform">
              Create First Bundle
            </button>
          </motion.div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            <AnimatePresence>
              {bundles.map((bundle) => (
                <motion.div
                  key={bundle.id}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="rounded-[28px] border border-border/60 bg-background shadow-sm overflow-hidden"
                >
                  {/* Bundle Header */}
                  <div className="flex items-center justify-between px-6 py-4 border-b border-border/40 bg-secondary/20">
                    {renamingId === bundle.id ? (
                      <div className="flex items-center gap-2 flex-1 mr-2">
                        <input
                          autoFocus
                          value={renameVal}
                          onChange={(e) => setRenameVal(e.target.value)}
                          onKeyDown={(e) => { if (e.key === "Enter") commitRename(bundle.id); if (e.key === "Escape") setRenamingId(null); }}
                          className="flex-1 min-w-0 rounded-lg border border-primary/40 bg-background px-3 py-1.5 text-sm font-bold outline-none focus:border-primary"
                        />
                        <button onClick={() => commitRename(bundle.id)} className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary text-white">
                          <Check className="h-3.5 w-3.5" />
                        </button>
                        <button onClick={() => setRenamingId(null)} className="flex h-7 w-7 items-center justify-center rounded-lg border border-border text-muted-foreground">
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2">
                        <h3 className="font-heading text-base font-black text-foreground">{bundle.name}</h3>
                        <button onClick={() => startRename(bundle)} className="text-muted-foreground hover:text-foreground transition-colors">
                          <Edit3 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    )}
                    <button onClick={() => deleteBundle(bundle.id)} className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground hover:bg-red-50 hover:text-red-500 transition-colors">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  {/* Bundle Items */}
                  <div className="px-6 py-4 space-y-3 min-h-[80px]">
                    {bundle.items.length === 0 ? (
                      <p className="text-xs text-muted-foreground italic">No items yet — add some below.</p>
                    ) : (
                      bundle.items.map((item) => (
                        <div key={item.productId} className="flex items-center gap-3">
                          <div className="h-10 w-10 shrink-0 rounded-xl border border-border bg-secondary overflow-hidden p-1">
                            <img src={item.image} alt={item.title} className="h-full w-full object-contain" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-xs font-semibold text-foreground truncate">{item.title}</p>
                            <p className="text-[10px] text-muted-foreground">₹{item.bulkPrice}/{item.unit}</p>
                          </div>
                          <div className="flex items-center gap-1 rounded-lg border border-border bg-secondary/30 p-0.5">
                            <button onClick={() => updateItemQty(bundle.id, item.productId, -1)} className="flex h-6 w-6 items-center justify-center rounded text-muted-foreground hover:bg-white transition-colors">
                              <span className="text-xs font-black">−</span>
                            </button>
                            <span className="w-6 text-center text-xs font-black">{item.quantity}</span>
                            <button onClick={() => updateItemQty(bundle.id, item.productId, 1)} className="flex h-6 w-6 items-center justify-center rounded text-muted-foreground hover:bg-white transition-colors">
                              <span className="text-xs font-black">+</span>
                            </button>
                          </div>
                          <button onClick={() => removeItem(bundle.id, item.productId)} className="text-muted-foreground hover:text-red-500 transition-colors">
                            <X className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      ))
                    )}
                  </div>

                  {/* Add Item Panel */}
                  {addPanelId === bundle.id ? (
                    <div className="border-t border-border/40 px-6 py-4 bg-secondary/10">
                      <div className="relative mb-3">
                        <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
                        <input
                          autoFocus
                          value={searchVal}
                          onChange={(e) => setSearchVal(e.target.value)}
                          placeholder="Search products..."
                          className="h-9 w-full rounded-xl border border-border bg-background pl-9 pr-3 text-xs outline-none focus:border-primary"
                        />
                      </div>
                      <div className="max-h-48 overflow-y-auto space-y-1">
                        {filteredProducts.slice(0, 8).map((p) => (
                          <button
                            key={p.id}
                            onClick={() => addItem(bundle.id, p)}
                            className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left hover:bg-background transition-colors"
                          >
                            <div className="h-8 w-8 shrink-0 rounded-lg border border-border bg-white p-0.5 overflow-hidden">
                              <img src={p.image} alt={p.title} className="h-full w-full object-contain" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-xs font-semibold text-foreground truncate">{p.title}</p>
                              <p className="text-[10px] text-muted-foreground">₹{p.bulkPrice}/{p.unit}</p>
                            </div>
                            <Plus className="h-3.5 w-3.5 text-primary shrink-0" />
                          </button>
                        ))}
                      </div>
                      <button onClick={() => { setAddPanelId(null); setSearchVal(""); }} className="mt-2 text-xs font-bold text-muted-foreground hover:text-foreground transition-colors">
                        Close
                      </button>
                    </div>
                  ) : null}

                  {/* Bundle Footer */}
                  <div className="flex items-center justify-between px-6 py-4 border-t border-border/40 bg-secondary/10">
                    <div>
                      <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Bundle Total</p>
                      <p className="text-lg font-black text-foreground">₹{bundleTotal(bundle).toLocaleString()}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => { setAddPanelId(addPanelId === bundle.id ? null : bundle.id); setSearchVal(""); }}
                        className="flex items-center gap-1.5 rounded-xl border border-border px-3 py-2 text-xs font-bold text-foreground hover:bg-secondary transition-colors"
                      >
                        <Plus className="h-3.5 w-3.5" /> Add Item
                      </button>
                      <button
                        onClick={() => startCheckout(bundle)}
                        disabled={bundle.items.length === 0}
                        className="flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2 text-xs font-black uppercase tracking-widest text-white shadow-md shadow-primary/20 hover:scale-[1.02] transition-transform disabled:opacity-40 disabled:pointer-events-none"
                      >
                        Order <ChevronRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </PageLayout>
  );
}
