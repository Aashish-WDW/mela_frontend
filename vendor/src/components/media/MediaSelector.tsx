"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  X,
  CheckCircle2,
  FolderOpen,
  Image as ImageIcon,
  Tag,
  Upload,
  Plus,
  ArrowRight,
  Info
} from "lucide-react";

// --- Mock Media Data (Sync with media/page.tsx) ---
const mockMedia = [
  { id: 1, name: "Summer Collection Hero", size: "1.2 MB", dim: "1920x1080", collection: "Summer 24", url: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?q=80&w=1770&auto=format&fit=crop" },
  { id: 2, name: "Product Front - White Shirt", size: "840 KB", dim: "1200x1200", collection: "Apparel", url: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1780&auto=format&fit=crop" },
  { id: 3, name: "Banner - Bestsellers", size: "2.1 MB", dim: "2500x800", collection: "Marketing", url: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1770&auto=format&fit=crop" },
  { id: 4, name: "Model Shoot 04", size: "3.4 MB", dim: "3000x4500", collection: "Summer 24", url: "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=1770&auto=format&fit=crop" },
  { id: 5, name: "Logo Variations", size: "120 KB", dim: "512x512", collection: "Assets", url: "https://images.unsplash.com/photo-1624222247344-550fb60583dc?q=80&w=1770&auto=format&fit=crop" },
  { id: 6, name: "Winter Jacket - Navy", size: "1.1 MB", dim: "1500x1500", collection: "Apparel", url: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=1936&auto=format&fit=crop" },
];

const collections = ["All", "Summer 24", "Apparel", "Marketing", "Assets"];

interface MediaSelectorProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (urls: string[]) => void;
  multiSelect?: boolean;
}

export default function MediaSelector({ isOpen, onClose, onSelect, multiSelect = false }: MediaSelectorProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCollection, setSelectedCollection] = useState("All");
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isOpen) {
      const t = setTimeout(() => setLoading(false), 600);
      return () => clearTimeout(t);
    } else {
      setLoading(true);
      setSelectedIds([]);
    }
  }, [isOpen]);

  const filteredMedia = mockMedia.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCollection = selectedCollection === "All" || item.collection === selectedCollection;
    return matchesSearch && matchesCollection;
  });

  const toggleImage = (id: number) => {
    if (multiSelect) {
      setSelectedIds(prev => 
        prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
      );
    } else {
      setSelectedIds([id]);
    }
  };

  const handleConfirm = () => {
    const urls = mockMedia
      .filter(item => selectedIds.includes(item.id))
      .map(item => item.url);
    onSelect(urls);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 lg:p-10">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/60 backdrop-blur-md"
        />

        {/* Modal Content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 30 }}
          className="relative w-full max-w-6xl h-[85vh] bg-white rounded-[48px] shadow-2xl flex flex-col overflow-hidden"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-10 py-8 border-b border-black/5 shrink-0">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <FolderOpen className="h-4 w-4 text-primary" />
                <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Asset Selector</span>
              </div>
              <h2 className="text-2xl font-black text-foreground tracking-tight">Select Product Media</h2>
            </div>
            <button 
              onClick={onClose}
              className="h-12 w-12 rounded-2xl bg-secondary/50 flex items-center justify-center text-muted-foreground hover:bg-rose-50 hover:text-rose-500 transition-all"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="flex-1 flex flex-col min-h-0">
            {/* Filter Bar */}
            <div className="px-10 py-6 border-b border-black/5 bg-secondary/10 flex flex-col md:flex-row gap-4 shrink-0">
              <div className="flex-1 relative">
                <Search className="absolute left-5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input 
                  type="text" 
                  placeholder="Search your library..."
                  className="w-full h-14 pl-14 pr-6 rounded-2xl bg-white border border-black/5 focus:outline-none focus:ring-4 focus:ring-primary/5 transition-all text-sm font-medium"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <div className="flex items-center gap-2 p-1.5 bg-white rounded-2xl border border-black/5 overflow-x-auto no-scrollbar">
                {collections.map(c => (
                  <button 
                    key={c}
                    onClick={() => setSelectedCollection(c)}
                    className={`px-5 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${
                      selectedCollection === c ? "bg-primary text-white shadow-lg" : "text-muted-foreground hover:bg-secondary"
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            {/* Content Area */}
            <div className="flex-1 overflow-y-auto p-10 custom-scrollbar">
              {loading ? (
                <div className="h-full flex flex-col items-center justify-center gap-4 text-muted-foreground">
                  <div className="h-10 w-10 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
                  <p className="text-[10px] font-black uppercase tracking-widest">Opening Vault...</p>
                </div>
              ) : (
                <div className="grid grid-cols-2 md:grid-cols-4 xl:grid-cols-5 gap-6">
                  {/* Upload Card */}
                  <div className="aspect-square rounded-[32px] border-2 border-dashed border-black/5 bg-secondary/20 flex flex-col items-center justify-center text-center p-6 cursor-pointer hover:border-primary/20 hover:bg-primary/5 transition-all group">
                    <div className="h-12 w-12 rounded-2xl bg-white flex items-center justify-center shadow-sm mb-3 group-hover:scale-110 transition-transform">
                      <Upload className="h-5 w-5 text-muted-foreground" />
                    </div>
                    <p className="text-[10px] font-black uppercase tracking-widest text-foreground">Upload New</p>
                  </div>

                  {filteredMedia.map((item) => (
                    <div
                      key={item.id}
                      onClick={() => toggleImage(item.id)}
                      className={`group relative aspect-square rounded-[32px] overflow-hidden cursor-pointer border-2 transition-all ${
                        selectedIds.includes(item.id) 
                          ? "border-primary shadow-xl scale-[0.98]" 
                          : "border-black/5 hover:border-primary/30"
                      }`}
                    >
                      <img src={item.url} alt={item.name} className="h-full w-full object-cover" />
                      
                      {/* Selection Overlay */}
                      <div className={`absolute inset-0 transition-opacity flex items-center justify-center ${
                        selectedIds.includes(item.id) ? "bg-primary/20 opacity-100" : "bg-black/20 opacity-0 group-hover:opacity-100"
                      }`}>
                        <div className={`h-10 w-10 rounded-full flex items-center justify-center shadow-2xl transition-all ${
                          selectedIds.includes(item.id) ? "bg-primary text-white scale-110" : "bg-white text-primary"
                        }`}>
                          <CheckCircle2 className="h-6 w-6" />
                        </div>
                      </div>

                      {/* Info Overlay */}
                      <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/60 to-transparent translate-y-full group-hover:translate-y-0 transition-transform">
                        <p className="text-white text-[9px] font-black uppercase tracking-widest truncate">{item.name}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Footer */}
          <div className="px-10 py-8 border-t border-black/5 bg-white flex items-center justify-between shrink-0">
            <div className="flex items-center gap-4">
              <div className="flex -space-x-3">
                {selectedIds.slice(0, 5).map(id => (
                  <div key={id} className="h-10 w-10 rounded-full border-2 border-white bg-secondary overflow-hidden shadow-md">
                    <img src={mockMedia.find(m => m.id === id)?.url} className="h-full w-full object-cover" />
                  </div>
                ))}
                {selectedIds.length > 5 && (
                  <div className="h-10 w-10 rounded-full border-2 border-white bg-primary flex items-center justify-center text-[10px] font-black text-white shadow-md">
                    +{selectedIds.length - 5}
                  </div>
                )}
              </div>
              <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">
                {selectedIds.length} Assets Selected
              </p>
            </div>

            <div className="flex items-center gap-4">
              <button 
                onClick={onClose}
                className="px-8 h-12 rounded-2xl text-[10px] font-black uppercase tracking-widest text-muted-foreground hover:bg-secondary transition-all"
              >
                Cancel
              </button>
              <button 
                disabled={selectedIds.length === 0}
                onClick={handleConfirm}
                className="px-10 h-14 rounded-2xl bg-primary text-white text-[10px] font-black uppercase tracking-widest shadow-xl shadow-primary/20 transition-all hover:scale-105 active:scale-95 disabled:opacity-30 disabled:cursor-not-allowed"
              >
                Confirm Selection <ArrowRight className="ml-2 h-4 w-4" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
