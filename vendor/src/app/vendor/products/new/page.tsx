"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Package,
  ChevronLeft,
  ChevronRight,
  Check,
  Tag,
  IndianRupee,
  BarChart2,
  Image as ImageIcon,
  Plus,
  ArrowRight,
  Upload,
  X,
  Search,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Sparkles,
  Info,
  ChevronDown,
  Shirt,
  Watch,
  Activity,
  Layers,
  CloudSun,
  Clock
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import MediaSelector from "@/components/media/MediaSelector";

// --- Types & Data ---

const STEPS = [
  { id: 1, label: "Basic Details", icon: <Tag className="h-4 w-4" />, description: "Name, SKU and Category" },
  { id: 2, label: "Pricing", icon: <IndianRupee className="h-4 w-4" />, description: "Costs and margins" },
  { id: 3, label: "Inventory", icon: <BarChart2 className="h-4 w-4" />, description: "Stock and levels" },
  { id: 4, label: "Media Assets", icon: <ImageIcon className="h-4 w-4" />, description: "Product photography" },
];

const CATEGORIES = [
  { id: "apparel", name: "Men's Apparel", icon: <Shirt className="h-4 w-4" /> },
  { id: "bottom", name: "Bottomwear", icon: <Layers className="h-4 w-4" /> },
  { id: "outer", name: "Outerwear", icon: <CloudSun className="h-4 w-4" /> },
  { id: "active", name: "Activewear", icon: <Activity className="h-4 w-4" /> },
  { id: "acc", name: "Accessories", icon: <Watch className="h-4 w-4" /> },
];

interface NewProduct {
  name: string;
  sku: string;
  category: string;
  costPrice: string;
  sellingPrice: string;
  stock: string;
  imageUrl: string;
}

const emptyProduct: NewProduct = {
  name: "",
  sku: "",
  category: "",
  costPrice: "",
  sellingPrice: "",
  stock: "",
  imageUrl: "",
};

// --- Sub-Components ---

const CategorySelector = ({ value, onChange }: { value: string, onChange: (v: string) => void }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  
  const selectedCat = CATEGORIES.find(c => c.name === value);
  const filtered = CATEGORIES.filter(c => c.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full h-14 px-5 rounded-2xl border border-black/8 bg-secondary/20 flex items-center justify-between transition-all hover:bg-secondary/30 focus:ring-4 focus:ring-primary/10"
      >
        <div className="flex items-center gap-3">
          {selectedCat ? (
            <div className="flex items-center gap-3">
              <div className="p-1.5 rounded-lg bg-primary text-white">
                {selectedCat.icon}
              </div>
              <span className="text-sm font-black text-foreground uppercase tracking-wider">{selectedCat.name}</span>
            </div>
          ) : (
            <span className="text-sm font-medium text-muted-foreground">Select a business category...</span>
          )}
        </div>
        <ChevronDown className={`h-4 w-4 text-muted-foreground transition-transform ${isOpen ? "rotate-180" : ""}`} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 z-[60]"
            />
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              className="absolute left-0 right-0 top-[calc(100%+8px)] z-[70] bg-white rounded-3xl border border-black/5 shadow-2xl p-3 overflow-hidden"
            >
              <div className="relative mb-2">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground/40" />
                <input 
                  autoFocus
                  placeholder="Search categories..."
                  className="w-full h-11 pl-11 pr-4 rounded-xl bg-secondary/50 border-none text-xs font-bold focus:ring-0 placeholder:text-muted-foreground/40"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>

              <div className="max-h-60 overflow-y-auto space-y-1 custom-scrollbar">
                {filtered.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => {
                      onChange(cat.name);
                      setIsOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all ${
                      value === cat.name ? "bg-primary/10 text-primary" : "hover:bg-secondary/50 text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <div className={`p-1.5 rounded-lg ${value === cat.name ? "bg-primary text-white" : "bg-secondary"}`}>
                      {cat.icon}
                    </div>
                    <span className="text-[11px] font-black uppercase tracking-widest">{cat.name}</span>
                    {value === cat.name && <Check className="ml-auto h-4 w-4" />}
                  </button>
                ))}
                {filtered.length === 0 && (
                  <p className="p-4 text-[10px] font-black uppercase tracking-widest text-muted-foreground/50 text-center">No categories found</p>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default function AddProductPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [direction, setDirection] = useState(1);
  const [data, setData] = useState<NewProduct>(emptyProduct);
  const [submitting, setSubmitting] = useState(false);
  const [isDone, setIsDone] = useState(false);
  const [mediaSelectorOpen, setMediaSelectorOpen] = useState(false);

  // Form handlers
  const set = (field: keyof NewProduct, value: string) => {
    setData(prev => ({ ...prev, [field]: value }));
  };

  const nextStep = () => {
    if (step < 4) {
      setDirection(1);
      setStep(s => s + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const prevStep = () => {
    if (step > 1) {
      setDirection(-1);
      setStep(s => s - 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    await new Promise(r => setTimeout(r, 1500)); // Simulate API
    setSubmitting(false);
    setIsDone(true);
  };

  const handleMediaSelect = (urls: string[]) => {
    if (urls.length > 0) {
      set("imageUrl", urls[0]); // For now using the first one as primary
    }
  };

  const canContinue = () => {
    if (step === 1) return data.name.trim().length > 2 && data.sku.trim().length > 2 && data.category !== "";
    if (step === 2) return data.costPrice !== "" && data.sellingPrice !== "";
    if (step === 3) return data.stock !== "";
    return true;
  };

  if (isDone) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center p-6">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-lg bg-white rounded-[48px] border border-black/5 p-12 text-center shadow-2xl"
        >
          <div className="relative mb-8 flex justify-center">
            <div className="h-28 w-28 rounded-[40px] bg-amber-500 flex items-center justify-center shadow-2xl shadow-amber-500/20">
              <Clock className="h-14 w-14 text-white" strokeWidth={3} />
            </div>
            <motion.div
              initial={{ rotate: 180, scale: 0 }}
              animate={{ rotate: 0, scale: 1 }}
              transition={{ delay: 0.3 }}
              className="absolute -top-2 -right-2 h-10 w-10 bg-blue-500 rounded-full flex items-center justify-center text-white border-4 border-white shadow-lg"
            >
              <AlertCircle className="h-5 w-5" />
            </motion.div>
          </div>
          
          <h2 className="text-3xl font-black text-foreground tracking-tight mb-4">Submitted for Approval</h2>
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground mb-10">
            {data.name} has been sent to the desk. Admin review typically takes 24-48 hours.
          </p>
          
          <div className="flex flex-col gap-3">
            <Link 
              href="/vendor/products" 
              className="h-14 bg-foreground text-background rounded-2xl flex items-center justify-center text-[10px] font-black uppercase tracking-widest transition-all hover:bg-primary"
            >
              Go to Pending Queue
            </Link>
            <button 
              onClick={() => { setIsDone(false); setStep(1); setData(emptyProduct); }}
              className="h-14 bg-secondary/50 text-foreground rounded-2xl flex items-center justify-center text-[10px] font-black uppercase tracking-widest transition-all hover:bg-secondary"
            >
              Add Another Product
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="flex-1">
      {/* Header Area */}
      <div className="bg-white border-b border-black/5 sticky top-0 z-30">
        <div className="container-ismart py-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-center gap-6">
              <Link 
                href="/vendor/products" 
                className="h-14 w-14 rounded-2xl bg-secondary/50 flex items-center justify-center text-muted-foreground hover:bg-primary/10 hover:text-primary transition-all group"
              >
                <ChevronLeft className="h-6 w-6 group-hover:-translate-x-1 transition-transform" />
              </Link>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <Package className="h-4 w-4 text-primary" />
                  <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Product Management</span>
                </div>
                <h1 className="text-3xl font-black text-foreground tracking-tight">Create Listing</h1>
              </div>
            </div>

            {/* Stepper Header */}
            <div className="flex items-center gap-4 bg-secondary/20 p-2 rounded-2xl">
              {STEPS.map((s) => (
                <div 
                  key={s.id}
                  className={`flex h-10 w-10 items-center justify-center rounded-xl text-[10px] font-black transition-all ${
                    step === s.id ? "bg-primary text-white shadow-lg shadow-primary/20" : 
                    step > s.id ? "bg-emerald-500 text-white" : "bg-white/50 text-muted-foreground/40"
                  }`}
                >
                  {step > s.id ? <Check className="h-4 w-4" /> : s.id}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="container-ismart py-16">
        <div className="max-w-4xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-12">
            
            {/* Sidebar Guidance */}
            <div className="lg:col-span-1 space-y-12">
              <div className="space-y-6">
                <h3 className="text-sm font-black text-foreground uppercase tracking-widest">Navigation</h3>
                <div className="space-y-4">
                  {STEPS.map((s) => (
                    <div 
                      key={s.id}
                      className={`flex items-start gap-4 transition-all ${step === s.id ? "opacity-100" : "opacity-40"}`}
                    >
                      <div className={`mt-1 p-2 rounded-lg ${step === s.id ? "bg-primary/10 text-primary" : "bg-secondary text-muted-foreground"}`}>
                        {s.icon}
                      </div>
                      <div>
                        <p className="text-[11px] font-black uppercase tracking-widest text-foreground">{s.label}</p>
                        <p className="text-[9px] font-bold text-muted-foreground uppercase leading-tight mt-1">{s.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-6 rounded-3xl bg-secondary/20 border border-black/5">
                <div className="flex items-center gap-2 mb-3 text-primary">
                  <Info className="h-4 w-4" />
                  <span className="text-[10px] font-black uppercase tracking-widest">Vendor Tip</span>
                </div>
                <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider leading-relaxed">
                  Products with professional white-background photography convert **3.4x higher** on Bazar Mela.
                </p>
              </div>
            </div>

            {/* Form Content */}
            <div className="lg:col-span-2">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={step}
                  custom={direction}
                  initial={{ opacity: 0, x: direction > 0 ? 30 : -30, y: 15 }}
                  animate={{ opacity: 1, x: 0, y: 0 }}
                  exit={{ opacity: 0, x: direction > 0 ? -30 : 30, y: -15 }}
                  transition={{ 
                    duration: 0.4, 
                    ease: [0.22, 1, 0.36, 1] // Custom quintic ease
                  }}
                  className="bg-white rounded-[40px] border border-black/5 p-10 shadow-sm"
                >
                  {/* Step 1 — Basic Details */}
                  {step === 1 && (
                    <div className="space-y-8">
                      <div>
                        <h2 className="text-xl font-black text-foreground tracking-tight mb-6 flex items-center gap-3">
                          <Tag className="h-5 w-5 text-primary" /> General Information
                        </h2>
                        <div className="space-y-6">
                          <div>
                            <label className="block text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-3 px-1">Product Title</label>
                            <input 
                              type="text" 
                              placeholder="e.g. Handmade Hand-dyed Silk Scarf"
                              className="w-full h-15 px-6 rounded-2xl bg-secondary/20 border border-black/5 focus:ring-4 focus:ring-primary/10 text-sm font-medium transition-all"
                              value={data.name}
                              onChange={(e) => set("name", e.target.value)}
                            />
                          </div>
                          
                          <div className="grid grid-cols-2 gap-6">
                            <div>
                              <label className="block text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-3 px-1">Global SKU</label>
                              <input 
                                type="text" 
                                placeholder="PROD-SKU-001"
                                className="w-full h-15 px-6 rounded-2xl bg-secondary/20 border border-black/5 focus:ring-4 focus:ring-primary/10 text-sm font-black transition-all"
                                value={data.sku}
                                onChange={(e) => set("sku", e.target.value.toUpperCase())}
                              />
                            </div>
                            <div>
                              <label className="block text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-3 px-1">Store Category</label>
                              <CategorySelector value={data.category} onChange={(v) => set("category", v)} />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Step 2 — Pricing */}
                  {step === 2 && (
                    <div className="space-y-8">
                      <div>
                        <h2 className="text-xl font-black text-foreground tracking-tight mb-6 flex items-center gap-3">
                          <IndianRupee className="h-5 w-5 text-primary" /> Pricing & Financials
                        </h2>
                        <div className="grid grid-cols-2 gap-8 mb-8">
                          <div>
                            <label className="block text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-3 px-1">Cost Per Item</label>
                            <div className="relative">
                              <span className="absolute left-6 top-1/2 -translate-y-1/2 text-muted-foreground font-black text-base">₹</span>
                              <input 
                                type="number" 
                                placeholder="0.00"
                                className="w-full h-16 pl-10 pr-6 rounded-2xl bg-secondary/20 border border-black/5 focus:ring-4 focus:ring-primary/10 text-lg font-black transition-all"
                                value={data.costPrice}
                                onChange={(e) => set("costPrice", e.target.value)}
                              />
                            </div>
                          </div>
                          <div>
                            <label className="block text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-3 px-1">Selling Price</label>
                            <div className="relative">
                              <span className="absolute left-6 top-1/2 -translate-y-1/2 text-muted-foreground font-black text-base">₹</span>
                              <input 
                                type="number" 
                                placeholder="0.00"
                                className="w-full h-16 pl-10 pr-6 rounded-2xl bg-secondary/20 border border-black/5 focus:ring-4 focus:ring-primary/10 text-lg font-black transition-all"
                                value={data.sellingPrice}
                                onChange={(e) => set("sellingPrice", e.target.value)}
                              />
                            </div>
                          </div>
                        </div>

                        {data.costPrice && data.sellingPrice && (
                          <div className="p-8 rounded-[32px] bg-secondary/30 border border-black/5 flex items-center justify-between">
                            {(() => {
                              const cost = parseFloat(data.costPrice) || 0;
                              const sell = parseFloat(data.sellingPrice) || 0;
                              const profit = sell - cost;
                              const margin = ((profit / sell) * 100).toFixed(1);
                              return (
                                <>
                                  <div className="space-y-1">
                                    <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Estimated Margin</p>
                                    <p className={`text-3xl font-black ${profit > 0 ? "text-emerald-500" : "text-rose-500"}`}>{margin}%</p>
                                  </div>
                                  <div className="h-10 w-px bg-black/5" />
                                  <div className="space-y-1">
                                    <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Profit / Unit</p>
                                    <p className={`text-3xl font-black ${profit > 0 ? "text-emerald-500" : "text-rose-500"}`}>₹{profit.toLocaleString()}</p>
                                  </div>
                                  <div className={`h-12 w-12 rounded-full flex items-center justify-center ${profit > 0 ? "bg-emerald-100 text-emerald-600" : "bg-rose-100 text-rose-600"}`}>
                                    {profit > 0 ? <CheckCircle2 className="h-6 w-6" /> : <AlertCircle className="h-6 w-6" />}
                                  </div>
                                </>
                              );
                            })()}
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Step 3 — Inventory */}
                  {step === 3 && (
                    <div className="space-y-8">
                      <div>
                        <h2 className="text-xl font-black text-foreground tracking-tight mb-6 flex items-center gap-3">
                          <BarChart2 className="h-5 w-5 text-primary" /> Stock Inventory
                        </h2>
                        <div className="max-w-xs">
                          <label className="block text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-3 px-1">Quantity Available</label>
                          <input 
                            type="number" 
                            placeholder="0"
                            className="w-full h-16 px-6 rounded-2xl bg-secondary/20 border border-black/5 focus:ring-4 focus:ring-primary/10 text-xl font-black transition-all"
                            value={data.stock}
                            onChange={(e) => set("stock", e.target.value)}
                          />
                        </div>
                        
                        <div className="mt-10 grid grid-cols-2 gap-6">
                          <div className="p-6 rounded-3xl bg-secondary/20 border border-black/5 opacity-50">
                            <h4 className="text-[10px] font-black uppercase tracking-widest mb-2">Inventory Thresholds</h4>
                            <p className="text-[9px] font-bold text-muted-foreground uppercase leading-tight">Low stock alerts will trigger automatically when remaining units reach **15**.</p>
                          </div>
                          <div className="p-6 rounded-3xl bg-secondary/20 border border-black/5 opacity-50">
                            <h4 className="text-[10px] font-black uppercase tracking-widest mb-2">Stock Tracking</h4>
                            <p className="text-[9px] font-bold text-muted-foreground uppercase leading-tight text-primary">Managed by Bazar Mela System Engine</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Step 4 — Media */}
                  {step === 4 && (
                    <div className="space-y-8">
                      <div>
                        <h2 className="text-xl font-black text-foreground tracking-tight mb-6 flex items-center gap-3">
                          <ImageIcon className="h-5 w-5 text-primary" /> Product Assets
                        </h2>
                        <div className="space-y-6">
                          <div 
                            className="h-64 rounded-[40px] border-3 border-dashed border-black/5 bg-secondary/10 flex flex-col items-center justify-center cursor-pointer transition-all hover:bg-secondary/20 group overflow-hidden"
                            onClick={() => setMediaSelectorOpen(true)}
                          >
                            {data.imageUrl ? (
                              <div className="relative h-full w-full">
                                <img src={data.imageUrl} className="h-full w-full object-cover" alt="Preview" />
                                <button onClick={(e) => { e.stopPropagation(); set("imageUrl", ""); }} className="absolute top-4 right-4 h-10 w-10 bg-white shadow-xl rounded-full flex items-center justify-center text-rose-500 hover:scale-110 active:scale-95 transition-all">
                                  <X className="h-5 w-5" />
                                </button>
                              </div>
                            ) : (
                              <div className="flex flex-col items-center gap-4">
                                <div className="h-16 w-16 bg-white rounded-2xl flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                                  <Upload className="h-6 w-6 text-muted-foreground" />
                                </div>
                                <div className="text-center">
                                  <p className="text-[10px] font-black uppercase tracking-widest text-foreground mb-1">Upload Product Photos</p>
                                  <p className="text-[9px] font-bold text-muted-foreground uppercase tracking-widest px-8 leading-relaxed">Drag files or click to browser — High resolution JPG recommended</p>
                                </div>
                              </div>
                            )}
                          </div>
                          
                          <div>
                            <label className="block text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-3 px-1">Or Paste Image URL</label>
                            <input 
                              type="url" 
                              placeholder="https://images.unsplash.com/..."
                              className="w-full h-15 px-6 rounded-2xl bg-secondary/20 border border-black/5 focus:ring-4 focus:ring-primary/10 text-sm font-medium transition-all"
                              value={data.imageUrl}
                              onChange={(e) => set("imageUrl", e.target.value)}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Footer Navigation */}
                  <div className="mt-12 pt-10 border-t border-black/5 flex items-center justify-between">
                    <button 
                      onClick={step === 1 ? () => router.push("/vendor/products") : prevStep}
                      className="px-8 h-12 rounded-xl text-[10px] font-black uppercase tracking-widest text-muted-foreground hover:bg-secondary transition-all"
                    >
                      {step === 1 ? "Discard Changes" : "Previous Step"}
                    </button>
                    
                    {step < 4 ? (
                      <button 
                        disabled={!canContinue()}
                        onClick={nextStep}
                        className="px-10 h-12 rounded-xl bg-foreground text-background text-[10px] font-black uppercase tracking-widest transition-all hover:bg-primary disabled:opacity-30 disabled:cursor-not-allowed flex items-center gap-2"
                      >
                        Continue <ChevronRight className="h-4 w-4" />
                      </button>
                    ) : (
                      <button 
                        onClick={handleSubmit}
                        disabled={submitting}
                        className={`px-12 h-14 rounded-2xl bg-primary text-white text-[10px] font-black uppercase tracking-widest shadow-xl shadow-primary/20 transition-all hover:scale-105 active:scale-95 flex items-center gap-3 ${
                          submitting ? "opacity-70 pointer-events-none" : ""
                        }`}
                      >
                        {submitting ? (
                          <><Loader2 className="h-5 w-5 animate-spin" /> Finalizing...</>
                        ) : (
                          <><CheckCircle2 className="h-5 w-5" /> Confirm & Post Product</>
                        )}
                      </button>
                    )}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      <MediaSelector 
        isOpen={mediaSelectorOpen}
        onClose={() => setMediaSelectorOpen(false)}
        onSelect={handleMediaSelect}
        multiSelect={false}
      />
    </div>
  );
}
