"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  User, Phone, Store, Mail, MapPin, Bell, Shield,
  LogOut, Edit3, Check, X, Package, Layers,
  ShoppingCart, Lock, Eye, EyeOff, Trash2,
  CreditCard, Building2, ChevronRight, Plus,
  FileText, RefreshCw, Star,
} from "lucide-react";
import PageLayout from "@/components/layout/PageLayout";
import { useAuth } from "@/contexts/AuthContext";
import { orders } from "@/data/dummy";

// ─── Static profile data ──────────────────────────────────────────────────────
const defaultProfile = {
  fullName: "Rajesh Kumar",
  businessName: "Kumar General Store",
  email: "rajesh@kumarstore.in",
  phone: "987654321",
  gstin: "36AABCK1234F1Z5",
  city: "Hyderabad",
  address: "Shop No. 12, Market Road, Ameerpet",
  pincode: "500016",
};

// ─── Dummy bank details ───────────────────────────────────────────────────────
const defaultBank = {
  accountHolder: "Rajesh Kumar",
  bankName: "HDFC Bank",
  accountNumber: "50100123456789",
  ifsc: "HDFC0001234",
  upiId: "rajesh@hdfcbank",
};

// ─── Order status helpers ─────────────────────────────────────────────────────
const statusColor: Record<string, string> = {
  pending:   "bg-amber-100 text-amber-800 border border-amber-200",
  confirmed: "bg-blue-100 text-blue-800 border border-blue-200",
  shipped:   "bg-purple-100 text-purple-800 border border-purple-200",
  delivered: "bg-emerald-100 text-emerald-800 border border-emerald-200",
  cancelled: "bg-red-100 text-red-800 border border-red-200",
};

type EditableProfileField = "fullName" | "businessName" | "email" | "address" | "city" | "pincode";
type EditableBankField    = "accountHolder" | "bankName" | "accountNumber" | "ifsc" | "upiId";

export default function ProfilePage() {
  const router = useRouter();
  const { user, logout } = useAuth();

  // Profile state
  const [profile, setProfile]     = useState(defaultProfile);
  const [editingProfile, setEditingProfile] = useState<EditableProfileField | null>(null);
  const [profileEditVal, setProfileEditVal] = useState("");

  // Bank state
  const [bank, setBank]           = useState(defaultBank);
  const [editingBank, setEditingBank] = useState<EditableBankField | null>(null);
  const [bankEditVal, setBankEditVal] = useState("");
  const [bankMasked, setBankMasked]   = useState(true);

  // Notification prefs
  const [notifPrefs, setNotifPrefs] = useState({
    priceAlerts:  true,
    orderUpdates: true,
    promotions:   false,
    newArrivals:  false,
  });

  // Security
  const [showSecurity, setShowSecurity]     = useState(false);
  const [showCurrentPwd, setShowCurrentPwd] = useState(false);
  const [showNewPwd, setShowNewPwd]         = useState(false);
  const [pwdSaved, setPwdSaved]             = useState(false);

  // Delete confirm
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  // ── Profile field helpers ─────────────────────────────────────────────────
  function startEditProfile(field: EditableProfileField) {
    setEditingProfile(field);
    setProfileEditVal(profile[field]);
  }
  function commitProfile() {
    if (!editingProfile || !profileEditVal.trim()) return;
    setProfile((p) => ({ ...p, [editingProfile]: profileEditVal.trim() }));
    setEditingProfile(null);
  }

  // ── Bank field helpers ────────────────────────────────────────────────────
  function startEditBank(field: EditableBankField) {
    setEditingBank(field);
    setBankEditVal(bank[field]);
  }
  function commitBank() {
    if (!editingBank || !bankEditVal.trim()) return;
    setBank((b) => ({ ...b, [editingBank]: bankEditVal.trim() }));
    setEditingBank(null);
  }

  function handleLogout() {
    logout();
    router.replace("/login");
  }

  const displayPhone = user?.phone ?? profile.phone;
  const initials = profile.fullName.split(" ").map((n) => n[0]).join("").slice(0, 2);

  // Recent orders — latest 3
  const recentOrders = orders.slice(0, 3);

  // ── Editable row component ────────────────────────────────────────────────
  function EditableRow<T extends string>({
    field, label, value, icon, editing, editVal,
    onEdit, onCommit, onCancel, onChange,
    mono = false,
  }: {
    field: T; label: string; value: string; icon: React.ReactNode;
    editing: T | null; editVal: string;
    onEdit: (f: T) => void; onCommit: () => void; onCancel: () => void;
    onChange: (v: string) => void; mono?: boolean;
  }) {
    const isEditing = editing === field;
    return (
      <div className="flex items-center gap-4 px-6 py-4">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-secondary text-muted-foreground">
          {icon}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">{label}</p>
          {isEditing ? (
            <div className="mt-1 flex items-center gap-2">
              <input
                type="text" value={editVal} autoFocus
                onChange={(e) => onChange(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter") onCommit(); if (e.key === "Escape") onCancel(); }}
                className="h-8 flex-1 min-w-0 rounded-lg border border-primary/40 bg-background px-3 text-sm font-medium outline-none focus:border-primary"
              />
              <button onClick={onCommit} className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary text-white hover:opacity-80">
                <Check className="h-3.5 w-3.5" />
              </button>
              <button onClick={onCancel} className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border text-muted-foreground hover:bg-secondary">
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          ) : (
            <p className={`text-sm font-semibold text-foreground mt-0.5 truncate ${mono ? "font-mono" : ""}`}>{value}</p>
          )}
        </div>
        {!isEditing && (
          <button onClick={() => onEdit(field)} className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border/60 text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors">
            <Edit3 className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
    );
  }

  return (
    <PageLayout>
      <div className="container-ismart py-8 max-w-3xl">

        {/* ── Hero ──────────────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 overflow-hidden rounded-[28px] bg-gradient-to-br from-primary to-orange-600 p-8 text-white shadow-2xl shadow-primary/20"
        >
          <div className="flex items-center gap-5">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white/20 border border-white/25 text-xl font-black text-white select-none">
              {initials}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-white/70 text-[10px] font-bold uppercase tracking-widest mb-0.5">My Account</p>
              <h1 className="font-heading text-2xl font-black text-white truncate">{profile.fullName}</h1>
              <p className="text-white/75 text-sm mt-0.5">{profile.businessName}</p>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 rounded-xl bg-white/10 border border-white/20 px-4 py-2.5 text-sm font-bold text-white hover:bg-white/20 transition-colors shrink-0"
            >
              <LogOut className="h-4 w-4" /> Sign Out
            </button>
          </div>

          {/* Quick stats */}
          <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { label: "Orders", value: String(orders.length), href: "/orders" },
              { label: "Cart Items", value: "3", href: "/cart" },
              { label: "Bundles", value: "2", href: "/customer/bundles" },
              { label: "Alerts", value: "3", href: "/customer/app" },
            ].map((s) => (
              <Link key={s.label} href={s.href}
                className="flex flex-col items-center gap-0.5 rounded-2xl bg-white/10 border border-white/15 py-3 hover:bg-white/20 transition-colors"
              >
                <span className="text-xl font-black text-white">{s.value}</span>
                <span className="text-[10px] font-bold text-white/70 uppercase tracking-wider">{s.label}</span>
              </Link>
            ))}
          </div>
        </motion.div>

        {/* ── Recent Orders ─────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 }}
          className="rounded-[24px] border border-border/60 bg-background shadow-sm overflow-hidden mb-6"
        >
          <div className="flex items-center justify-between px-6 py-4 border-b border-border/40 bg-secondary/20">
            <h2 className="font-heading text-base font-black text-foreground flex items-center gap-2">
              <Package className="h-4 w-4 text-primary" /> Recent Orders
            </h2>
            <Link href="/orders" className="flex items-center gap-1 text-xs font-bold text-primary hover:underline">
              View all <ChevronRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="divide-y divide-border/30">
            {recentOrders.map((order, i) => (
              <motion.div
                key={order.id}
                initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 + i * 0.05 }}
                className="flex items-center gap-4 px-6 py-4 hover:bg-secondary/20 transition-colors"
              >
                {/* Product thumbs */}
                <div className="flex -space-x-2 shrink-0">
                  {order.items.slice(0, 2).map((item) => (
                    <div key={item.product.id} className="h-10 w-10 rounded-xl border-2 border-background bg-card overflow-hidden">
                      <img src={item.product.image} alt={item.product.title} className="h-full w-full object-contain p-1" />
                    </div>
                  ))}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-sm font-black text-foreground">{order.orderNumber}</span>
                    <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold capitalize ${statusColor[order.status]}`}>
                      {order.status}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {order.items.length} item{order.items.length !== 1 ? "s" : ""} · {order.date}
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-sm font-black text-foreground">₹{order.total.toLocaleString()}</p>
                  <div className="flex items-center justify-end gap-1.5 mt-1">
                    <button className="flex items-center gap-1 rounded-lg border border-border/60 px-2 py-1 text-[10px] font-bold text-foreground hover:bg-secondary transition-colors">
                      <FileText className="h-3 w-3" /> Invoice
                    </button>
                    <button className="flex items-center gap-1 rounded-lg bg-primary/10 text-primary px-2 py-1 text-[10px] font-bold hover:bg-primary/20 transition-colors">
                      <RefreshCw className="h-3 w-3" /> Reorder
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* ── Account Information ──────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.13 }}
          className="rounded-[24px] border border-border/60 bg-background shadow-sm overflow-hidden mb-6"
        >
          <div className="px-6 py-4 border-b border-border/40 bg-secondary/20">
            <h2 className="font-heading text-base font-black text-foreground flex items-center gap-2">
              <User className="h-4 w-4 text-primary" /> Account Information
            </h2>
          </div>

          {/* Phone — non-editable */}
          <div className="flex items-center gap-4 px-6 py-4 border-b border-border/30">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-secondary">
              <Phone className="h-4 w-4 text-muted-foreground" />
            </div>
            <div className="flex-1">
              <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Phone Number</p>
              <p className="text-sm font-bold text-foreground mt-0.5">+91 {displayPhone}</p>
            </div>
            <span className="text-[10px] font-bold text-primary uppercase tracking-wider bg-primary/10 rounded-lg px-2 py-1 border border-primary/15">
              Verified
            </span>
          </div>

          {/* GSTIN — non-editable */}
          <div className="flex items-center gap-4 px-6 py-4 border-b border-border/30">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-secondary">
              <Shield className="h-4 w-4 text-muted-foreground" />
            </div>
            <div className="flex-1">
              <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">GSTIN</p>
              <p className="text-sm font-bold text-foreground mt-0.5 font-mono">{profile.gstin}</p>
            </div>
            <span className="text-[10px] font-bold text-emerald-700 uppercase tracking-wider bg-emerald-50 rounded-lg px-2 py-1 border border-emerald-100">
              Active
            </span>
          </div>

          {/* Editable fields */}
          {(
            [
              { key: "fullName",      label: "Full Name",      icon: <User className="h-4 w-4" /> },
              { key: "businessName",  label: "Business Name",  icon: <Store className="h-4 w-4" /> },
              { key: "email",         label: "Email Address",  icon: <Mail className="h-4 w-4" /> },
              { key: "address",       label: "Store Address",  icon: <MapPin className="h-4 w-4" /> },
              { key: "city",          label: "City",           icon: <MapPin className="h-4 w-4" /> },
              { key: "pincode",       label: "PIN Code",       icon: <MapPin className="h-4 w-4" /> },
            ] as { key: EditableProfileField; label: string; icon: React.ReactNode }[]
          ).map((f, i, arr) => (
            <div key={f.key} className={i < arr.length - 1 ? "border-b border-border/30" : ""}>
              <EditableRow
                field={f.key} label={f.label} value={profile[f.key]} icon={f.icon}
                editing={editingProfile} editVal={profileEditVal}
                onEdit={startEditProfile} onCommit={commitProfile}
                onCancel={() => setEditingProfile(null)} onChange={setProfileEditVal}
              />
            </div>
          ))}
        </motion.div>

        {/* ── Bank Details ──────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.18 }}
          className="rounded-[24px] border border-border/60 bg-background shadow-sm overflow-hidden mb-6"
        >
          <div className="flex items-center justify-between px-6 py-4 border-b border-border/40 bg-secondary/20">
            <h2 className="font-heading text-base font-black text-foreground flex items-center gap-2">
              <Building2 className="h-4 w-4 text-primary" /> Bank Details
            </h2>
            <button
              onClick={() => setBankMasked((v) => !v)}
              className="flex items-center gap-1.5 text-xs font-bold text-muted-foreground hover:text-foreground transition-colors"
            >
              {bankMasked ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
              {bankMasked ? "Show" : "Hide"}
            </button>
          </div>

          {(
            [
              { key: "accountHolder", label: "Account Holder",  icon: <User className="h-4 w-4" />,         mono: false },
              { key: "bankName",      label: "Bank Name",        icon: <Building2 className="h-4 w-4" />,    mono: false },
              { key: "accountNumber", label: "Account Number",   icon: <CreditCard className="h-4 w-4" />,   mono: true  },
              { key: "ifsc",          label: "IFSC Code",        icon: <Shield className="h-4 w-4" />,       mono: true  },
              { key: "upiId",         label: "UPI ID",           icon: <Star className="h-4 w-4" />,         mono: true  },
            ] as { key: EditableBankField; label: string; icon: React.ReactNode; mono: boolean }[]
          ).map((f, i, arr) => {
            const displayVal =
              bankMasked && (f.key === "accountNumber")
                ? "•••• •••• " + bank.accountNumber.slice(-4)
                : bankMasked && f.key === "ifsc"
                ? bank.ifsc.slice(0, 4) + "••••••"
                : bank[f.key];

            return (
              <div key={f.key} className={i < arr.length - 1 ? "border-b border-border/30" : ""}>
                <EditableRow
                  field={f.key} label={f.label} value={displayVal} icon={f.icon}
                  editing={editingBank} editVal={bankEditVal} mono={f.mono}
                  onEdit={(field) => { setBankMasked(false); startEditBank(field); }}
                  onCommit={commitBank} onCancel={() => setEditingBank(null)}
                  onChange={setBankEditVal}
                />
              </div>
            );
          })}

          <div className="px-6 py-4 border-t border-border/30 bg-secondary/10">
            <p className="text-xs text-muted-foreground flex items-center gap-1.5">
              <Shield className="h-3.5 w-3.5 text-success shrink-0" />
              Bank details are used only for refunds and verified payouts. Secured with 256-bit encryption.
            </p>
          </div>
        </motion.div>

        {/* ── Notification Preferences ─────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.22 }}
          className="rounded-[24px] border border-border/60 bg-background shadow-sm overflow-hidden mb-6"
        >
          <div className="px-6 py-4 border-b border-border/40 bg-secondary/20">
            <h2 className="font-heading text-base font-black text-foreground flex items-center gap-2">
              <Bell className="h-4 w-4 text-primary" /> Notification Preferences
            </h2>
          </div>
          <div className="divide-y divide-border/30">
            {(
              [
                { key: "priceAlerts",  label: "Price Alerts",       desc: "Notify when a product hits your target price" },
                { key: "orderUpdates", label: "Order Updates",       desc: "Shipping, delivery, and status changes" },
                { key: "promotions",   label: "Promotions & Offers", desc: "Flash sales, discount codes, and campaigns" },
                { key: "newArrivals",  label: "New Arrivals",        desc: "New products added to your favourite categories" },
              ] as { key: keyof typeof notifPrefs; label: string; desc: string }[]
            ).map((pref) => (
              <div key={pref.key} className="flex items-center justify-between gap-4 px-6 py-4">
                <div>
                  <p className="text-sm font-bold text-foreground">{pref.label}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{pref.desc}</p>
                </div>
                <button
                  onClick={() => setNotifPrefs((p) => ({ ...p, [pref.key]: !p[pref.key] }))}
                  role="switch" aria-checked={notifPrefs[pref.key]}
                  className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ${
                    notifPrefs[pref.key] ? "bg-primary" : "bg-border"
                  }`}
                >
                  <span className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ${
                    notifPrefs[pref.key] ? "translate-x-5" : "translate-x-0"
                  }`} />
                </button>
              </div>
            ))}
          </div>
        </motion.div>

        {/* ── Security ─────────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.26 }}
          className="rounded-[24px] border border-border/60 bg-background shadow-sm overflow-hidden mb-6"
        >
          <button
            onClick={() => setShowSecurity((v) => !v)}
            className="flex w-full items-center justify-between px-6 py-4 hover:bg-secondary/30 transition-colors"
          >
            <h2 className="font-heading text-base font-black text-foreground flex items-center gap-2">
              <Lock className="h-4 w-4 text-primary" /> Security
            </h2>
            <ChevronRight className={`h-4 w-4 text-muted-foreground transition-transform ${showSecurity ? "rotate-90" : ""}`} />
          </button>

          <AnimatePresence>
            {showSecurity && (
              <motion.div
                initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden border-t border-border/40"
              >
                <div className="px-6 py-5 space-y-4">
                  {[
                    { label: "Current Password", show: showCurrentPwd, toggle: () => setShowCurrentPwd((v) => !v) },
                    { label: "New Password",     show: showNewPwd,     toggle: () => setShowNewPwd((v) => !v) },
                  ].map((field) => (
                    <div key={field.label}>
                      <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-1.5 block">
                        {field.label}
                      </label>
                      <div className="relative">
                        <input
                          type={field.show ? "text" : "password"}
                          placeholder="••••••••"
                          className="h-10 w-full rounded-xl border border-border/60 bg-background px-4 pr-10 text-sm outline-none focus:border-primary/50 transition-all"
                        />
                        <button type="button" onClick={field.toggle}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                        >
                          {field.show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                      </div>
                    </div>
                  ))}
                  <button
                    onClick={() => { setPwdSaved(true); setTimeout(() => setPwdSaved(false), 3000); }}
                    className="flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground shadow-md shadow-primary/20 hover:scale-[1.02] transition-transform"
                  >
                    {pwdSaved ? <><Check className="h-4 w-4" /> Saved!</> : "Update Password"}
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* ── Danger Zone ──────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="rounded-[24px] border border-destructive/20 bg-background shadow-sm overflow-hidden"
        >
          <div className="px-6 py-4 border-b border-destructive/15 bg-destructive/5">
            <h2 className="font-heading text-base font-black text-destructive flex items-center gap-2">
              <Trash2 className="h-4 w-4" /> Danger Zone
            </h2>
          </div>
          <div className="px-6 py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <p className="text-sm font-bold text-foreground">Delete Account</p>
              <p className="text-xs text-muted-foreground mt-0.5">
                Permanently remove your account and all associated data. This cannot be undone.
              </p>
            </div>
            {showDeleteConfirm ? (
              <div className="flex items-center gap-2 shrink-0">
                <span className="text-xs font-semibold text-muted-foreground">Are you sure?</span>
                <button className="rounded-xl bg-destructive px-4 py-2 text-xs font-bold text-white hover:opacity-80 transition-opacity">
                  Yes, Delete
                </button>
                <button onClick={() => setShowDeleteConfirm(false)}
                  className="rounded-xl border border-border/60 px-4 py-2 text-xs font-bold hover:bg-secondary transition-colors"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <button onClick={() => setShowDeleteConfirm(true)}
                className="shrink-0 rounded-xl border border-destructive/40 bg-destructive/5 px-4 py-2.5 text-sm font-bold text-destructive hover:bg-destructive hover:text-white transition-colors"
              >
                Delete Account
              </button>
            )}
          </div>
        </motion.div>

      </div>
    </PageLayout>
  );
}
