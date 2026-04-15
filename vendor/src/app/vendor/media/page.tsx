"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Image as ImageIcon,
  Upload,
  Search,
  Filter,
  MoreVertical,
  Trash2,
  Copy,
  Tag,
  X,
  Plus,
  ChevronRight,
  FolderOpen,
  Info,
  Maximize2,
  CheckCircle2,
  ArrowRight,
  HardDrive
} from "lucide-react";
import Skeleton, { SkeletonCard } from "@/components/ui/Skeleton";

// --- Mock Media Data ---
const mockMedia = [
  { id: 1, name: "Summer Collection Hero", size: "1.2 MB", dim: "1920x1080", collection: "Summer 24", url: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?q=80&w=1770&auto=format&fit=crop", date: "Feb 24, 2024" },
  { id: 2, name: "Product Front - White Shirt", size: "840 KB", dim: "1200x1200", collection: "Apparel", url: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1780&auto=format&fit=crop", date: "Feb 22, 2024" },
  { id: 3, name: "Banner - Bestsellers", size: "2.1 MB", dim: "2500x800", collection: "Marketing", url: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1770&auto=format&fit=crop", date: "Feb 20, 2024" },
  { id: 4, name: "Model Shoot 04", size: "3.4 MB", dim: "3000x4500", collection: "Summer 24", url: "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=1770&auto=format&fit=crop", date: "Feb 18, 2024" },
  { id: 5, name: "Logo Variations", size: "120 KB", dim: "512x512", collection: "Assets", url: "https://images.unsplash.com/photo-1624222247344-550fb60583dc?q=80&w=1770&auto=format&fit=crop", date: "Feb 15, 2024" },
  { id: 6, name: "Winter Jacket - Navy", size: "1.1 MB", dim: "1500x1500", collection: "Apparel", url: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=1936&auto=format&fit=crop", date: "Feb 10, 2024" },
];

const collections = ["All", "Summer 24", "Apparel", "Marketing", "Assets"];

export default function MediaLibraryPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCollection, setSelectedCollection] = useState("All");
  const [selectedImage, setSelectedImage] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [dragActive, setDragActive] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(t);
  }, []);

  const filteredMedia = mockMedia.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCollection = selectedCollection === "All" || item.collection === selectedCollection;
    return matchesSearch && matchesCollection;
  });

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    // Handle file upload logic here
  };

  if (loading) {
    return (
      <div className="flex-1">
        <div className="bg-white border-b border-black/5">
          <div className="container-ismart py-10">
            <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
              <div className="space-y-4">
                <Skeleton width={140} height={12} />
                <Skeleton width={380} height={48} />
                <Skeleton width={220} height={10} />
              </div>
              <div className="flex gap-4">
                <SkeletonCard className="w-48 !p-4" />
                <Skeleton width={160} height={48} borderRadius={16} />
              </div>
            </div>
          </div>
        </div>

        <div className="container-ismart py-10">
          <div className="flex flex-col lg:flex-row gap-10">
            <div className="flex-1">
              <Skeleton width="100%" height={240} borderRadius={48} className="mb-10" />
              <div className="flex gap-4 mb-8">
                <Skeleton className="flex-1" height={56} borderRadius={16} />
                <Skeleton width={300} height={56} borderRadius={16} />
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
                {[...Array(8)].map((_, i) => (
                  <Skeleton key={i} width="100%" height="auto" className="aspect-square" borderRadius={32} />
                ))}
              </div>
            </div>
            <div className="hidden lg:block w-96">
              <Skeleton width="100%" height="100%" borderRadius={40} />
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
                <HardDrive className="h-4 w-4 text-primary" />
                <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Digital Assets</span>
              </div>
              <h1 className="font-heading text-4xl font-black text-foreground tracking-tight md:text-5xl">Media Bucket</h1>
              <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mt-2 flex items-center gap-2">
                Bazar Mela Analytics Engine <ArrowRight className="h-3 w-3" /> Storage
              </p>
            </div>

            <div className="flex items-center gap-4">
               <div className="px-6 py-3 rounded-2xl bg-secondary/50 border border-black/5">
                 <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-1 leading-none">Usage</p>
                 <p className="text-sm font-black text-foreground leading-none">4.2 GB / 10 GB</p>
               </div>
               <button className="flex h-12 items-center gap-3 px-6 rounded-2xl bg-primary text-white text-[10px] font-black uppercase tracking-widest shadow-xl shadow-primary/20 transition-all hover:scale-105 active:scale-95">
                 <Upload className="h-4 w-4" /> Upload Assets
               </button>
            </div>
          </div>
        </div>
      </div>

      <div className="container-ismart py-10">
        <div className="flex flex-col lg:flex-row gap-10">
          
          {/* Main Content Area */}
          <div className="flex-1">
            {/* Upload Zone */}
            <div 
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
              className={`mb-10 p-12 lg:p-16 rounded-[48px] border-2 border-dashed transition-all cursor-pointer relative group ${
                dragActive ? "border-primary bg-primary/5 scale-[0.99]" : "border-black/5 bg-white hover:border-primary/20 hover:bg-secondary/20"
              }`}
            >
              <div className="flex flex-col items-center gap-6 text-center">
                <div className="h-20 w-20 rounded-[32px] bg-secondary flex items-center justify-center group-hover:scale-110 group-hover:bg-primary/10 transition-all duration-500">
                  <Upload className={`h-8 w-8 transition-colors ${dragActive ? "text-primary" : "text-muted-foreground"}`} />
                </div>
                <div>
                  <h3 className="text-xl font-black text-foreground tracking-tight mb-2">Upload images for your products</h3>
                  <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Select files or drag and drop items here — PNG, JPG (Max 10MB)</p>
                </div>
                <button className="h-12 px-8 rounded-2xl bg-foreground text-background text-[10px] font-black uppercase tracking-widest transition-all hover:bg-primary">
                  Browse Files
                </button>
              </div>
            </div>

            {/* Filter Bar */}
            <div className="flex flex-col md:flex-row gap-4 mb-8">
              <div className="flex-1 relative">
                <Search className="absolute left-5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input 
                  type="text" 
                  placeholder="Search assets by filename..."
                  className="w-full h-14 pl-14 pr-6 rounded-2xl bg-white border border-black/5 focus:outline-none focus:ring-4 focus:ring-primary/5 transition-all font-medium text-sm"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <div className="flex items-center gap-2 p-1.5 bg-white rounded-2xl border border-black/5">
                {collections.map(c => (
                  <button 
                    key={c}
                    onClick={() => setSelectedCollection(c)}
                    className={`px-5 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                      selectedCollection === c ? "bg-primary text-white shadow-lg" : "text-muted-foreground hover:bg-secondary"
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            {/* Asset Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredMedia.map((item, i) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => setSelectedImage(item)}
                  className={`group relative aspect-square rounded-[32px] overflow-hidden cursor-pointer border-2 transition-all ${
                    selectedImage?.id === item.id ? "border-primary shadow-xl scale-[0.98]" : "border-black/5 hover:border-black/10"
                  }`}
                >
                  <img src={item.url} alt={item.name} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-6 flex flex-col justify-end">
                    <p className="text-white text-[11px] font-black uppercase tracking-wide truncate mb-1">{item.name}</p>
                    <p className="text-white/60 text-[9px] font-bold uppercase tracking-widest">{item.size} — {item.dim}</p>
                  </div>

                  <div className="absolute top-4 right-4 flex flex-col gap-2">
                    <button className="h-9 w-9 flex items-center justify-center rounded-xl bg-white/90 backdrop-blur-md opacity-0 group-hover:opacity-100 transition-all hover:bg-white text-muted-foreground hover:text-primary active:scale-95 shadow-lg">
                      <Copy className="h-4 w-4" />
                    </button>
                  </div>

                  {selectedImage?.id === item.id && (
                    <div className="absolute inset-0 bg-primary/10 flex items-center justify-center">
                      <div className="h-8 w-8 rounded-full bg-primary text-white flex items-center justify-center shadow-lg">
                        <CheckCircle2 className="h-5 w-5" />
                      </div>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>

          {/* Details Side Panel */}
          <AnimatePresence>
            {selectedImage && (
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 50 }}
                className="w-full lg:w-96"
              >
                <div className="bg-white rounded-[40px] border border-black/5 shadow-xl p-8 sticky top-24">
                  <div className="flex items-center justify-between mb-8">
                    <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">Asset Details</h3>
                    <button onClick={() => setSelectedImage(null)} className="h-9 w-9 flex items-center justify-center rounded-xl bg-secondary text-muted-foreground hover:text-rose-500 transition-colors">
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="aspect-[4/3] rounded-3xl overflow-hidden bg-secondary mb-8 border border-black/5">
                    <img src={selectedImage.url} alt={selectedImage.name} className="h-full w-full object-contain" />
                  </div>

                  <div className="space-y-6">
                    <div>
                      <label className="text-[9px] font-black uppercase tracking-widest text-muted-foreground block mb-2">Filename</label>
                      <input 
                        type="text" 
                        value={selectedImage.name} 
                        className="w-full h-12 px-4 rounded-xl bg-secondary/50 border border-black/5 font-bold text-xs focus:outline-none focus:ring-2 focus:ring-primary/20"
                        readOnly
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-[9px] font-black uppercase tracking-widest text-muted-foreground block mb-2">Size</label>
                        <p className="text-xs font-black text-foreground">{selectedImage.size}</p>
                      </div>
                      <div>
                        <label className="text-[9px] font-black uppercase tracking-widest text-muted-foreground block mb-2">Dimensions</label>
                        <p className="text-xs font-black text-foreground">{selectedImage.dim}</p>
                      </div>
                    </div>

                    <div>
                      <label className="text-[9px] font-black uppercase tracking-widest text-muted-foreground block mb-2">Collection</label>
                      <div className="flex items-center gap-2">
                        <span className="flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-xl text-[10px] font-black uppercase tracking-widest border border-primary/20">
                          <Tag className="h-3 w-3" /> {selectedImage.collection}
                        </span>
                        <button className="h-9 px-4 rounded-xl bg-secondary hover:bg-secondary/80 text-[10px] font-black uppercase tracking-widest text-muted-foreground transition-all">
                          Edit
                        </button>
                      </div>
                    </div>

                    <div className="pt-6 border-t border-black/5 flex flex-col gap-3">
                      <button className="w-full h-14 flex items-center justify-center gap-3 rounded-2xl bg-foreground text-background text-[10px] font-black uppercase tracking-widest hover:bg-primary transition-all shadow-xl shadow-foreground/10">
                        <Copy className="h-4 w-4" /> Copy Direct URL
                      </button>
                      <button className="w-full h-14 flex items-center justify-center gap-3 rounded-2xl bg-rose-50 text-rose-500 text-[10px] font-black uppercase tracking-widest hover:bg-rose-100 transition-all">
                        <Trash2 className="h-4 w-4" /> Delete Asset
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {!selectedImage && (
            <div className="hidden lg:flex w-96 flex-col items-center justify-center p-12 bg-secondary/10 rounded-[48px] border border-dashed border-black/5 text-center">
              <div className="h-20 w-20 rounded-[32px] bg-white flex items-center justify-center shadow-sm mb-6">
                <Info className="h-8 w-8 text-muted-foreground/30" />
              </div>
              <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Select an image to view details and manage collections</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
