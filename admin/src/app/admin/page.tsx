"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  LayoutDashboard, Users, ShoppingCart, CheckSquare, BarChart3,
  Search, UserCheck, UserX, Eye, TrendingUp, Package, Truck, DollarSign,
  AlertCircle, CheckCircle2, XCircle, Clock
} from "lucide-react";
import { adminUsers, approvalRequests, orders, adminAnalytics } from "@/data/dummy";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

const adminNav = [
  { label: "Overview", icon: LayoutDashboard },
  { label: "Users", icon: Users },
  { label: "Orders", icon: ShoppingCart },
  { label: "Approvals", icon: CheckSquare },
  { label: "Analytics", icon: BarChart3 },
];

const COLORS = ["hsl(355,76%,55%)", "hsl(210,60%,50%)", "hsl(142,40%,35%)", "hsl(40,80%,50%)", "hsl(280,50%,50%)", "hsl(0,0%,60%)"];

const roleColor: Record<string, string> = {
  customer: "bg-blue-100 text-blue-700",
  vendor: "bg-purple-100 text-purple-700",
  rider: "bg-amber-100 text-amber-700",
  support_admin: "bg-emerald-100 text-emerald-700",
  approval_admin: "bg-pink-100 text-pink-700",
  super_admin: "bg-red-100 text-red-700",
};

const statusColor: Record<string, string> = {
  active: "bg-emerald-100 text-emerald-700",
  suspended: "bg-amber-100 text-amber-700",
  pending_verification: "bg-blue-100 text-blue-700",
  blocked: "bg-red-100 text-red-700",
};

export default function AdminPanel() {
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("overview");
  const [userSearch, setUserSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(t);
  }, []);

  const filteredUsers = adminUsers.filter((u) => {
    const matchesSearch = u.name.toLowerCase().includes(userSearch.toLowerCase()) || u.email.toLowerCase().includes(userSearch.toLowerCase());
    const matchesRole = roleFilter === "all" || u.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  const { platformStats } = adminAnalytics;

  return (
    <div className="flex min-h-screen bg-secondary/30">
      {/* Sidebar */}
      <aside className="hidden w-60 shrink-0 border-r border-border bg-background p-4 lg:block">
        <Link href="/" className="flex items-center gap-2 mb-8">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-foreground font-heading text-sm font-bold text-background">A</div>
          <span className="font-heading text-lg font-bold text-foreground">Admin Panel</span>
        </Link>
        <nav className="space-y-1">
          {adminNav.map((item) => (
            <button
              key={item.label}
              onClick={() => setActiveTab(item.label.toLowerCase())}
              className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                activeTab === item.label.toLowerCase() ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-secondary hover:text-foreground"
              }`}
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </button>
          ))}
        </nav>
        <div className="mt-8 rounded-xl border border-border bg-card p-3">
          <p className="text-xs font-medium text-foreground">Super Admin</p>
          <p className="text-[11px] text-muted-foreground">admin@bazarmela.in</p>
        </div>
      </aside>

      {/* Mobile Nav */}
      <div className="fixed bottom-0 left-0 right-0 z-50 flex border-t border-border bg-background lg:hidden">
        {adminNav.map((item) => (
          <button
            key={item.label}
            onClick={() => setActiveTab(item.label.toLowerCase())}
            className={`flex flex-1 flex-col items-center gap-0.5 py-2 text-[10px] ${
              activeTab === item.label.toLowerCase() ? "text-primary" : "text-muted-foreground"
            }`}
          >
            <item.icon className="h-4 w-4" />
            {item.label}
          </button>
        ))}
      </div>

      {/* Main */}
      <main className="flex-1 p-4 pb-20 lg:p-6 lg:pb-6 overflow-x-hidden">
        {/* Overview */}
        {activeTab === "overview" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <h1 className="font-heading text-2xl font-bold text-foreground mb-6">Platform Overview</h1>

            {loading ? (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="h-24 skeleton-pulse rounded-xl" />
                ))}
              </div>
            ) : (
              <>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {[
                    { label: "Total Users", value: platformStats.totalUsers.toLocaleString(), icon: Users, color: "text-blue-600" },
                    { label: "Active Vendors", value: platformStats.totalVendors.toLocaleString(), icon: Package, color: "text-purple-600" },
                    { label: "Delivery Partners", value: platformStats.totalRiders.toLocaleString(), icon: Truck, color: "text-amber-600" },
                    { label: "Total Orders", value: platformStats.totalOrders.toLocaleString(), icon: ShoppingCart, color: "text-success" },
                    { label: "Total GMV", value: `₹${(platformStats.totalGMV / 10000000).toFixed(1)}Cr`, icon: DollarSign, color: "text-primary" },
                    { label: "Active Orders", value: platformStats.activeOrders.toLocaleString(), icon: TrendingUp, color: "text-orange-600" },
                  ].map((stat, i) => (
                    <motion.div
                      key={stat.label}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.06 }}
                      className="rounded-xl border border-border bg-background p-5"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-muted-foreground">{stat.label}</span>
                        <stat.icon className={`h-4 w-4 ${stat.color}`} />
                      </div>
                      <p className="mt-2 text-2xl font-bold text-foreground">{stat.value}</p>
                    </motion.div>
                  ))}
                </div>

                <div className="mt-6 grid gap-4 lg:grid-cols-2">
                  <div className="rounded-xl border border-border bg-background p-5">
                    <h2 className="text-sm font-semibold text-foreground mb-4">Orders This Week</h2>
                    <ResponsiveContainer width="100%" height={220}>
                      <BarChart data={adminAnalytics.ordersByDay}>
                        <CartesianGrid strokeDasharray="3 3" stroke="hsl(0 0% 90%)" />
                        <XAxis dataKey="day" tick={{ fontSize: 11 }} />
                        <YAxis tick={{ fontSize: 11 }} />
                        <Tooltip />
                        <Bar dataKey="orders" fill="hsl(355 76% 55%)" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="rounded-xl border border-border bg-background p-5">
                    <h2 className="text-sm font-semibold text-foreground mb-4">Revenue by Category</h2>
                    <ResponsiveContainer width="100%" height={220}>
                      <PieChart>
                        <Pie data={adminAnalytics.revenueByCategory} dataKey="revenue" nameKey="category" cx="50%" cy="50%" outerRadius={75} label={({ name }) => name as string}>
                          {adminAnalytics.revenueByCategory.map((_, idx) => (
                            <Cell key={idx} fill={COLORS[idx % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip formatter={(v) => [`₹${((v as number) / 100000).toFixed(1)}L`, "Revenue"]} />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="mt-6 rounded-xl border border-border bg-background p-5">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-sm font-semibold text-foreground">Pending Approvals</h2>
                    <button onClick={() => setActiveTab("approvals")} className="text-xs text-primary hover:underline">View All</button>
                  </div>
                  <div className="space-y-2">
                    {approvalRequests.filter(a => a.status === "pending").map((req) => (
                      <div key={req.id} className="flex items-center justify-between rounded-lg bg-card p-3">
                        <div className="flex items-center gap-3">
                          <AlertCircle className={`h-4 w-4 shrink-0 ${req.priority === "high" ? "text-destructive" : req.priority === "medium" ? "text-amber-500" : "text-muted-foreground"}`} />
                          <div>
                            <p className="text-sm font-medium text-foreground">{req.entityName}</p>
                            <p className="text-xs text-muted-foreground">{req.type.replace(/_/g, " ")} · {req.submittedBy}</p>
                          </div>
                        </div>
                        <div className="flex gap-1.5">
                          <button className="rounded-lg bg-success/10 p-1.5 text-success hover:bg-success/20"><CheckCircle2 className="h-3.5 w-3.5" /></button>
                          <button className="rounded-lg bg-destructive/10 p-1.5 text-destructive hover:bg-destructive/20"><XCircle className="h-3.5 w-3.5" /></button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}
          </motion.div>
        )}

        {/* Users Tab */}
        {activeTab === "users" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <h1 className="font-heading text-2xl font-bold text-foreground mb-6">User Management</h1>

            <div className="mb-4 flex flex-wrap gap-3">
              <div className="relative flex-1 min-w-[200px]">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="text"
                  value={userSearch}
                  onChange={(e) => setUserSearch(e.target.value)}
                  placeholder="Search users..."
                  className="h-10 w-full rounded-lg border border-border bg-background pl-10 pr-4 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                />
              </div>
              <select
                value={roleFilter}
                onChange={(e) => setRoleFilter(e.target.value)}
                className="h-10 rounded-lg border border-border bg-background px-3 text-sm text-foreground outline-none focus:border-primary"
              >
                <option value="all">All Roles</option>
                <option value="customer">Customers</option>
                <option value="vendor">Vendors</option>
                <option value="rider">Riders</option>
                <option value="support_admin">Support Admin</option>
              </select>
            </div>

            {loading ? (
              <div className="space-y-2">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="h-16 skeleton-pulse rounded-xl" />
                ))}
              </div>
            ) : (
              <div className="rounded-xl border border-border bg-background overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-border bg-card">
                        <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">User</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">Role</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">Status</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">City</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">Joined</th>
                        <th className="px-4 py-3 text-right text-xs font-medium text-muted-foreground">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredUsers.map((user, i) => (
                        <motion.tr
                          key={user.id}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: i * 0.03 }}
                          className="border-b border-border last:border-0 hover:bg-card/50"
                        >
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-3">
                              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                                {user.name.split(" ").map(n => n[0]).join("")}
                              </div>
                              <div>
                                <p className="font-medium text-foreground">{user.name}</p>
                                <p className="text-xs text-muted-foreground">{user.email}</p>
                              </div>
                            </div>
                          </td>
                          <td className="px-4 py-3">
                            <span className={`rounded-full px-2 py-0.5 text-[11px] font-medium capitalize ${roleColor[user.role] || ""}`}>
                              {user.role.replace(/_/g, " ")}
                            </span>
                          </td>
                          <td className="px-4 py-3">
                            <span className={`rounded-full px-2 py-0.5 text-[11px] font-medium capitalize ${statusColor[user.status] || ""}`}>
                              {user.status.replace(/_/g, " ")}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-muted-foreground">{user.city}</td>
                          <td className="px-4 py-3 text-muted-foreground">{user.joinDate}</td>
                          <td className="px-4 py-3">
                            <div className="flex items-center justify-end gap-1">
                              <button className="rounded-lg p-1.5 text-muted-foreground hover:bg-secondary hover:text-foreground"><Eye className="h-3.5 w-3.5" /></button>
                              {user.status === "active" ? (
                                <button className="rounded-lg p-1.5 text-muted-foreground hover:bg-secondary hover:text-amber-600"><UserX className="h-3.5 w-3.5" /></button>
                              ) : (
                                <button className="rounded-lg p-1.5 text-muted-foreground hover:bg-secondary hover:text-success"><UserCheck className="h-3.5 w-3.5" /></button>
                              )}
                            </div>
                          </td>
                        </motion.tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {filteredUsers.length === 0 && (
                  <div className="py-12 text-center text-sm text-muted-foreground">No users found matching your criteria</div>
                )}
              </div>
            )}
          </motion.div>
        )}

        {/* Orders Tab */}
        {activeTab === "orders" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <h1 className="font-heading text-2xl font-bold text-foreground mb-6">Order Monitoring</h1>

            <div className="grid gap-3 grid-cols-2 lg:grid-cols-4 mb-6">
              {[
                { label: "Pending", count: 45, icon: Clock, cls: "text-amber-600 bg-amber-50" },
                { label: "Confirmed", count: 89, icon: CheckCircle2, cls: "text-blue-600 bg-blue-50" },
                { label: "Shipped", count: 123, icon: Truck, cls: "text-purple-600 bg-purple-50" },
                { label: "Delivered", count: 847, icon: Package, cls: "text-success bg-emerald-50" },
              ].map((s, i) => (
                <motion.div key={s.label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}
                  className="rounded-xl border border-border bg-background p-4">
                  <div className={`inline-flex rounded-lg p-2 ${s.cls.split(" ")[1]}`}><s.icon className={`h-4 w-4 ${s.cls.split(" ")[0]}`} /></div>
                  <p className="mt-2 text-xl font-bold text-foreground">{s.count}</p>
                  <p className="text-xs text-muted-foreground">{s.label}</p>
                </motion.div>
              ))}
            </div>

            <div className="space-y-3">
              {orders.map((order, i) => (
                <motion.div key={order.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}
                  className="flex items-center justify-between rounded-xl border border-border bg-background p-4">
                  <div className="flex items-center gap-3">
                    <div className={`h-2.5 w-2.5 rounded-full ${
                      order.status === "delivered" ? "bg-success" : order.status === "shipped" ? "bg-purple-500" : order.status === "confirmed" ? "bg-blue-500" : "bg-amber-500"
                    }`} />
                    <div>
                      <p className="text-sm font-semibold text-foreground">{order.orderNumber}</p>
                      <p className="text-xs text-muted-foreground">{order.items.length} items · {order.date} · {order.deliveryType}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-sm font-bold text-foreground">₹{order.total.toLocaleString()}</span>
                    <span className={`rounded-full px-2 py-0.5 text-[11px] font-semibold capitalize ${
                      order.status === "delivered" ? "bg-emerald-100 text-emerald-700" : order.status === "shipped" ? "bg-purple-100 text-purple-700" : order.status === "confirmed" ? "bg-blue-100 text-blue-700" : "bg-amber-100 text-amber-700"
                    }`}>{order.status}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Approvals Tab */}
        {activeTab === "approvals" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <h1 className="font-heading text-2xl font-bold text-foreground mb-6">Approval Workflows</h1>

            {loading ? (
              <div className="space-y-3">
                {Array.from({ length: 5 }).map((_, i) => (
                  <div key={i} className="h-20 skeleton-pulse rounded-xl" />
                ))}
              </div>
            ) : (
              <div className="space-y-3">
                {approvalRequests.map((req, i) => (
                  <motion.div
                    key={req.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.06 }}
                    className="rounded-xl border border-border bg-background p-4"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-3">
                        <div className={`mt-0.5 rounded-lg p-2 ${
                          req.status === "pending" ? "bg-amber-50" : req.status === "approved" ? "bg-emerald-50" : "bg-red-50"
                        }`}>
                          {req.status === "pending" ? <Clock className="h-4 w-4 text-amber-600" /> : req.status === "approved" ? <CheckCircle2 className="h-4 w-4 text-success" /> : <XCircle className="h-4 w-4 text-destructive" />}
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-foreground">{req.entityName}</p>
                          <p className="text-xs text-muted-foreground capitalize">{req.type.replace(/_/g, " ")} · Submitted by {req.submittedBy}</p>
                          <p className="mt-1 text-xs text-muted-foreground">{req.details}</p>
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        <div className="flex items-center gap-1.5">
                          <span className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${
                            req.priority === "high" ? "bg-red-100 text-red-700" : req.priority === "medium" ? "bg-amber-100 text-amber-700" : "bg-muted text-muted-foreground"
                          }`}>{req.priority}</span>
                          <span className={`rounded-full px-2 py-0.5 text-[10px] font-medium capitalize ${
                            req.status === "pending" ? "bg-amber-100 text-amber-700" : req.status === "approved" ? "bg-emerald-100 text-emerald-700" : "bg-red-100 text-red-700"
                          }`}>{req.status}</span>
                        </div>
                        <span className="text-[11px] text-muted-foreground">{req.submittedDate}</span>
                        {req.status === "pending" && (
                          <div className="flex gap-1.5 mt-1">
                            <button className="rounded-lg bg-success px-3 py-1 text-[11px] font-medium text-success-foreground hover:bg-success/90">Approve</button>
                            <button className="rounded-lg bg-destructive px-3 py-1 text-[11px] font-medium text-destructive-foreground hover:bg-destructive/90">Reject</button>
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>
        )}

        {/* Analytics Tab */}
        {activeTab === "analytics" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <h1 className="font-heading text-2xl font-bold text-foreground mb-6">Platform Analytics</h1>
            <div className="grid gap-4 lg:grid-cols-2">
              <div className="rounded-xl border border-border bg-background p-5">
                <h2 className="text-sm font-semibold text-foreground mb-4">Daily Orders (This Week)</h2>
                <ResponsiveContainer width="100%" height={260}>
                  <BarChart data={adminAnalytics.ordersByDay}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(0 0% 90%)" />
                    <XAxis dataKey="day" tick={{ fontSize: 11 }} />
                    <YAxis tick={{ fontSize: 11 }} />
                    <Tooltip />
                    <Bar dataKey="orders" fill="hsl(355 76% 55%)" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="rounded-xl border border-border bg-background p-5">
                <h2 className="text-sm font-semibold text-foreground mb-4">Revenue by Category</h2>
                <ResponsiveContainer width="100%" height={260}>
                  <PieChart>
                    <Pie data={adminAnalytics.revenueByCategory} dataKey="revenue" nameKey="category" cx="50%" cy="50%" outerRadius={85} label={({ name }) => name as string}>
                      {adminAnalytics.revenueByCategory.map((_, idx) => (
                        <Cell key={idx} fill={COLORS[idx % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(v) => [`₹${((v as number) / 100000).toFixed(1)}L`, "Revenue"]} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </motion.div>
        )}
      </main>
    </div>
  );
}
