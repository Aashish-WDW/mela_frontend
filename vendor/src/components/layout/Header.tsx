"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Bell,
  User,
  LogOut,
  ChevronDown,
  Menu,
  X,
  ArrowRight
} from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "Dashboard", href: "/vendor", icon: <LayoutDashboard className="h-4 w-4" /> },
];

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const pathname = usePathname();
  const { vendor, logout, loading } = useAuth();
  
  // Conditionally hide the center nav if a sidebar is present (handled by PageLayout)
  const isDashboardRoute = pathname.startsWith("/vendor") && !pathname.startsWith("/vendor-portal");

  return (
    <header className="sticky top-0 z-50 bg-primary shadow-lg shadow-primary/10">
      <div className="container-ismart flex h-20 items-center justify-between gap-8">
        {/* Left: Logo */}
        <div className="flex items-center gap-10">
          <Link 
            href={vendor ? "/vendor" : "/vendor-portal"} 
            className="shrink-0 transition-transform hover:scale-[1.02] active:scale-[0.98]"
          >
            <img src="/logo.png" alt="Bazar Mela" className="h-10 w-auto object-contain" />
          </Link>

          {/* Desktop Nav: Neatly Aligned Center-Left */}
          {!isDashboardRoute && (
            <nav className="hidden lg:flex items-center gap-2">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`flex items-center gap-2 rounded-2xl px-5 py-2 text-[10px] font-black uppercase tracking-widest transition-all ${
                      isActive
                        ? "bg-white/20 text-white shadow-sm"
                        : "text-white/70 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    {link.icon}
                    {link.label}
                  </Link>
                );
              })}
            </nav>
          )}
        </div>

        {/* Right Actions: Neatly Aligned */}
        <div className="flex items-center gap-4">
          {!loading && !vendor ? (
            <div className="flex items-center gap-6">
              <Link 
                href="/login" 
                className="hidden sm:block text-[10px] font-black uppercase tracking-widest text-white/70 hover:text-white transition-colors py-2"
              >
                Partner Login
              </Link>
              <Link href="/signup">
                <button className="hidden sm:flex h-12 items-center justify-center gap-2 rounded-2xl bg-white px-8 text-[10px] font-black uppercase tracking-widest text-primary shadow-xl transition-all hover:scale-[1.05] active:scale-[0.95]">
                  Get Started <ArrowRight className="h-4 w-4" />
                </button>
              </Link>
            </div>
          ) : !loading && vendor ? (
            <div className="flex items-center gap-3">
              <button className="relative flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-white hover:bg-white/20 transition-all group">
                <Bell className="h-5 w-5" />
                <span className="absolute right-3 top-3 flex h-2 w-2 rounded-full bg-amber-400 ring-2 ring-primary" />
              </button>
              
              <div className="relative">
                <button 
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="flex items-center gap-3 rounded-2xl bg-white/10 p-1.5 pr-4 transition-all hover:bg-white/20 group border border-transparent hover:border-white/10"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-primary font-black text-[11px] uppercase shadow-sm transition-transform group-hover:scale-105">
                    {vendor.name ? vendor.name[0] : "V"}
                  </div>
                  <div className="hidden md:flex flex-col items-start text-left ml-0.5">
                    <span className="text-[10px] font-black uppercase tracking-wider text-white truncate max-w-[120px]">
                      {vendor.name || "Vendor Partner"}
                    </span>
                    <span className="text-[9px] font-bold text-white/50 leading-none">
                      Active Account
                    </span>
                  </div>
                  <ChevronDown className={`h-3 w-3 text-white/50 transition-transform duration-300 ${userMenuOpen ? "rotate-180" : ""}`} />
                </button>

                <AnimatePresence>
                  {userMenuOpen && (
                    <>
                      <div className="fixed inset-0 z-0" onClick={() => setUserMenuOpen(false)} />
                      <motion.div
                        initial={{ opacity: 0, y: 15, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        className="absolute right-0 mt-4 w-64 overflow-hidden rounded-[32px] border border-black/5 bg-white p-2 shadow-2xl backdrop-blur-md"
                      >
                        <div className="px-5 py-4 border-b border-black/5 mb-2 bg-secondary/20 rounded-t-[24px]">
                          <p className="text-[9px] font-black uppercase tracking-widest text-muted-foreground mb-1">Authenticated via</p>
                          <p className="text-[11px] font-black text-foreground truncate">{vendor.phone}</p>
                        </div>
                        <div className="space-y-1">
                          <button className="flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left text-[10px] font-black uppercase tracking-widest text-muted-foreground transition-all hover:bg-secondary/50 hover:text-foreground group">
                            <User className="h-4 w-4 opacity-50 group-hover:opacity-100" /> Account Settings
                          </button>
                          <button 
                            onClick={() => {
                              logout();
                              setUserMenuOpen(false);
                            }}
                            className="flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left text-[10px] font-black uppercase tracking-widest text-rose-500 transition-all hover:bg-rose-50 group"
                          >
                            <LogOut className="h-4 w-4 opacity-70 group-hover:opacity-100" /> Sign Out
                          </button>
                        </div>
                      </motion.div>
                    </>
                  )}
                </AnimatePresence>
              </div>
            </div>
          ) : (
            <div className="h-12 w-48 animate-pulse rounded-2xl bg-secondary/50" />
          )}
          
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary/30 text-muted-foreground hover:bg-secondary/50 lg:hidden transition-all"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav: Premium Drawer Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="absolute top-full left-0 right-0 bg-primary border-t border-white/10 shadow-2xl lg:hidden overflow-hidden"
          >
            <nav className="container-ismart flex flex-col gap-2 py-6">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-4 rounded-[20px] px-6 py-4 text-[10px] font-black uppercase tracking-widest transition-all ${
                    pathname === link.href
                      ? "bg-white text-primary shadow-lg shadow-white/20"
                      : "text-white/70 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <div className={pathname === link.href ? "text-primary" : "text-white"}>
                    {link.icon}
                  </div>
                  {link.label}
                </Link>
              ))}
              {!vendor && (
                <div className="mt-4 pt-6 border-t border-white/10 flex flex-col gap-3">
                  <Link href="/login" className="flex h-14 items-center justify-center rounded-[20px] bg-white/10 text-[10px] font-black uppercase tracking-widest text-white">
                    Sign In
                  </Link>
                  <Link href="/signup">
                    <button className="w-full h-14 flex items-center justify-center gap-2 rounded-[20px] bg-white text-primary text-[10px] font-black uppercase tracking-widest shadow-xl">
                      Get Started <ArrowRight className="h-4 w-4" />
                    </button>
                  </Link>
                </div>
              )}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
