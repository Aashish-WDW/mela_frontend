"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Shield, Bell, User, Menu, X } from "lucide-react";

const navLinks = [
  { label: "Admin Portal", href: "/admin-portal" },
];

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 bg-foreground">
      <div className="container-ismart flex h-20 items-center justify-between gap-4">
        {/* Logo */}
        <Link href="/admin" className="flex items-center gap-3 shrink-0 transition-transform hover:scale-[1.02]">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary">
            <Shield className="h-5 w-5 text-white" />
          </div>
          <span className="font-heading text-base font-bold text-white">Bazar Mela Admin</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`rounded-full px-4 py-2 text-xs font-bold uppercase tracking-widest transition-all ${
                pathname === link.href
                  ? "bg-white/20 text-white"
                  : "text-white/60 hover:bg-white/10 hover:text-white"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right */}
        <div className="flex items-center gap-2">
          <button className="relative flex h-10 w-10 items-center justify-center rounded-full text-white hover:bg-white/10 transition-all">
            <Bell className="h-4 w-4" />
            <span className="absolute right-2 top-2 flex h-2 w-2 rounded-full bg-primary ring-2 ring-foreground" />
          </button>
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/20 font-heading text-xs font-bold text-primary cursor-pointer hover:bg-primary/30 transition-all">
            SA
          </div>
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
        <div className="absolute top-full left-0 right-0 bg-foreground shadow-2xl md:hidden">
          <nav className="container-ismart flex flex-col gap-1 py-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-4 py-3 text-xs font-black uppercase tracking-widest text-white/70 hover:bg-white/5 transition-all"
              >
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
