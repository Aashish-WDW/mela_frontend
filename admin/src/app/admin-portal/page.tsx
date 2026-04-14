"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ShieldCheck,
  Users,
  BarChart3,
  Package,
  Truck,
  Bell,
  Lock,
  Eye,
  EyeOff,
  CheckCircle2,
  AlertTriangle,
  Settings,
  Database,
} from "lucide-react";
import PageLayout from "@/components/layout/PageLayout";

const capabilities = [
  {
    icon: <Users className="h-6 w-6" />,
    title: "User & Vendor Management",
    desc: "Approve, suspend, or manage all vendor and buyer accounts. Review KYC documents and resolve disputes end-to-end.",
  },
  {
    icon: <Package className="h-6 w-6" />,
    title: "Product Catalogue Control",
    desc: "Review and approve product listings, flag non-compliant items, and manage category taxonomies across the platform.",
  },
  {
    icon: <BarChart3 className="h-6 w-6" />,
    title: "Platform Analytics",
    desc: "Deep-dive reports on GMV, order volume, city-wise performance, vendor health scores, and buyer retention rates.",
  },
  {
    icon: <Truck className="h-6 w-6" />,
    title: "Order & Logistics Oversight",
    desc: "Monitor all active orders, escalate stuck shipments, manage SLA breaches, and coordinate with logistics partners.",
  },
  {
    icon: <Bell className="h-6 w-6" />,
    title: "Notifications & Broadcasts",
    desc: "Send targeted push notifications, SMS broadcasts, and in-app banners to vendors or buyers based on segments.",
  },
  {
    icon: <Database className="h-6 w-6" />,
    title: "Finance & Settlement",
    desc: "Oversee payment cycles, trigger manual settlements, manage refunds, and audit GST invoice generation.",
  },
  {
    icon: <Settings className="h-6 w-6" />,
    title: "Platform Configuration",
    desc: "Control commission rates, delivery zones, category toggles, feature flags, and promotional campaign settings.",
  },
  {
    icon: <ShieldCheck className="h-6 w-6" />,
    title: "Security & Audit Logs",
    desc: "Review all admin actions through immutable audit trails. Manage role-based access and two-factor authentication.",
  },
];

const stats = [
  { value: "500+", label: "Vendors Managed" },
  { value: "50K+", label: "Buyers on Platform" },
  { value: "1.2L+", label: "Orders Processed" },
  { value: "99.9%", label: "Platform Uptime" },
];

const roles = [
  {
    title: "Super Admin",
    badge: "bg-destructive/10 text-destructive border-destructive/20",
    perms: ["Full platform access", "User role management", "Financial controls", "System configuration", "Audit log access"],
  },
  {
    title: "Operations Admin",
    badge: "bg-primary/10 text-primary border-primary/20",
    perms: ["Order management", "Vendor approvals", "KYC review", "Dispute resolution", "Logistics oversight"],
  },
  {
    title: "Finance Admin",
    badge: "bg-success/10 text-success border-success/20",
    perms: ["Settlement management", "Refund processing", "Invoice audits", "Commission configuration", "Revenue reports"],
  },
];

export default function AdminPortalPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [twoFa, setTwoFa] = useState("");
  const [step, setStep] = useState<"credentials" | "2fa">("credentials");
  const [loading, setLoading] = useState(false);

  function handleCredentials(e: React.FormEvent) {
    e.preventDefault();
    if (!email || !password) return;
    setLoading(true);
    setTimeout(() => { setLoading(false); setStep("2fa"); }, 900);
  }

  function handle2Fa(e: React.FormEvent) {
    e.preventDefault();
    if (twoFa.length < 6) return;
    setLoading(true);
    setTimeout(() => { setLoading(false); window.location.href = "/admin"; }, 900);
  }

  return (
    <PageLayout>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-foreground/5 via-background to-background py-24 border-b border-border">
        <div className="absolute -top-24 -right-24 h-80 w-80 rounded-full bg-primary/5 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 -left-16 h-64 w-64 rounded-full bg-destructive/5 blur-3xl pointer-events-none" />

        <div className="container-ismart relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            {/* Left: info */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="flex-1 max-w-xl"
            >
              <span className="inline-flex items-center gap-2 rounded-full bg-destructive/10 px-4 py-1.5 text-xs font-bold text-destructive mb-6 border border-destructive/20">
                <Lock className="h-3 w-3" />
                Restricted Access — Authorized Personnel Only
              </span>

              <h1 className="font-heading text-4xl font-extrabold tracking-tight text-foreground md:text-5xl leading-[1.1]">
                Bazar Mela{" "}
                <span className="text-primary">Admin Portal</span>
              </h1>
              <p className="mt-5 text-muted-foreground text-base leading-relaxed max-w-lg">
                The central command center for platform operations. Manage vendors, orders, finances, and configurations from a single secure interface.
              </p>

              <div className="mt-10 flex flex-wrap gap-6">
                {stats.map((s) => (
                  <div key={s.label} className="flex flex-col">
                    <span className="font-heading text-2xl font-extrabold text-primary">{s.value}</span>
                    <span className="text-xs text-muted-foreground mt-0.5">{s.label}</span>
                  </div>
                ))}
              </div>

              <div className="mt-10 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
                <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5 text-amber-500" />
                <span>
                  This portal is for authorised Bazar Mela team members only. Unauthorised access attempts are logged and reported.
                </span>
              </div>
            </motion.div>

            {/* Right: Login Card */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="w-full max-w-md"
            >
              <div className="rounded-[32px] border border-border bg-card shadow-xl shadow-foreground/5 p-10">
                <div className="flex items-center gap-3 mb-8">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 font-heading text-xs font-bold text-primary">BM</div>
                  <div>
                    <p className="font-heading font-bold text-foreground text-sm">Admin Sign In</p>
                    <p className="text-xs text-muted-foreground">Bazar Mela Control Center</p>
                  </div>
                </div>

                {step === "credentials" ? (
                  <form onSubmit={handleCredentials} className="space-y-5">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-foreground uppercase tracking-wider">Admin Email</label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="admin@bazarmela.in"
                        required
                        className="w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-foreground uppercase tracking-wider">Password</label>
                      <div className="relative">
                        <input
                          type={showPassword ? "text" : "password"}
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          placeholder="••••••••••••"
                          required
                          className="w-full rounded-2xl border border-border bg-background px-4 py-3 pr-12 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword((v) => !v)}
                          className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                        >
                          {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full flex h-12 items-center justify-center gap-2 rounded-full bg-primary text-primary-foreground font-bold text-sm shadow-sm shadow-primary/20 transition-all hover:shadow-md hover:-translate-y-0.5 disabled:opacity-60 disabled:pointer-events-none"
                    >
                      {loading ? (
                        <span className="flex items-center gap-2">
                          <span className="h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground/30 border-t-primary-foreground" />
                          Verifying...
                        </span>
                      ) : (
                        <>Continue <ArrowRight className="h-4 w-4" /></>
                      )}
                    </button>

                    <p className="text-center text-xs text-muted-foreground pt-2">
                      Forgot password?{" "}
                      <span className="text-primary font-semibold cursor-pointer hover:underline">Contact IT Support</span>
                    </p>
                  </form>
                ) : (
                  <form onSubmit={handle2Fa} className="space-y-5">
                    <div className="flex flex-col items-center text-center mb-6 gap-3">
                      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                        <ShieldCheck className="h-7 w-7 text-primary" />
                      </div>
                      <div>
                        <p className="font-bold text-foreground text-sm">Two-Factor Authentication</p>
                        <p className="text-xs text-muted-foreground mt-1">Enter the 6-digit code from your authenticator app</p>
                      </div>
                    </div>

                    <input
                      type="text"
                      inputMode="numeric"
                      maxLength={6}
                      value={twoFa}
                      onChange={(e) => setTwoFa(e.target.value.replace(/\D/g, "").slice(0, 6))}
                      placeholder="000000"
                      className="w-full rounded-2xl border border-border bg-background px-4 py-4 text-center text-2xl font-bold tracking-[0.5em] text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                    />

                    <button
                      type="submit"
                      disabled={loading || twoFa.length < 6}
                      className="w-full flex h-12 items-center justify-center gap-2 rounded-full bg-primary text-primary-foreground font-bold text-sm shadow-sm shadow-primary/20 transition-all hover:shadow-md hover:-translate-y-0.5 disabled:opacity-60 disabled:pointer-events-none"
                    >
                      {loading ? (
                        <span className="flex items-center gap-2">
                          <span className="h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground/30 border-t-primary-foreground" />
                          Authenticating...
                        </span>
                      ) : (
                        <>Access Dashboard <ArrowRight className="h-4 w-4" /></>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => setStep("credentials")}
                      className="w-full text-center text-xs text-muted-foreground hover:text-foreground transition-colors pt-1"
                    >
                      Back to login
                    </button>
                  </form>
                )}

                <div className="mt-8 flex items-center gap-2 justify-center text-xs text-muted-foreground">
                  <Lock className="h-3 w-3" />
                  <span>256-bit encrypted · Session auto-expires in 8h</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="bg-secondary/40 py-24 border-b border-border/50">
        <div className="container-ismart">
          <div className="mb-14 text-center">
            <h2 className="font-heading text-3xl font-bold text-foreground md:text-4xl">What You Can Manage</h2>
            <p className="mt-4 text-muted-foreground max-w-xl mx-auto">Full-stack platform control from a single, secure interface.</p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {capabilities.map((cap, i) => (
              <motion.div
                key={cap.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="flex flex-col gap-4 rounded-3xl bg-background border border-border/60 p-6 shadow-sm hover:shadow-md hover:border-primary/20 transition-all"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">{cap.icon}</div>
                <h3 className="font-heading font-bold text-foreground text-sm">{cap.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{cap.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Role-Based Access */}
      <section className="bg-background py-24 border-b border-border">
        <div className="container-ismart">
          <div className="mb-14 text-center">
            <h2 className="font-heading text-3xl font-bold text-foreground md:text-4xl">Role-Based Access Control</h2>
            <p className="mt-4 text-muted-foreground max-w-xl mx-auto">Different admin roles with scoped permissions to maintain security and accountability.</p>
          </div>
          <div className="grid gap-6 md:grid-cols-3 max-w-5xl mx-auto">
            {roles.map((role, i) => (
              <motion.div
                key={role.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="rounded-3xl border border-border bg-card p-8 shadow-sm"
              >
                <span className={`inline-flex rounded-full border px-3 py-1 text-xs font-bold mb-6 ${role.badge}`}>{role.title}</span>
                <ul className="space-y-3">
                  {role.perms.map((perm) => (
                    <li key={perm} className="flex items-center gap-2.5 text-sm">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
                      <span className="text-foreground">{perm}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Security Notice */}
      <section className="bg-foreground py-20">
        <div className="container-ismart text-center max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col items-center gap-6"
          >
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/20">
              <ShieldCheck className="h-8 w-8 text-primary" />
            </div>
            <h2 className="font-heading text-3xl font-extrabold text-background">Secure by Design</h2>
            <p className="text-background/70 text-base leading-relaxed">
              All admin sessions are protected with 2FA, encrypted with TLS 1.3, and every action is logged in an immutable audit trail. Suspicious access triggers automatic lockouts and alerts.
            </p>
            <Link href="/admin">
              <button className="flex h-12 items-center gap-2 rounded-full bg-primary px-8 font-bold text-primary-foreground text-sm shadow-lg shadow-primary/30 transition-transform hover:-translate-y-0.5">
                Go to Admin Dashboard <ArrowRight className="h-4 w-4" />
              </button>
            </Link>
          </motion.div>
        </div>
      </section>
    </PageLayout>
  );
}
