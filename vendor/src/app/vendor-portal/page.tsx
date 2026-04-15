"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  TrendingUp,
  Truck,
  ShieldCheck,
  Users,
  BarChart3,
  Banknote,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import PageLayout from "@/components/layout/PageLayout";

const steps = [
  {
    step: "01",
    title: "Register & KYC",
    desc: "Sign up with your phone number and complete KYC using your GST certificate and Aadhaar. Takes under 10 minutes.",
    icon: "📝",
  },
  {
    step: "02",
    title: "List Your Products",
    desc: "Upload your product catalogue with images, pricing, and stock levels. Our team reviews and approves within 24 hours.",
    icon: "📦",
  },
  {
    step: "03",
    title: "Receive Orders",
    desc: "Start receiving orders from thousands of verified retail shopkeepers across 50+ cities. Get notified instantly.",
    icon: "🛒",
  },
  {
    step: "04",
    title: "Ship & Get Paid",
    desc: "Fulfil orders using our logistics network or your own. Payments are settled within 2 business days, every time.",
    icon: "💸",
  },
];

const benefits = [
  {
    icon: <Users className="h-6 w-6" />,
    title: "Access 50,000+ Retailers",
    desc: "Tap into our growing network of verified shopkeepers and kirana stores across Tier-1, Tier-2, and Tier-3 cities.",
  },
  {
    icon: <TrendingUp className="h-6 w-6" />,
    title: "Grow Your Revenue",
    desc: "Vendors on Bazar Mela see an average 3x increase in order volume within the first 3 months of listing.",
  },
  {
    icon: <Banknote className="h-6 w-6" />,
    title: "Fast & Reliable Payments",
    desc: "No payment delays. Get settlements directly to your bank account within 2 business days of order fulfilment.",
  },
  {
    icon: <BarChart3 className="h-6 w-6" />,
    title: "Powerful Analytics",
    desc: "Track your sales, top-performing products, customer trends, and inventory health from a single dashboard.",
  },
  {
    icon: <Truck className="h-6 w-6" />,
    title: "Logistics Support",
    desc: "Use our pan-India logistics network or integrate your own. We handle last-mile delivery coordination.",
  },
  {
    icon: <ShieldCheck className="h-6 w-6" />,
    title: "Verified Buyer Network",
    desc: "All buyers on Bazar Mela are KYC-verified businesses. No fraudulent orders, no wasted effort.",
  },
];

const testimonials = [
  {
    quote: "Within 2 months of listing on Bazar Mela, my wholesale orders doubled. The retailer network here is unmatched.",
    name: "Ramesh Gupta",
    role: "Proprietor, Gupta Agro Traders",
    avatar: "RG",
    city: "Nagpur",
  },
  {
    quote: "The dashboard gives me full visibility. I know exactly what's selling, where, and how fast. Never had this before.",
    name: "Sneha Patil",
    role: "Owner, Patil Wholesale Pvt. Ltd.",
    avatar: "SP",
    city: "Pune",
  },
  {
    quote: "Payments on time, every time. I no longer have to chase buyers. Bazar Mela handles it all professionally.",
    name: "Arjun Mehta",
    role: "Director, Mehta FMCG Distributors",
    avatar: "AM",
    city: "Ahmedabad",
  },
];

const faqs = [
  {
    q: "Is there a fee to register as a vendor?",
    a: "No. Registration is completely free. You only pay a commission on completed orders under the Starter plan. The Growth plan has a monthly subscription with a lower commission rate.",
  },
  {
    q: "How long does vendor verification take?",
    a: "Our team reviews your KYC documents (GST certificate, Aadhaar, and bank details) within 24–48 business hours. You will receive an SMS and email confirmation once approved.",
  },
  {
    q: "Can I list products from multiple categories?",
    a: "Yes. You can list products across multiple categories as long as they comply with our product listing guidelines. Our team will verify each category listing.",
  },
  {
    q: "How are payments processed?",
    a: "Payments are settled directly to your registered bank account within 2 business days of order fulfilment. We support NEFT, RTGS, and IMPS transfers.",
  },
  {
    q: "What if a buyer returns an order?",
    a: "Our return policy is clearly defined. For returns due to product quality issues, a dispute is raised and resolved within 5 business days. For buyer remorse returns, our policy protects vendor interests.",
  },
];

export default function VendorPortalPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <PageLayout>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-background to-background py-28">
        <div className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-primary/5 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 -left-20 h-72 w-72 rounded-full bg-amber-100 blur-3xl pointer-events-none" />

        <div className="container-ismart relative z-10 text-center max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-xs font-bold text-primary mb-6 border border-primary/20">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
              </span>
              Now onboarding vendors across India
            </span>

            <h1 className="font-heading text-5xl font-extrabold tracking-tight text-foreground md:text-6xl leading-[1.1]">
              Sell Wholesale to{" "}
              <span className="text-primary">50,000+ Retailers</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
              Join India&apos;s fastest-growing B2B wholesale network. List your
              products, reach verified buyers, and get paid on time — every time.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
              <Link href="/sell">
                <button className="flex h-14 items-center justify-center gap-2 rounded-full bg-primary px-8 text-base font-bold text-primary-foreground shadow-lg shadow-primary/30 transition-transform hover:-translate-y-1">
                  Sell on Bazar Mela <ArrowRight className="h-5 w-5" />
                </button>
              </Link>
            </div>

            <div className="mt-14 flex flex-wrap justify-center gap-8 text-center">
              {[
                { value: "50K+", label: "Active Retailers" },
                { value: "500+", label: "Vendors Onboarded" },
                { value: "50+", label: "Cities Covered" },
                { value: "2 Days", label: "Payment Settlement" },
              ].map((stat) => (
                <div key={stat.label} className="flex flex-col">
                  <span className="font-heading text-3xl font-extrabold text-primary">{stat.value}</span>
                  <span className="text-xs text-muted-foreground mt-1">{stat.label}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-background py-24 border-t border-border">
        <div className="container-ismart">
          <div className="mb-16 text-center">
            <h2 className="font-heading text-3xl font-bold text-foreground md:text-4xl">How It Works</h2>
            <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
              Get from registration to your first order in under 48 hours.
            </p>
          </div>

          <div className="relative grid gap-8 md:grid-cols-4">
            <div className="hidden md:block absolute top-12 left-[12.5%] w-[75%] h-[2px] bg-border" />
            {steps.map((step, i) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative z-10 flex flex-col items-center text-center gap-4"
              >
                <div className="flex h-24 w-24 items-center justify-center rounded-3xl bg-secondary border border-border text-4xl shadow-sm">
                  {step.icon}
                </div>
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 flex h-6 w-6 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                  {step.step}
                </div>
                <h3 className="font-heading font-bold text-foreground">{step.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Grid */}
      <section className="bg-secondary/40 py-24 border-t border-border/50">
        <div className="container-ismart">
          <div className="mb-16 text-center">
            <h2 className="font-heading text-3xl font-bold text-foreground md:text-4xl">Why Sell on Bazar Mela?</h2>
            <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
              Everything you need to grow your wholesale business — in one platform.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((b, i) => (
              <motion.div
                key={b.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="flex flex-col gap-4 rounded-3xl bg-background border border-border/60 p-8 shadow-sm hover:shadow-md hover:border-primary/20 transition-all"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  {b.icon}
                </div>
                <h3 className="font-heading font-bold text-foreground">{b.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{b.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-primary/5 py-24 border-t border-primary/10">
        <div className="container-ismart">
          <div className="mb-12 text-center">
            <h2 className="font-heading text-3xl font-bold text-foreground">Vendors Love Bazar Mela</h2>
            <p className="mt-4 text-sm text-muted-foreground max-w-lg mx-auto">
              Hear from wholesale suppliers who have grown their business with us.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3 max-w-5xl mx-auto">
            {testimonials.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex flex-col rounded-[32px] bg-background border border-border p-8 shadow-sm"
              >
                <div className="flex gap-0.5 mb-6 text-amber-400 text-sm">{"★★★★★"}</div>
                <p className="text-sm leading-relaxed text-foreground font-medium mb-8 flex-1 italic">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="flex items-center gap-4 mt-auto">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 font-bold text-primary text-sm">
                    {t.avatar}
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm font-bold text-foreground">{t.name}</span>
                    <span className="text-xs text-muted-foreground">{t.role}</span>
                    <span className="text-xs text-primary font-medium">{t.city}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-background py-24 border-t border-border">
        <div className="container-ismart max-w-3xl">
          <div className="mb-10 text-center">
            <h2 className="font-heading text-3xl font-bold text-foreground">Vendor FAQs</h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="rounded-[24px] border border-border bg-card overflow-hidden shadow-sm">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="flex w-full items-center justify-between px-6 py-5 text-left"
                >
                  <span className="font-heading text-sm font-bold text-foreground pr-4">{faq.q}</span>
                  {openFaq === i ? (
                    <ChevronUp className="h-4 w-4 shrink-0 text-primary" />
                  ) : (
                    <ChevronDown className="h-4 w-4 shrink-0 text-muted-foreground" />
                  )}
                </button>
                {openFaq === i && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="px-6 pb-6 text-sm text-muted-foreground leading-relaxed"
                  >
                    {faq.a}
                  </motion.div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-primary py-20">
        <div className="container-ismart text-center max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-heading text-3xl font-extrabold text-primary-foreground md:text-4xl">
              Ready to Grow Your Wholesale Business?
            </h2>
            <p className="mt-4 text-primary-foreground/80 text-base max-w-xl mx-auto">
              Join 500+ vendors already selling on Bazar Mela. Registration is free and takes less than 10 minutes.
            </p>
            <Link href="/sell">
              <button className="mt-10 flex mx-auto h-14 items-center justify-center gap-2 rounded-full bg-primary-foreground px-10 text-base font-bold text-primary shadow-xl transition-transform hover:-translate-y-1">
                Sell on Bazar Mela <ArrowRight className="h-5 w-5" />
              </button>
            </Link>
          </motion.div>
        </div>
      </section>
    </PageLayout>
  );
}
