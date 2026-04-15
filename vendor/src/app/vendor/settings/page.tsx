"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  User,
  Building,
  Phone,
  Mail,
  MapPin,
  CreditCard,
  Shield,
  Bell,
  Edit2,
  CheckCircle2,
  AlertCircle,
  ChevronRight,
  Lock,
  Trash2,
  Download,
  Store,
  Star,
  TrendingUp,
  Package,
  ShoppingBag,
  FileText,
  BadgeCheck,
  Hash,
  Calendar,
  Clock,
  IndianRupee,
  Banknote,
  ArrowRight,
  Camera,
  ToggleLeft,
  ToggleRight,
  Pencil,
  Eye,
  EyeOff,
  LogOut,
  AlertTriangle,
} from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";

const vendorProfile = {
  businessName: "Ramesh Trading Co.",
  ownerName: "Ramesh Gupta",
  category: "Men's Apparel & Accessories",
  subCategory: "Branded Clothing",
  experience: "8 Years",
  gstIn: "27AABCU9603R1ZM",
  panNumber: "AABCU9603R",
  memberSince: "March 2021",
  rating: 4.8,
  totalReviews: 312,
  phone: "+91 98765 43210",
  email: "ramesh@rameshtrading.in",
  city: "Mumbai",
  state: "Maharashtra",
  pincode: "400 001",
  address: "Shop No. 14, Laxmi Building, Nariman Point",
  totalRevenue: "₹48.6L",
  totalOrders: 2841,
  activeListings: 1102,
  totalProducts: 1248,
  bank: "HDFC Bank",
  accountNumber: "••••••••4321",
  ifsc: "HDFC0001234",
  upi: "ramesh.trading@hdfcbank",
  businessHours: "Mon–Sat, 10:00 AM – 7:00 PM",
  deliveryRadius: "All India",
  minOrderValue: "₹500",
  kycStatus: "verified",
  bankStatus: "verified",
  gstStatus: "verified",
};

type ActiveSection =
  | "business"
  | "contact"
  | "bank"
  | "security"
  | "notifications"
  | "danger";

const sectionNav: { id: ActiveSection; label: string; icon: React.ReactNode }[] = [
  { id: "business", label: "Business Info", icon: <Building className="h-4 w-4" /> },
  { id: "contact", label: "Contact & Location", icon: <MapPin className="h-4 w-4" /> },
  { id: "bank", label: "Bank & Payments", icon: <Banknote className="h-4 w-4" /> },
  { id: "security", label: "Account Security", icon: <Shield className="h-4 w-4" /> },
  { id: "notifications", label: "Notifications", icon: <Bell className="h-4 w-4" /> },
  { id: "danger", label: "Danger Zone", icon: <AlertTriangle className="h-4 w-4" /> },
];

function VerificationBadge({ status }: { status: string }) {
  if (status === "verified") {
    return (
      <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-[10px] font-black uppercase tracking-widest text-emerald-600 border border-emerald-100">
        <CheckCircle2 className="h-3 w-3" /> Verified
      </span>
    );
  }
  return (
    <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 text-[10px] font-black uppercase tracking-widest text-amber-600 border border-amber-100">
      <AlertCircle className="h-3 w-3" /> Pending
    </span>
  );
}

function SectionCard({
  title,
  subtitle,
  icon,
  children,
}: {
  title: string;
  subtitle?: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-[48px] border border-black/5 bg-white p-10 shadow-sm">
      <div className="flex items-start justify-between mb-8">
        <div className="flex items-center gap-4">
          {icon && (
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary/50 text-primary">
              {icon}
            </div>
          )}
          <div>
            <h2 className="font-heading text-xl font-black text-foreground tracking-tight">{title}</h2>
            {subtitle && (
              <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mt-0.5">
                {subtitle}
              </p>
            )}
          </div>
        </div>
        <button className="flex h-11 items-center gap-2 px-4 rounded-2xl border border-black/5 text-[10px] font-black uppercase tracking-widest text-muted-foreground hover:bg-secondary/50 hover:text-primary transition-all">
          <Pencil className="h-3.5 w-3.5" /> Edit
        </button>
      </div>
      {children}
    </div>
  );
}

function InfoRow({
  label,
  value,
  icon,
  masked,
}: {
  label: string;
  value: string;
  icon?: React.ReactNode;
  masked?: boolean;
}) {
  const [show, setShow] = useState(false);
  return (
    <div className="flex items-center justify-between py-4 border-b border-black/5 last:border-0">
      <div className="flex items-center gap-3">
        {icon && <span className="text-muted-foreground">{icon}</span>}
        <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">
          {label}
        </span>
      </div>
      <div className="flex items-center gap-3">
        <span className="text-sm font-black text-foreground">
          {masked && !show ? value : value}
        </span>
        {masked && (
          <button
            onClick={() => setShow((s) => !s)}
            className="text-muted-foreground hover:text-primary transition-colors"
          >
            {show ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
          </button>
        )}
      </div>
    </div>
  );
}

function ToggleRow({ label, sublabel, defaultOn = false }: { label: string; sublabel?: string; defaultOn?: boolean }) {
  const [on, setOn] = useState(defaultOn);
  return (
    <div className="flex items-center justify-between py-4 border-b border-black/5 last:border-0">
      <div>
        <p className="text-sm font-black text-foreground tracking-tight">{label}</p>
        {sublabel && <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mt-0.5">{sublabel}</p>}
      </div>
      <button
        onClick={() => setOn((s) => !s)}
        className={`transition-colors ${on ? "text-primary" : "text-muted-foreground/40"}`}
      >
        {on ? <ToggleRight className="h-8 w-8" /> : <ToggleLeft className="h-8 w-8" />}
      </button>
    </div>
  );
}

export default function ProfilePage() {
  const { vendor, logout } = useAuth();
  const [activeSection, setActiveSection] = useState<ActiveSection>("business");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(t);
  }, []);

  if (loading) {
    return (
      <div className="flex-1">
        <div className="flex h-[80vh] items-center justify-center">
          <div className="flex flex-col items-center gap-4">
            <div className="h-12 w-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
            <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">
              Loading Profile...
            </p>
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
                <User className="h-4 w-4 text-primary" />
                <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">
                  Vendor Account
                </span>
              </div>
              <h1 className="font-heading text-4xl font-black text-foreground tracking-tight md:text-5xl">
                Profile
              </h1>
              <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mt-2 flex items-center gap-2">
                Bazar Mela Platform <ArrowRight className="h-3 w-3" /> Account Settings
              </p>
            </div>
            <button className="flex h-12 items-center gap-3 px-6 rounded-2xl bg-secondary/50 text-[10px] font-black uppercase tracking-widest text-foreground hover:bg-secondary transition-all w-fit">
              <Download className="h-4 w-4" /> Export Profile Data
            </button>
          </div>
        </div>
      </div>

      <div className="container-ismart py-12">
        <div className="grid gap-8 lg:grid-cols-[300px_1fr]">
          {/* Left: Profile Hero + Nav */}
          <div className="space-y-6">
            {/* Profile Card */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-[48px] border border-black/5 bg-white p-8 shadow-sm text-center relative overflow-hidden"
            >
              {/* Decorative bg */}
              <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-primary/5 to-transparent" />

              <div className="relative z-10">
                {/* Avatar */}
                <div className="relative mx-auto w-fit mb-5">
                  <div className="flex h-24 w-24 items-center justify-center rounded-[28px] bg-primary text-white text-3xl font-black shadow-2xl shadow-primary/25 mx-auto">
                    {vendorProfile.businessName[0]}
                  </div>
                  <button className="absolute -bottom-2 -right-2 flex h-8 w-8 items-center justify-center rounded-full bg-white border border-black/5 text-muted-foreground hover:text-primary shadow-sm transition-colors">
                    <Camera className="h-3.5 w-3.5" />
                  </button>
                </div>

                <h2 className="font-heading text-xl font-black text-foreground tracking-tight mb-1">
                  {vendor?.name || vendorProfile.businessName}
                </h2>
                <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-4">
                  {vendorProfile.category}
                </p>

                {/* Rating */}
                <div className="flex items-center justify-center gap-2 mb-5">
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star
                        key={s}
                        className={`h-3.5 w-3.5 ${
                          s <= Math.floor(vendorProfile.rating)
                            ? "fill-amber-400 text-amber-400"
                            : "text-secondary"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-sm font-black text-foreground">{vendorProfile.rating}</span>
                  <span className="text-[10px] font-bold text-muted-foreground">
                    ({vendorProfile.totalReviews})
                  </span>
                </div>

                {/* Verified badges */}
                <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
                  <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-[9px] font-black uppercase tracking-widest text-emerald-600 border border-emerald-100">
                    <BadgeCheck className="h-3 w-3" /> Verified Seller
                  </span>
                  <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-[9px] font-black uppercase tracking-widest text-primary border border-primary/20">
                    <Star className="h-3 w-3" /> Top Rated
                  </span>
                </div>

                {/* Member since */}
                <div className="flex items-center justify-center gap-2">
                  <Calendar className="h-3 w-3 text-muted-foreground" />
                  <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">
                    Member since {vendorProfile.memberSince}
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Performance Mini-Stats */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 }}
              className="rounded-[40px] border border-black/5 bg-white p-7 shadow-sm"
            >
              <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-5">
                Performance Summary
              </p>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: "Revenue", value: vendorProfile.totalRevenue, icon: <TrendingUp className="h-4 w-4" />, color: "emerald" },
                  { label: "Orders", value: vendorProfile.totalOrders.toLocaleString(), icon: <ShoppingBag className="h-4 w-4" />, color: "primary" },
                  { label: "Products", value: vendorProfile.totalProducts.toLocaleString(), icon: <Package className="h-4 w-4" />, color: "blue" },
                  { label: "Active SKUs", value: vendorProfile.activeListings.toLocaleString(), icon: <Store className="h-4 w-4" />, color: "violet" },
                ].map((s, i) => (
                  <div key={i} className="rounded-3xl bg-secondary/30 p-4">
                    <div
                      className={`flex h-8 w-8 items-center justify-center rounded-xl mb-3 ${
                        s.color === "primary"
                          ? "bg-primary/10 text-primary"
                          : s.color === "emerald"
                          ? "bg-emerald-50 text-emerald-600"
                          : s.color === "blue"
                          ? "bg-blue-50 text-blue-600"
                          : "bg-violet-50 text-violet-600"
                      }`}
                    >
                      {s.icon}
                    </div>
                    <p className="text-[9px] font-black uppercase tracking-widest text-muted-foreground leading-tight mb-1">
                      {s.label}
                    </p>
                    <p className="text-lg font-black text-foreground tracking-tight">{s.value}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Section Nav */}
            <motion.nav
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.12 }}
              className="rounded-[40px] border border-black/5 bg-white p-4 shadow-sm space-y-1"
            >
              {sectionNav.map((s) => (
                <button
                  key={s.id}
                  onClick={() => setActiveSection(s.id)}
                  className={`group w-full flex items-center gap-3 rounded-2xl px-4 py-3.5 text-[10px] font-black uppercase tracking-widest transition-all ${
                    activeSection === s.id
                      ? s.id === "danger"
                        ? "bg-rose-500 text-white shadow-lg shadow-rose-200"
                        : "bg-primary text-white shadow-lg shadow-primary/20"
                      : s.id === "danger"
                      ? "text-rose-500 hover:bg-rose-50"
                      : "text-muted-foreground hover:bg-secondary/50 hover:text-foreground"
                  }`}
                >
                  {s.icon}
                  <span>{s.label}</span>
                  <ChevronRight
                    className={`h-3 w-3 ml-auto transition-opacity ${
                      activeSection === s.id ? "opacity-50" : "opacity-0 group-hover:opacity-30"
                    }`}
                  />
                </button>
              ))}
            </motion.nav>
          </div>

          {/* Right: Active Section Content */}
          <motion.div
            key={activeSection}
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.2 }}
            className="space-y-6"
          >
            {/* Business Info */}
            {activeSection === "business" && (
              <>
                <SectionCard
                  title="Business Information"
                  subtitle="Legal & registration details"
                  icon={<Building className="h-5 w-5" />}
                >
                  <InfoRow
                    label="Business Name"
                    value={vendorProfile.businessName}
                    icon={<Store className="h-3.5 w-3.5" />}
                  />
                  <InfoRow
                    label="Owner / Proprietor"
                    value={vendorProfile.ownerName}
                    icon={<User className="h-3.5 w-3.5" />}
                  />
                  <InfoRow
                    label="Primary Category"
                    value={vendorProfile.category}
                    icon={<FileText className="h-3.5 w-3.5" />}
                  />
                  <InfoRow
                    label="Sub-Category"
                    value={vendorProfile.subCategory}
                    icon={<Hash className="h-3.5 w-3.5" />}
                  />
                  <InfoRow
                    label="Years in Business"
                    value={vendorProfile.experience}
                    icon={<Calendar className="h-3.5 w-3.5" />}
                  />
                  <InfoRow
                    label="Member Since"
                    value={vendorProfile.memberSince}
                    icon={<Clock className="h-3.5 w-3.5" />}
                  />
                </SectionCard>

                <SectionCard
                  title="GST & Compliance"
                  subtitle="Tax registration information"
                  icon={<FileText className="h-5 w-5" />}
                >
                  <div className="flex items-center justify-between py-4 border-b border-black/5">
                    <div className="flex items-center gap-3">
                      <Hash className="h-3.5 w-3.5 text-muted-foreground" />
                      <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">
                        GSTIN
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-black text-foreground font-mono">
                        {vendorProfile.gstIn}
                      </span>
                      <VerificationBadge status={vendorProfile.gstStatus} />
                    </div>
                  </div>
                  <div className="flex items-center justify-between py-4">
                    <div className="flex items-center gap-3">
                      <Hash className="h-3.5 w-3.5 text-muted-foreground" />
                      <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">
                        PAN Number
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-black text-foreground font-mono">
                        {vendorProfile.panNumber}
                      </span>
                      <VerificationBadge status="verified" />
                    </div>
                  </div>
                </SectionCard>

                <SectionCard
                  title="Store Settings"
                  subtitle="Operational preferences"
                  icon={<Clock className="h-5 w-5" />}
                >
                  <InfoRow
                    label="Business Hours"
                    value={vendorProfile.businessHours}
                    icon={<Clock className="h-3.5 w-3.5" />}
                  />
                  <InfoRow
                    label="Delivery Coverage"
                    value={vendorProfile.deliveryRadius}
                    icon={<MapPin className="h-3.5 w-3.5" />}
                  />
                  <InfoRow
                    label="Minimum Order Value"
                    value={vendorProfile.minOrderValue}
                    icon={<IndianRupee className="h-3.5 w-3.5" />}
                  />
                </SectionCard>
              </>
            )}

            {/* Contact & Location */}
            {activeSection === "contact" && (
              <SectionCard
                title="Contact & Location"
                subtitle="How customers and the platform reach you"
                icon={<MapPin className="h-5 w-5" />}
              >
                <InfoRow
                  label="Mobile Number"
                  value={vendorProfile.phone}
                  icon={<Phone className="h-3.5 w-3.5" />}
                />
                <InfoRow
                  label="Email Address"
                  value={vendorProfile.email}
                  icon={<Mail className="h-3.5 w-3.5" />}
                />
                <InfoRow
                  label="City"
                  value={vendorProfile.city}
                  icon={<MapPin className="h-3.5 w-3.5" />}
                />
                <InfoRow
                  label="State"
                  value={vendorProfile.state}
                  icon={<MapPin className="h-3.5 w-3.5" />}
                />
                <InfoRow
                  label="PIN Code"
                  value={vendorProfile.pincode}
                  icon={<Hash className="h-3.5 w-3.5" />}
                />
                <InfoRow
                  label="Full Address"
                  value={vendorProfile.address}
                  icon={<Building className="h-3.5 w-3.5" />}
                />
              </SectionCard>
            )}

            {/* Bank & Payments */}
            {activeSection === "bank" && (
              <>
                <SectionCard
                  title="Bank Details"
                  subtitle="Settlement account information"
                  icon={<Banknote className="h-5 w-5" />}
                >
                  <div className="flex items-center justify-between py-4 border-b border-black/5">
                    <div className="flex items-center gap-3">
                      <Banknote className="h-3.5 w-3.5 text-muted-foreground" />
                      <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">
                        Bank Name
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-black text-foreground">{vendorProfile.bank}</span>
                      <VerificationBadge status={vendorProfile.bankStatus} />
                    </div>
                  </div>
                  <InfoRow
                    label="Account Number"
                    value={vendorProfile.accountNumber}
                    icon={<Hash className="h-3.5 w-3.5" />}
                    masked
                  />
                  <InfoRow
                    label="IFSC Code"
                    value={vendorProfile.ifsc}
                    icon={<Hash className="h-3.5 w-3.5" />}
                  />
                  <InfoRow
                    label="UPI Handle"
                    value={vendorProfile.upi}
                    icon={<CreditCard className="h-3.5 w-3.5" />}
                  />
                </SectionCard>

                {/* Settlement Schedule */}
                <div className="rounded-[48px] bg-primary p-10 text-white shadow-2xl shadow-primary/20 relative overflow-hidden">
                  <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 border border-white/10">
                        <IndianRupee className="h-6 w-6 text-amber-300" />
                      </div>
                      <div>
                        <p className="text-[10px] font-black uppercase tracking-widest text-white/60">
                          Settlement Schedule
                        </p>
                        <h3 className="text-xl font-black">Weekly Payouts</h3>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      {[
                        { label: "Cycle", value: "Every Monday" },
                        { label: "Next Payout", value: "Apr 21, 2026" },
                        { label: "Pending Amount", value: "₹12,340" },
                        { label: "Last Settled", value: "₹18,450" },
                      ].map((item, i) => (
                        <div key={i} className="rounded-3xl bg-white/10 backdrop-blur-sm p-4">
                          <p className="text-[9px] font-black uppercase tracking-widest text-white/50 mb-1">
                            {item.label}
                          </p>
                          <p className="text-base font-black text-white">{item.value}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="absolute -right-8 -bottom-8 opacity-10">
                    <IndianRupee className="h-48 w-48" />
                  </div>
                </div>
              </>
            )}

            {/* Account Security */}
            {activeSection === "security" && (
              <>
                <SectionCard
                  title="Account Security"
                  subtitle="Login credentials and access control"
                  icon={<Shield className="h-5 w-5" />}
                >
                  <div className="flex items-center justify-between py-4 border-b border-black/5">
                    <div className="flex items-center gap-3">
                      <Phone className="h-3.5 w-3.5 text-muted-foreground" />
                      <div>
                        <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">
                          Registered Phone
                        </p>
                        <p className="text-sm font-black text-foreground mt-0.5">{vendorProfile.phone}</p>
                      </div>
                    </div>
                    <button className="flex h-10 items-center gap-2 px-4 rounded-xl border border-black/5 text-[10px] font-black uppercase tracking-widest text-muted-foreground hover:bg-secondary/50 hover:text-primary transition-all">
                      <Edit2 className="h-3 w-3" /> Change
                    </button>
                  </div>

                  <div className="flex items-center justify-between py-4 border-b border-black/5">
                    <div className="flex items-center gap-3">
                      <Lock className="h-3.5 w-3.5 text-muted-foreground" />
                      <div>
                        <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">
                          OTP Authentication
                        </p>
                        <p className="text-xs font-bold text-muted-foreground mt-0.5">
                          OTP sent to registered phone on every login
                        </p>
                      </div>
                    </div>
                    <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-[10px] font-black uppercase tracking-widest text-emerald-600 border border-emerald-100">
                      <CheckCircle2 className="h-3 w-3" /> Active
                    </span>
                  </div>

                  <div className="flex items-center justify-between py-4">
                    <div className="flex items-center gap-3">
                      <Calendar className="h-3.5 w-3.5 text-muted-foreground" />
                      <div>
                        <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">
                          Last Login
                        </p>
                        <p className="text-sm font-black text-foreground mt-0.5">Today, 10:42 AM · Mumbai, IN</p>
                      </div>
                    </div>
                  </div>
                </SectionCard>

                {/* Verification Status */}
                <SectionCard
                  title="Verification Status"
                  subtitle="KYC and document verification"
                  icon={<BadgeCheck className="h-5 w-5" />}
                >
                  {[
                    { label: "Identity (Aadhaar / PAN)", status: "verified" },
                    { label: "GST Registration", status: "verified" },
                    { label: "Bank Account", status: "verified" },
                    { label: "Business Address Proof", status: "pending" },
                  ].map((item, i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between py-4 border-b border-black/5 last:border-0"
                    >
                      <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">
                        {item.label}
                      </span>
                      <VerificationBadge status={item.status} />
                    </div>
                  ))}

                  {/* Upload CTA for pending */}
                  <div className="mt-6 rounded-3xl border border-dashed border-black/10 bg-secondary/20 p-6 flex flex-col items-center gap-3 text-center">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary/50 text-muted-foreground">
                      <FileText className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm font-black text-foreground mb-1">Upload Address Proof</p>
                      <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
                        Utility bill or rent agreement (PDF / JPG, max 5MB)
                      </p>
                    </div>
                    <button className="flex h-11 items-center gap-2 px-6 rounded-2xl bg-primary text-white text-[10px] font-black uppercase tracking-widest shadow-lg shadow-primary/20 hover:scale-105 active:scale-95 transition-all mt-1">
                      <FileText className="h-3.5 w-3.5" /> Upload Document
                    </button>
                  </div>
                </SectionCard>

                {/* Active Sessions */}
                <SectionCard
                  title="Active Sessions"
                  subtitle="Devices with access to your account"
                  icon={<Lock className="h-5 w-5" />}
                >
                  <div className="flex items-center justify-between py-4">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-sm font-black text-foreground tracking-tight">
                          Chrome · Windows 11
                        </span>
                        <span className="px-2.5 py-0.5 rounded-lg bg-emerald-50 text-[9px] font-black uppercase tracking-widest text-emerald-600 border border-emerald-100">
                          Current
                        </span>
                      </div>
                      <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
                        Mumbai, Maharashtra · Last active now
                      </p>
                    </div>
                  </div>
                </SectionCard>
              </>
            )}

            {/* Notification Preferences */}
            {activeSection === "notifications" && (
              <>
                <SectionCard
                  title="Notification Preferences"
                  subtitle="Choose how you receive updates"
                  icon={<Bell className="h-5 w-5" />}
                >
                  <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-5">
                    SMS Notifications
                  </p>
                  <ToggleRow
                    label="New Orders"
                    sublabel="Notify when a new order is placed"
                    defaultOn={true}
                  />
                  <ToggleRow
                    label="Order Status Updates"
                    sublabel="Shipped, delivered confirmations"
                    defaultOn={true}
                  />
                  <ToggleRow
                    label="Payment Settlements"
                    sublabel="When weekly payout is processed"
                    defaultOn={true}
                  />
                  <ToggleRow
                    label="Low Stock Alerts"
                    sublabel="When inventory drops below threshold"
                    defaultOn={true}
                  />
                  <ToggleRow label="Platform Announcements" sublabel="Feature updates and news" defaultOn={false} />
                </SectionCard>

                <SectionCard
                  title="Email Notifications"
                  subtitle="Sent to your registered email address"
                  icon={<Mail className="h-5 w-5" />}
                >
                  <ToggleRow label="Monthly Statements" sublabel="Commission & revenue reports" defaultOn={true} />
                  <ToggleRow label="GST Invoices" sublabel="Auto-generated tax documents" defaultOn={true} />
                  <ToggleRow label="Security Alerts" sublabel="Unusual login activity" defaultOn={true} />
                  <ToggleRow label="Marketing & Promotions" sublabel="Bazar Mela campaigns" defaultOn={false} />
                </SectionCard>
              </>
            )}

            {/* Danger Zone */}
            {activeSection === "danger" && (
              <div className="space-y-5">
                <div className="rounded-[48px] border border-rose-100 bg-rose-50/50 p-10">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-100 text-rose-500">
                      <AlertTriangle className="h-6 w-6" />
                    </div>
                    <div>
                      <h2 className="font-heading text-xl font-black text-foreground tracking-tight">
                        Danger Zone
                      </h2>
                      <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mt-0.5">
                        Irreversible actions — proceed with caution
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    {/* Export Data */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-3xl border border-black/5 bg-white p-6">
                      <div>
                        <p className="text-sm font-black text-foreground tracking-tight mb-1">
                          Export Account Data
                        </p>
                        <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
                          Download all orders, products, and invoices as CSV
                        </p>
                      </div>
                      <button className="flex shrink-0 h-11 items-center gap-2 px-5 rounded-2xl border border-black/5 bg-white text-[10px] font-black uppercase tracking-widest text-foreground hover:bg-secondary transition-all">
                        <Download className="h-3.5 w-3.5" /> Export
                      </button>
                    </div>

                    {/* Deactivate */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-3xl border border-amber-100 bg-amber-50/50 p-6">
                      <div>
                        <p className="text-sm font-black text-foreground tracking-tight mb-1">
                          Deactivate Store
                        </p>
                        <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
                          Temporarily hide your listings. Reactivate anytime.
                        </p>
                      </div>
                      <button className="flex shrink-0 h-11 items-center gap-2 px-5 rounded-2xl border border-amber-200 bg-white text-[10px] font-black uppercase tracking-widest text-amber-600 hover:bg-amber-50 transition-all">
                        <Clock className="h-3.5 w-3.5" /> Deactivate
                      </button>
                    </div>

                    {/* Delete Account */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-3xl border border-rose-200 bg-rose-50 p-6">
                      <div>
                        <p className="text-sm font-black text-rose-600 tracking-tight mb-1">
                          Delete Account Permanently
                        </p>
                        <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
                          All data, products, and order history will be erased
                        </p>
                      </div>
                      <button className="flex shrink-0 h-11 items-center gap-2 px-5 rounded-2xl bg-rose-500 text-[10px] font-black uppercase tracking-widest text-white shadow-lg shadow-rose-200 hover:bg-rose-600 transition-all">
                        <Trash2 className="h-3.5 w-3.5" /> Delete Account
                      </button>
                    </div>
                  </div>
                </div>

                {/* Sign Out */}
                <div className="rounded-[40px] border border-black/5 bg-white p-8">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-black text-foreground tracking-tight mb-1">Sign Out</p>
                      <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
                        End this session and return to the login page
                      </p>
                    </div>
                    <button
                      onClick={logout}
                      className="flex h-12 items-center gap-3 px-6 rounded-2xl bg-secondary/50 text-[10px] font-black uppercase tracking-widest text-foreground hover:bg-rose-50 hover:text-rose-500 transition-all"
                    >
                      <LogOut className="h-4 w-4" /> Sign Out
                    </button>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
