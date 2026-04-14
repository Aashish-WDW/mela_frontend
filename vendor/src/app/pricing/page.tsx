"use client";

import { motion } from "framer-motion";
import PageLayout from "@/components/layout/PageLayout";

export default function PricingPage() {
  return (
    <PageLayout>
      <div className="container-ismart py-16">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-4xl mx-auto">
          <h1 className="font-heading text-4xl font-bold text-foreground md:text-5xl text-center mb-6">Pricing & Commission</h1>
          <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto text-center mb-16">
            Transparent pricing with no hidden charges. You only pay a small commission on successful sales.
            Enjoy free registration and product listing.
          </p>

          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <motion.div
              initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}
              className="rounded-2xl border border-primary bg-primary/5 p-8"
            >
              <h2 className="font-heading text-2xl font-bold text-foreground mb-4">Registration & Listing</h2>
              <div className="text-5xl font-bold text-primary mb-6">₹0</div>
              <ul className="space-y-3">
                {["Free Vendor Account Setup", "Unlimited Product Listings", "Access to Vendor Dashboard", "Basic Sales Analytics"].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm text-foreground">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary" /> {item}
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }}
              className="rounded-2xl border border-border bg-card p-8"
            >
              <h2 className="font-heading text-2xl font-bold text-foreground mb-4">Standard Commission</h2>
              <div className="text-5xl font-bold text-foreground mb-6">2-5% <span className="text-lg text-muted-foreground font-normal">per sale</span></div>
              <ul className="space-y-3">
                {["Varies by Product Category", "Deducted Only on Successful Delivery", "Includes Payment Gateway Fees", "No Commission on Returns"].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm text-foreground">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary" /> {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          <h3 className="font-heading text-xl font-bold text-foreground mb-6">Commission by Category</h3>
          <div className="rounded-xl border border-border overflow-hidden bg-card">
            <table className="w-full text-sm text-left">
              <thead className="bg-secondary/50 border-b border-border">
                <tr>
                  <th className="px-6 py-4 font-semibold text-foreground">Product Category</th>
                  <th className="px-6 py-4 font-semibold text-foreground">Commission Rate</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {[
                  { cat: "Grocery & Staples", rate: "2%" },
                  { cat: "Personal Care & Beauty", rate: "4%" },
                  { cat: "Household Items", rate: "3%" },
                  { cat: "Packaged Foods", rate: "2.5%" },
                  { cat: "Electronics & Accessories", rate: "5%" },
                ].map((row, i) => (
                  <tr key={i} className="hover:bg-secondary/20">
                    <td className="px-6 py-4 text-foreground">{row.cat}</td>
                    <td className="px-6 py-4 font-medium text-foreground">{row.rate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </PageLayout>
  );
}
