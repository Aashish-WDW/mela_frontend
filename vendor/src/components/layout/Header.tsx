"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  TrendingUp,
  Settings,
  Menu,
  X,
  Bell,
  User,
} from "lucide-react";

const navLinks = [
  { label: "Dashboard", href: "/vendor", icon: <LayoutDashboard className="h-4 w-4" /> },
  { label: "Products", href: "/products", icon: <Package className="h-4 w-4" /> },
  { label: "Orders", href: "/orders", icon: <ShoppingBag className="h-4 w-4" /> },
  { label: "Analytics", href: "/analytics", icon: <TrendingUp className="h-4 w-4" /> },
  { label: "Settings", href: "/settings", icon: <Settings className="h-4 w-4" /> },
];

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 bg-primary">
      <div className="container-ismart flex h-20 items-center justify-between gap-4">
        {/* Logo */}
        <Link href="/vendor" className="shrink-0 transition-transform hover:scale-[1.02] active:scale-[0.98]">
          <img src="/logo.png" alt="Bazar Mela Vendor" className="h-14 w-auto object-contain" />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-widest transition-all ${
                pathname === link.href
                  ? "bg-white/20 text-white"
                  : "text-white/70 hover:bg-white/10 hover:text-white"
              }`}
            >
              {link.icon}
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-2">
          <button className="relative flex h-10 w-10 items-center justify-center rounded-full text-white hover:bg-white/10 transition-all">
            <Bell className="h-4 w-4" />
            <span className="absolute right-2 top-2 flex h-2 w-2 rounded-full bg-amber-400 ring-2 ring-primary" />
          </button>
          <button className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-primary shadow-lg transition-all hover:scale-[1.05]">
            <User className="h-4 w-4" />
          </button>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="flex h-10 w-10 items-center justify-center rounded-full text-white md:hidden hover:bg-white/10"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <div className="absolute top-full left-0 right-0 bg-primary shadow-2xl md:hidden">
          <nav className="container-ismart flex flex-col gap-1 py-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-3 rounded-xl px-4 py-3 text-xs font-black uppercase tracking-widest transition-all ${
                  pathname === link.href
                    ? "bg-white/10 text-white"
                    : "text-white/70 hover:bg-white/5"
                }`}
              >
                {link.icon}
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
