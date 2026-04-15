"use client";

import { useState, useEffect, useRef, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Package,
  Plus,
  Search,
  Filter,
  ArrowUpDown,
  Edit2,
  Trash2,
  CheckCircle2,
  AlertCircle,
  Clock,
  Download,
  Upload,
  ChevronLeft,
  ArrowRight,
  X,
  Check,
  ChevronDown,
  Image as ImageIcon,
  Tag,
  IndianRupee,
  BarChart2,
  Layers,
  ArrowUpAZ,
  ArrowDownAZ,
  ArrowUp01,
  ArrowDown01,
  SlidersHorizontal,
  Link as LinkIcon,
  ChevronRight,
  Loader2,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import Skeleton, { SkeletonCard } from "@/components/ui/Skeleton";

// ─── Data ─────────────────────────────────────────────────────────────────────

type ProductStatus = "active" | "low_stock" | "out_of_stock";
type ApprovalStatus = "approved" | "disapproved" | "pending";

interface Product {
  id: string;
  name: string;
  sku: string;
  category: string;
  costPrice: number;
  sellingPrice: number;
  stock: number;
  status: ProductStatus;
  approvalStatus: ApprovalStatus;
  rejectionReason?: string;
  image: string;
}

const initialProducts: Product[] = [
  {
    id: "P-1001",
    name: "Premium Cotton White Shirt",
    sku: "SH-CW-001",
    category: "Men's Apparel",
    costPrice: 450,
    sellingPrice: 899,
    stock: 124,
    status: "active",
    approvalStatus: "approved",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1780&auto=format&fit=crop",
  },
  {
    id: "P-1002",
    name: "Classic Denim Jeans",
    sku: "JN-BL-002",
    category: "Bottomwear",
    costPrice: 850,
    sellingPrice: 1599,
    stock: 12,
    status: "low_stock",
    approvalStatus: "approved",
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?q=80&w=1926&auto=format&fit=crop",
  },
  {
    id: "P-1003",
    name: "Smart Casual Blazer",
    sku: "BZ-NV-003",
    category: "Outerwear",
    costPrice: 2200,
    sellingPrice: 4500,
    stock: 45,
    status: "active",
    approvalStatus: "approved",
    image: "https://images.unsplash.com/photo-1594932224031-9ffb0d96ee67?q=80&w=1780&auto=format&fit=crop",
  },
  {
    id: "P-1004",
    name: "Tech Performance Hoodie",
    sku: "HD-BK-004",
    category: "Activewear",
    costPrice: 750,
    sellingPrice: 1299,
    stock: 0,
    status: "out_of_stock",
    approvalStatus: "approved",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=1887&auto=format&fit=crop",
  },
  {
    id: "Q-901",
    name: "Summer Silk Blend Scarf",
    sku: "SC-SLK-901",
    category: "Accessories",
    costPrice: 200,
    sellingPrice: 599,
    stock: 45,
    status: "active",
    approvalStatus: "disapproved",
    rejectionReason: "Primary image has a watermask. Please upload high-resolution clear photography without overlays.",
    image: "https://images.unsplash.com/photo-1544256718-3bcf237f3974?q=80&w=1771&auto=format&fit=crop",
  },
  {
    id: "Q-902",
    name: "Artisan Leather Belt",
    sku: "BT-LTR-902",
    category: "Accessories",
    costPrice: 400,
    sellingPrice: 1299,
    stock: 20,
    status: "active",
    approvalStatus: "disapproved",
    rejectionReason: "Title contains promotional text. Please remove 'BEST DEAL' from the item name.",
    image: "https://images.unsplash.com/photo-1624222247344-550fb60583dc?q=80&w=1770&auto=format&fit=crop",
  },
];

const CATEGORIES = ["All", "Men's Apparel", "Bottomwear", "Outerwear", "Activewear", "Accessories"];
const STATUSES: { label: string; value: string }[] = [
  { label: "All Status", value: "all" },
  { label: "Active", value: "active" },
  { label: "Low Stock", value: "low_stock" },
  { label: "Out of Stock", value: "out_of_stock" },
];

type SortKey = "name_asc" | "name_desc" | "price_asc" | "price_desc" | "stock_asc" | "stock_desc";
const SORT_OPTIONS: { label: string; value: SortKey; icon: React.ReactNode }[] = [
  { label: "Name A → Z", value: "name_asc", icon: <ArrowUpAZ className="h-3.5 w-3.5" /> },
  { label: "Name Z → A", value: "name_desc", icon: <ArrowDownAZ className="h-3.5 w-3.5" /> },
  { label: "Price: Low → High", value: "price_asc", icon: <ArrowUp01 className="h-3.5 w-3.5" /> },
  { label: "Price: High → Low", value: "price_desc", icon: <ArrowDown01 className="h-3.5 w-3.5" /> },
  { label: "Stock: Low → High", value: "stock_asc", icon: <ArrowUp01 className="h-3.5 w-3.5" /> },
  { label: "Stock: High → Low", value: "stock_desc", icon: <ArrowDown01 className="h-3.5 w-3.5" /> },
];


// ─── Status Badge ──────────────────────────────────────────────────────────────

const StatusBadge = ({ status }: { status: string }) => {
  switch (status) {
    case "active":
      return (
        <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-[10px] font-black uppercase tracking-widest text-emerald-600 border border-emerald-100">
          <CheckCircle2 className="h-3 w-3" /> Active
        </span>
      );
    case "low_stock":
      return (
        <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 text-[10px] font-black uppercase tracking-widest text-amber-600 border border-amber-100">
          <AlertCircle className="h-3 w-3" /> Low Stock
        </span>
      );
    case "out_of_stock":
      return (
        <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-50 text-[10px] font-black uppercase tracking-widest text-rose-600 border border-rose-100">
          <Clock className="h-3 w-3" /> Out of Stock
        </span>
      );
    default:
      return null;
  }
};

const ApprovalBadge = ({ status, reason }: { status: ApprovalStatus; reason?: string }) => {
  if (status === "approved") return null;
  
  return (
    <div className="group relative inline-block">
      <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-100 text-[10px] font-black uppercase tracking-widest text-rose-700 border border-rose-200 cursor-help">
        <X className="h-3 w-3" /> Disapproved
      </span>
      {reason && (
        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 w-64 p-4 bg-white rounded-2xl shadow-2xl border border-black/5 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50 pointer-events-none">
          <p className="text-[10px] font-black uppercase tracking-widest text-rose-500 mb-2 flex items-center gap-2">
            <AlertCircle className="h-3 w-3" /> Rejection Reason
          </p>
          <p className="text-[10px] font-bold text-muted-foreground leading-relaxed uppercase">
            {reason}
          </p>
          <div className="absolute top-full left-1/2 -translate-x-1/2 border-8 border-transparent border-t-white" />
        </div>
      )}
    </div>
  );
};

// ─── Main Page ─────────────────────────────────────────────────────────────────

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);

  // Filter state
  const [filterOpen, setFilterOpen] = useState(false);
  const [filterCategory, setFilterCategory] = useState("All");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterMinPrice, setFilterMinPrice] = useState("");
  const [filterMaxPrice, setFilterMaxPrice] = useState("");
  const [approvalTab, setApprovalTab] = useState<"approved" | "disapproved">("approved");
  const filterRef = useRef<HTMLDivElement>(null);

  // Sort state
  const [sortOpen, setSortOpen] = useState(false);
  const [sortKey, setSortKey] = useState<SortKey | null>(null);
  const sortRef = useRef<HTMLDivElement>(null);


  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(t);
  }, []);

  // Close dropdowns on outside click
  useEffect(() => {
    function handler(e: MouseEvent) {
      if (filterRef.current && !filterRef.current.contains(e.target as Node)) setFilterOpen(false);
      if (sortRef.current && !sortRef.current.contains(e.target as Node)) setSortOpen(false);
    }
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const activeFilterCount = [
    filterCategory !== "All",
    filterStatus !== "all",
    filterMinPrice !== "",
    filterMaxPrice !== "",
  ].filter(Boolean).length;

  const activeSortLabel = sortKey ? SORT_OPTIONS.find((o) => o.value === sortKey)?.label : null;

  // Filtered + sorted products
  const displayed = useMemo(() => {
    let list = products.filter(p => p.approvalStatus === approvalTab);

    // Search
    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.sku.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      );
    }

    // Category
    if (filterCategory !== "All") list = list.filter((p) => p.category === filterCategory);

    // Status
    if (filterStatus !== "all") list = list.filter((p) => p.status === filterStatus);

    // Price
    const min = parseFloat(filterMinPrice);
    const max = parseFloat(filterMaxPrice);
    if (!isNaN(min)) list = list.filter((p) => p.sellingPrice >= min);
    if (!isNaN(max)) list = list.filter((p) => p.sellingPrice <= max);

    // Sort
    if (sortKey) {
      list.sort((a, b) => {
        switch (sortKey) {
          case "name_asc": return a.name.localeCompare(b.name);
          case "name_desc": return b.name.localeCompare(a.name);
          case "price_asc": return a.sellingPrice - b.sellingPrice;
          case "price_desc": return b.sellingPrice - a.sellingPrice;
          case "stock_asc": return a.stock - b.stock;
          case "stock_desc": return b.stock - a.stock;
        }
      });
    }

    return list;
  }, [products, searchTerm, filterCategory, filterStatus, filterMinPrice, filterMaxPrice, sortKey]);

  function clearFilters() {
    setFilterCategory("All");
    setFilterStatus("all");
    setFilterMinPrice("");
    setFilterMaxPrice("");
    setFilterOpen(false);
  }

  function handleAddProduct(p: Product) {
    setProducts((prev) => [p, ...prev]);
  }

  if (loading) {
    return (
      <div className="flex-1">
        <div className="bg-white border-b border-black/5">
          <div className="container-ismart py-10">
            <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
              <div className="space-y-4">
                <Skeleton width={120} height={12} />
                <Skeleton width={320} height={48} />
                <Skeleton width={180} height={10} />
              </div>
              <div className="flex gap-3">
                <Skeleton width={140} height={48} borderRadius={16} />
                <Skeleton width={140} height={48} borderRadius={16} />
              </div>
            </div>
          </div>
        </div>

        <div className="container-ismart py-12">
          {/* Stats Skeletons */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
            {[...Array(4)].map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>

          {/* Table Skeleton */}
          <div className="bg-white rounded-[48px] border border-black/5 shadow-sm overflow-hidden">
            <div className="px-10 py-6 border-b border-black/5 bg-secondary/20 flex justify-between">
              {[...Array(5)].map((_, i) => (
                <Skeleton key={i} width={100} height={10} />
              ))}
            </div>
            <div className="p-10 space-y-8">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="flex items-center gap-6">
                  <Skeleton width={80} height={80} borderRadius={24} />
                  <div className="flex-1 space-y-2">
                    <Skeleton width="40%" height={16} />
                    <Skeleton width="20%" height={10} />
                  </div>
                  <Skeleton width={100} height={20} />
                  <Skeleton width={140} height={12} />
                  <Skeleton width={44} height={44} borderRadius={16} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1">

      {/* Page Header */}
      <div className="bg-white border-b border-black/5">
        <div className="container-ismart py-10">
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Package className="h-4 w-4 text-primary" />
                <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Inventory Management</span>
              </div>
              <h1 className="font-heading text-4xl font-black text-foreground tracking-tight md:text-5xl">Product Catalog</h1>
              <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mt-2 flex items-center gap-2">
                Bazar Mela Analytics Engine <ArrowRight className="h-3 w-3" /> Inventory
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button className="flex h-12 items-center gap-3 px-6 rounded-2xl bg-secondary/50 text-[10px] font-black uppercase tracking-widest text-foreground hover:bg-secondary transition-all">
                <Upload className="h-4 w-4" /> Bulk Import
              </button>
              <Link
                href="/vendor/products/new"
                className="flex h-12 items-center gap-3 px-6 rounded-2xl bg-primary text-white text-[10px] font-black uppercase tracking-widest shadow-xl shadow-primary/20 transition-all hover:scale-105 active:scale-95"
              >
                <Plus className="h-4 w-4" /> Add Product
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="container-ismart py-12">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          {[
            { label: "Total Products", value: products.length, icon: <Package className="h-5 w-5" />, color: "emerald" },
            { label: "Active Listings", value: products.filter((p) => p.status === "active").length, icon: <CheckCircle2 className="h-5 w-5" />, color: "primary" },
            { label: "Out of Stock", value: products.filter((p) => p.status === "out_of_stock").length, icon: <Clock className="h-5 w-5" />, color: "rose" },
            { label: "Low Stock", value: products.filter((p) => p.status === "low_stock").length, icon: <AlertCircle className="h-5 w-5" />, color: "amber" },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="p-8 rounded-[40px] bg-white border border-black/5 shadow-sm group hover:shadow-xl transition-all"
            >
              <div className={`p-3 rounded-2xl bg-${stat.color === "primary" ? "primary/10" : stat.color + "-50"} text-${stat.color === "primary" ? "primary" : stat.color + "-600"} w-fit mb-6`}>
                {stat.icon}
              </div>
              <h3 className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-1">{stat.label}</h3>
              <p className="text-4xl font-black text-foreground tracking-tighter">{stat.value.toLocaleString()}</p>
            </motion.div>
          ))}
        </div>

        {/* Filter / Sort Bar */}
        <div className="flex flex-col md:flex-row gap-4 mb-10">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search by name, SKU or category..."
              className="w-full h-16 pl-14 pr-6 rounded-[24px] bg-white border border-black/5 focus:outline-none focus:ring-4 focus:ring-primary/5 transition-all font-medium text-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {/* Filter dropdown */}
          <div ref={filterRef} className="relative">
            <button
              onClick={() => { setFilterOpen((o) => !o); setSortOpen(false); }}
              className={`flex h-16 items-center gap-3 px-8 rounded-[24px] border text-[10px] font-black uppercase tracking-widest transition-all ${
                activeFilterCount > 0
                  ? "bg-primary text-white border-primary shadow-lg shadow-primary/20"
                  : "border-black/5 bg-white text-muted-foreground hover:bg-secondary/50"
              }`}
            >
              <SlidersHorizontal className="h-4 w-4" />
              Filter
              {activeFilterCount > 0 && (
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/25 text-[9px] font-black">
                  {activeFilterCount}
                </span>
              )}
            </button>

            <AnimatePresence>
              {filterOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.97 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 top-[calc(100%+8px)] z-30 w-80 rounded-[32px] border border-black/5 bg-white p-6 shadow-2xl"
                >
                  <div className="flex items-center justify-between mb-5">
                    <span className="text-[10px] font-black uppercase tracking-widest text-foreground">Filter By</span>
                    {activeFilterCount > 0 && (
                      <button
                        onClick={clearFilters}
                        className="text-[10px] font-black uppercase tracking-widest text-rose-500 hover:underline"
                      >
                        Clear All
                      </button>
                    )}
                  </div>

                  {/* Category */}
                  <div className="mb-5">
                    <p className="text-[9px] font-black uppercase tracking-widest text-muted-foreground mb-3">Category</p>
                    <div className="flex flex-wrap gap-2">
                      {CATEGORIES.map((c) => (
                        <button
                          key={c}
                          onClick={() => setFilterCategory(c)}
                          className={`h-8 px-3 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all ${
                            filterCategory === c
                              ? "bg-primary text-white shadow-md shadow-primary/20"
                              : "bg-secondary/50 text-muted-foreground hover:bg-secondary"
                          }`}
                        >
                          {c}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Status */}
                  <div className="mb-5">
                    <p className="text-[9px] font-black uppercase tracking-widest text-muted-foreground mb-3">Status</p>
                    <div className="flex flex-wrap gap-2">
                      {STATUSES.map((s) => (
                        <button
                          key={s.value}
                          onClick={() => setFilterStatus(s.value)}
                          className={`h-8 px-3 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all ${
                            filterStatus === s.value
                              ? "bg-primary text-white shadow-md shadow-primary/20"
                              : "bg-secondary/50 text-muted-foreground hover:bg-secondary"
                          }`}
                        >
                          {s.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Price Range */}
                  <div>
                    <p className="text-[9px] font-black uppercase tracking-widest text-muted-foreground mb-3">Selling Price Range (₹)</p>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground font-black">₹</span>
                        <input
                          type="number"
                          min="0"
                          placeholder="Min"
                          value={filterMinPrice}
                          onChange={(e) => setFilterMinPrice(e.target.value)}
                          className="w-full h-10 pl-7 pr-3 rounded-xl border border-black/8 bg-secondary/20 text-xs font-black focus:outline-none focus:ring-2 focus:ring-primary/10"
                        />
                      </div>
                      <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground font-black">₹</span>
                        <input
                          type="number"
                          min="0"
                          placeholder="Max"
                          value={filterMaxPrice}
                          onChange={(e) => setFilterMaxPrice(e.target.value)}
                          className="w-full h-10 pl-7 pr-3 rounded-xl border border-black/8 bg-secondary/20 text-xs font-black focus:outline-none focus:ring-2 focus:ring-primary/10"
                        />
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => setFilterOpen(false)}
                    className="mt-5 w-full h-11 rounded-2xl bg-primary text-white text-[10px] font-black uppercase tracking-widest shadow-lg shadow-primary/20 hover:scale-105 active:scale-95 transition-all"
                  >
                    Apply Filters
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Sort dropdown */}
          <div ref={sortRef} className="relative">
            <button
              onClick={() => { setSortOpen((o) => !o); setFilterOpen(false); }}
              className={`flex h-16 items-center gap-3 px-8 rounded-[24px] border text-[10px] font-black uppercase tracking-widest transition-all ${
                sortKey
                  ? "bg-foreground text-white border-foreground shadow-lg"
                  : "border-black/5 bg-white text-muted-foreground hover:bg-secondary/50"
              }`}
            >
              <ArrowUpDown className="h-4 w-4" />
              {activeSortLabel ? (
                <span className="max-w-28 truncate">{activeSortLabel}</span>
              ) : (
                "Sort"
              )}
            </button>

            <AnimatePresence>
              {sortOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.97 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 top-[calc(100%+8px)] z-30 w-64 rounded-[32px] border border-black/5 bg-white p-4 shadow-2xl"
                >
                  <div className="flex items-center justify-between mb-3 px-2">
                    <span className="text-[10px] font-black uppercase tracking-widest text-foreground">Sort By</span>
                    {sortKey && (
                      <button
                        onClick={() => { setSortKey(null); setSortOpen(false); }}
                        className="text-[10px] font-black uppercase tracking-widest text-rose-500 hover:underline"
                      >
                        Clear
                      </button>
                    )}
                  </div>
                  {SORT_OPTIONS.map((opt) => (
                    <button
                      key={opt.value}
                      onClick={() => { setSortKey(opt.value); setSortOpen(false); }}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${
                        sortKey === opt.value
                          ? "bg-primary text-white shadow-lg shadow-primary/20"
                          : "text-muted-foreground hover:bg-secondary/50 hover:text-foreground"
                      }`}
                    >
                      {opt.icon}
                      {opt.label}
                      {sortKey === opt.value && <Check className="h-3 w-3 ml-auto" />}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Active filter pills */}
        <AnimatePresence>
          {(activeFilterCount > 0 || sortKey) && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="flex flex-wrap items-center gap-2 mb-6 overflow-hidden"
            >
              <span className="text-[9px] font-black uppercase tracking-widest text-muted-foreground">Active:</span>
              {filterCategory !== "All" && (
                <span className="flex items-center gap-1.5 h-8 px-3 rounded-xl bg-primary/10 text-[9px] font-black uppercase tracking-widest text-primary">
                  {filterCategory}
                  <button onClick={() => setFilterCategory("All")}><X className="h-3 w-3" /></button>
                </span>
              )}
              {filterStatus !== "all" && (
                <span className="flex items-center gap-1.5 h-8 px-3 rounded-xl bg-primary/10 text-[9px] font-black uppercase tracking-widest text-primary">
                  {STATUSES.find((s) => s.value === filterStatus)?.label}
                  <button onClick={() => setFilterStatus("all")}><X className="h-3 w-3" /></button>
                </span>
              )}
              {filterMinPrice && (
                <span className="flex items-center gap-1.5 h-8 px-3 rounded-xl bg-primary/10 text-[9px] font-black uppercase tracking-widest text-primary">
                  Min ₹{filterMinPrice}
                  <button onClick={() => setFilterMinPrice("")}><X className="h-3 w-3" /></button>
                </span>
              )}
              {filterMaxPrice && (
                <span className="flex items-center gap-1.5 h-8 px-3 rounded-xl bg-primary/10 text-[9px] font-black uppercase tracking-widest text-primary">
                  Max ₹{filterMaxPrice}
                  <button onClick={() => setFilterMaxPrice("")}><X className="h-3 w-3" /></button>
                </span>
              )}
              {sortKey && (
                <span className="flex items-center gap-1.5 h-8 px-3 rounded-xl bg-foreground/10 text-[9px] font-black uppercase tracking-widest text-foreground">
                  {activeSortLabel}
                  <button onClick={() => setSortKey(null)}><X className="h-3 w-3" /></button>
                </span>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Products Table */}
        <div className="bg-white rounded-[48px] border border-black/5 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-secondary/20 border-b border-black/5">
                  <th className="px-10 py-6 text-[10px] font-black uppercase tracking-widest text-muted-foreground">Product Detail</th>
                  <th className="px-6 py-6 text-[10px] font-black uppercase tracking-widest text-muted-foreground">Category</th>
                  <th className="px-6 py-6 text-[10px] font-black uppercase tracking-widest text-muted-foreground text-center">Price</th>
                  <th className="px-6 py-6 text-[10px] font-black uppercase tracking-widest text-muted-foreground">Inventory Level</th>
                  <th className="px-6 py-6 text-[10px] font-black uppercase tracking-widest text-muted-foreground text-center">Status</th>
                  <th className="px-10 py-6 text-[10px] font-black uppercase tracking-widest text-muted-foreground text-right">Settings</th>
                </tr>
              </thead>
              <tbody>
                <AnimatePresence mode="popLayout">
                  {displayed.length === 0 ? (
                    <tr>
                      <td colSpan={6}>
                        <div className="flex flex-col items-center justify-center py-20 text-muted-foreground/40">
                          <Package className="h-16 w-16 mb-4" />
                          <p className="text-[10px] font-black uppercase tracking-widest">No products match your filters</p>
                        </div>
                      </td>
                    </tr>
                  ) : (
                    displayed.map((product, i) => (
                      <motion.tr
                        key={product.id}
                        layout
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ delay: i * 0.04 }}
                        className="group border-b border-black/5 last:border-0 hover:bg-secondary/10 transition-colors"
                      >
                        <td className="px-10 py-5">
                          <div className="flex items-center gap-5">
                            <div className="h-20 w-20 rounded-[24px] overflow-hidden border border-black/5 bg-secondary/50 flex-shrink-0">
                              <img
                                src={product.image}
                                alt={product.name}
                                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                              />
                            </div>
                            <div>
                              <h4 className="text-sm font-black text-foreground mb-1 tracking-tight">{product.name}</h4>
                              <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">SKU — {product.sku}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-5">
                          <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">{product.category}</span>
                        </td>
                        <td className="px-6 py-5">
                          <div className="flex flex-col items-center">
                            <span className="text-sm font-black text-foreground">₹{product.sellingPrice}</span>
                            <span className="text-[10px] font-bold text-muted-foreground line-through">₹{product.costPrice}</span>
                          </div>
                        </td>
                        <td className="px-6 py-5">
                          <div className="flex flex-col gap-2.5 w-40">
                            <div className="flex justify-between items-center text-[9px] font-black uppercase tracking-widest">
                              <span className={product.stock < 20 ? "text-rose-500" : "text-emerald-500"}>
                                {product.stock} Units
                              </span>
                              <span className="text-muted-foreground/60">Limit 250</span>
                            </div>
                            <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
                              <div
                                className={`h-full rounded-full transition-all duration-1000 ${product.stock < 20 ? "bg-rose-500" : "bg-emerald-500"}`}
                                style={{ width: `${Math.min((product.stock / 250) * 100, 100)}%` }}
                              />
                            </div>
                          </div>
                        </td>
                        <td className="py-6 px-4">
                          <div className="flex flex-col gap-2">
                            <StatusBadge status={product.status} />
                            <ApprovalBadge status={product.approvalStatus} reason={product.rejectionReason} />
                          </div>
                        </td>
                        <td className="px-10 py-5 text-right">
                          <div className="flex items-center justify-end gap-3 text-muted-foreground opacity-20 group-hover:opacity-100 transition-opacity">
                            <button className="h-11 w-11 flex items-center justify-center rounded-2xl hover:bg-white hover:text-primary hover:shadow-xl transition-all border border-transparent hover:border-black/5">
                              <Edit2 className="h-4 w-4" />
                            </button>
                            <button
                              onClick={() => setProducts((prev) => prev.filter((p) => p.id !== product.id))}
                              className="h-11 w-11 flex items-center justify-center rounded-2xl hover:bg-rose-50 hover:text-rose-500 hover:shadow-xl transition-all border border-transparent hover:border-rose-100"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </td>
                      </motion.tr>
                    ))
                  )}
                </AnimatePresence>
              </tbody>
            </table>
          </div>

          {/* Table Footer */}
          <div className="px-10 py-8 bg-secondary/5 flex items-center justify-between border-t border-black/5">
            <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">
              Showing {displayed.length} of {products.length} Items
            </p>
            <div className="flex items-center gap-3">
              <button disabled className="h-12 w-12 flex items-center justify-center rounded-2xl border border-black/5 bg-white opacity-50 cursor-not-allowed">
                <ChevronLeft className="h-4 w-4" />
              </button>
              <div className="flex items-center gap-2">
                {[1, 2, 3].map((page, i) => (
                  <button
                    key={i}
                    className={`h-12 w-12 flex items-center justify-center rounded-2xl text-[10px] font-black transition-all ${
                      page === 1 ? "bg-primary text-white shadow-xl shadow-primary/20" : "bg-white border border-black/5 text-muted-foreground hover:bg-secondary"
                    }`}
                  >
                    {page}
                  </button>
                ))}
              </div>
              <button className="h-12 w-12 flex items-center justify-center rounded-2xl border border-black/5 bg-white hover:bg-secondary transition-all">
                <ChevronLeft className="h-4 w-4 rotate-180" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
