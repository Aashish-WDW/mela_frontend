"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Search, ShoppingCart, User, MapPin, Menu, X, ChevronDown, LogOut, Bell, Building2, Waves, Landmark } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "@/contexts/AuthContext";
import { useCart } from "@/contexts/CartContext";

import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger 
} from "@/components/ui/dialog";

const navLinks = [
  { label: "Categories", href: "/browse" },
];

const cities = [
  { name: "Bangalore", status: "active", icon: <Building2 className="h-6 w-6" /> },
  { name: "Chennai", status: "soon", icon: <Waves className="h-6 w-6" /> },
  { name: "Hyderabad", status: "soon", icon: <Landmark className="h-6 w-6" /> },
];

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [selectedCity, setSelectedCity] = useState("Bangalore");
  const [locationOpen, setLocationOpen] = useState(false);
  
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuth();
  const { totalItems } = useCart();

  function handleLogout() {
    logout();
    router.push("/");
  }


  return (
    <header className="sticky top-0 z-50 bg-primary transition-all duration-300">
      <div className="container-ismart flex h-20 items-center justify-between gap-4 lg:gap-12">
        {/* Left Side: Logo & Location */}
        <div className="flex items-center gap-4 lg:gap-8 shrink-0">
          <Link href="/" className="flex items-center gap-2 shrink-0 group transition-transform hover:scale-[1.02] active:scale-[0.98]">
            <img src="/logo.png" alt="Bazar Mela" className="h-14 w-auto object-contain" />
          </Link>

          {/* Location Selector */}
          <Dialog open={locationOpen} onOpenChange={setLocationOpen}>
            <DialogTrigger asChild>
              <button className="hidden items-center gap-1.5 rounded-full bg-white/10 px-4 py-2 text-[10px] font-bold text-white transition-all hover:bg-white/20 md:flex border border-white/5 shadow-inner">
                <MapPin className="h-3 w-3 text-white/80" />
                <span>{selectedCity}</span>
                <ChevronDown className={`h-3 w-3 transition-transform duration-300 ${locationOpen ? 'rotate-180' : ''}`} />
              </button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[420px] bg-white/95 backdrop-blur-2xl border-white/20 rounded-[32px] overflow-hidden p-0 shadow-2xl">
              <div className="bg-primary/5 p-8 border-b border-black/5">
                <DialogHeader>
                  <DialogTitle className="font-heading text-2xl font-black text-foreground">Select Your City</DialogTitle>
                  <p className="text-xs font-semibold text-muted-foreground mt-1">We are currently expanding across India.</p>
                </DialogHeader>
              </div>
              <div className="p-6 space-y-3">
                {cities.map((city) => {
                  const cityButtonClass = `w-full group relative flex items-center justify-between p-4 rounded-2xl transition-all duration-300 border ${
                    city.status === 'active' 
                      ? selectedCity === city.name 
                        ? 'bg-primary border-primary text-white shadow-xl shadow-primary/20 transform scale-[1.02]' 
                        : 'bg-white border-black/5 text-foreground hover:border-primary/30 hover:bg-primary/5 hover:translate-x-1'
                      : 'bg-secondary/30 border-transparent text-muted-foreground/60 cursor-not-allowed grayscale'
                  }`;

                  return (
                    <button
                      key={city.name}
                      disabled={city.status === 'soon'}
                      onClick={() => {
                        if (city.status === 'active') {
                          setSelectedCity(city.name);
                          setLocationOpen(false);
                        }
                      }}
                      className={cityButtonClass}
                    >
                    <div className="flex items-center gap-4">
                      <span className="text-2xl">{city.icon}</span>
                      <div className="text-left">
                        <span className="block font-black uppercase tracking-widest text-xs">{city.name}</span>
                        {city.status === 'soon' && (
                          <span className="text-[10px] font-bold text-primary/60">Launching Soon</span>
                        )}
                      </div>
                    </div>
                    {city.status === 'active' && selectedCity === city.name && (
                      <div className="h-2 w-2 rounded-full bg-white ring-4 ring-white/20 animate-pulse" />
                    )}
                  </button>
                );
              })}
              </div>
              <div className="p-6 bg-secondary/20 text-center">
                <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Don&apos;t see your city? We&apos;re coming soon!</p>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Center: Categories & Search */}
        <div className="hidden lg:flex flex-1 items-center gap-8 px-4">
          <nav className="flex items-center">
            {navLinks.map((link) => {
              const linkClass = `group relative text-xs font-bold uppercase tracking-widest transition-all hover:text-white ${
                pathname === link.href ? "text-white" : "text-white/70"
              }`;
              
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={linkClass}
                >
                {link.label}
                <span className={`absolute -bottom-1.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-white transition-all duration-300 ${pathname === link.href ? "opacity-100 scale-100" : "opacity-0 scale-0 group-hover:opacity-40"}`} />
                </Link>
              );
            })}
          </nav>

          <div className="flex-1 max-w-md relative group">
            <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/50 group-focus-within:text-white transition-colors" />
            <input
              type="text"
              placeholder="Search products, brands..."
              className="h-10 w-full rounded-full border border-white/20 bg-white/10 pl-10 pr-4 text-xs font-medium outline-none placeholder:text-white/40 text-white focus:bg-white/20 focus:border-white/40 focus:shadow-inner transition-all"
            />
          </div>
        </div>

        {/* Right Side: Actions */}
        <div className="flex items-center gap-2 lg:gap-4">
          <div className="hidden lg:block h-8 w-px bg-white/20 mx-2" />
          
          <Link
            href="/cart"
            className="relative flex h-10 w-10 items-center justify-center rounded-full text-white transition-all hover:bg-white/10"
          >
            <ShoppingCart className="h-4.5 w-4.5" />
            {totalItems > 0 && (
              <span className="absolute right-0.5 top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-white text-[9px] font-black text-primary shadow-lg ring-2 ring-primary/20">
                {totalItems > 99 ? "99+" : totalItems}
              </span>
            )}
          </Link>

          <Link
            href="/notifications"
            className="relative flex h-10 w-10 items-center justify-center rounded-full text-white transition-all hover:bg-white/10"
          >
            <Bell className="h-4.5 w-4.5" />
            <span className="absolute right-2 top-2 flex h-2 w-2 rounded-full bg-amber-400 ring-2 ring-primary" />
          </Link>


          {user ? (
            <Link
              href="/profile"
              className="relative hidden sm:flex h-10 w-10 items-center justify-center rounded-full bg-white text-primary shadow-lg shadow-black/10 transition-all hover:scale-[1.05] active:scale-[0.95]"
            >
              <User className="h-4.5 w-4.5" />
            </Link>
          ) : (
            <Link href="/login" className="hidden sm:block">
              <button className="h-10 rounded-full bg-white px-6 text-xs font-black uppercase tracking-wider text-primary shadow-lg shadow-black/5 transition-all hover:scale-[1.05] active:scale-[0.95]">
                Login
              </button>
            </Link>
          )}

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="flex h-10 w-10 items-center justify-center rounded-full text-white md:hidden hover:bg-white/10"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Search Bar - Orange Glassmorphic */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="bg-primary/90 backdrop-blur-xl border-t border-white/10"
          >
            <div className="container-ismart py-6">
              <div className="relative group max-w-2xl mx-auto">
                <Search className="absolute left-6 top-1/2 h-5 w-5 -translate-y-1/2 text-white/50 group-focus-within:text-white transition-colors" />
                <input
                  type="text"
                  placeholder="Search products, brands, or categories..."
                  className="h-14 w-full rounded-2xl border-2 border-transparent bg-white/10 pl-16 pr-6 text-base font-medium outline-none placeholder:text-white/40 text-white focus:bg-white/20 focus:border-white/20 focus:shadow-xl transition-all"
                  autoFocus
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Nav - Orange Glassmorphic */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-primary shadow-2xl md:hidden overflow-hidden"
          >
            <nav className="container-ismart flex flex-col gap-1 py-6">
              {navLinks.map((link) => {
                const mobileLinkClass = `flex items-center justify-between rounded-xl px-4 py-4 text-xs font-black uppercase tracking-widest transition-all ${
                  pathname === link.href ? "text-white bg-white/10" : "text-white/70 hover:bg-white/5"
                }`;
                
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={mobileLinkClass}
                  >
                  {link.label}
                  {pathname === link.href && <div className="h-1.5 w-1.5 rounded-full bg-white" />}
                  </Link>
                );
              })}
              {user ? (
                <div className="mt-4 flex flex-col gap-2">
                  <Link
                    href="/profile"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white/10 hover:bg-white/20 transition-colors"
                  >
                    <User className="h-4 w-4 text-white/70 shrink-0" />
                    <div className="flex flex-col">
                      <span className="text-sm font-bold text-white">My Profile</span>
                      <span className="text-[10px] text-white/60">+91 {user.phone}</span>
                    </div>
                  </Link>
                  <button
                    onClick={() => { setMobileOpen(false); handleLogout(); }}
                    className="w-full flex items-center justify-center gap-2 rounded-xl bg-white/10 h-12 text-sm font-bold text-white hover:bg-white/20 transition-colors"
                  >
                    <LogOut className="h-4 w-4" /> Sign Out
                  </button>
                </div>
              ) : (
                <Link href="/login" onClick={() => setMobileOpen(false)} className="mt-4">
                  <button className="w-full rounded-xl bg-white h-14 text-sm font-black uppercase tracking-widest text-primary shadow-xl">
                    Login / Sign Up
                  </button>
                </Link>
              )}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};


export default Header;
