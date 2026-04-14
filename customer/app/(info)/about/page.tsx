"use client";

import { motion } from "framer-motion";
import { 
  Users, 
  Target, 
  ShieldCheck, 
  ChevronRight, 
  Rocket, 
  Globe, 
  Handshake, 
  TrendingUp 
} from "lucide-react";
import Link from "next/link";
import PageLayout from "@/components/layout/PageLayout";

const AboutPage = () => {
  return (
    <PageLayout>
      <div className="bg-secondary/30 border-b border-black/5">
        <div className="container-ismart py-16">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-primary mb-4">
              <span className="h-px w-8 bg-primary" /> Our Story
            </div>
            <h1 className="font-heading text-4xl font-black text-foreground md:text-6xl leading-tight">
              Empowering India's <br />
              <span className="text-primary italic">Retail Revolution.</span>
            </h1>
            <p className="mt-8 text-lg font-medium text-muted-foreground leading-relaxed">
              Bazar Mela is more than just a marketplace. We're a technology partner for thousands of small and medium-sized businesses across Bharat, bridging the gap between quality sourcing and efficient supply chains.
            </p>
          </div>
        </div>
      </div>

      {/* Mission & Vision */}
      <div className="container-ismart py-20">
        <div className="grid gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col gap-8 rounded-[40px] bg-white p-10 shadow-2xl border border-black/5"
          >
            <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-primary shadow-xl shadow-primary/20">
              <Target className="h-8 w-8 text-white" />
            </div>
            <div>
              <h2 className="font-heading text-3xl font-black text-foreground">Our Mission</h2>
              <p className="mt-4 text-base text-muted-foreground leading-relaxed">
                To democratize wholesale commerce by providing every shopkeeper in India with direct access to manufacturers, transparent pricing, and world-class logistics—leveling the playing field for traditional retail.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col gap-8 rounded-[40px] bg-secondary/30 p-10 shadow-sm border border-black/5"
          >
            <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-white shadow-xl">
              <Globe className="h-8 w-8 text-primary" />
            </div>
            <div>
              <h2 className="font-heading text-3xl font-black text-foreground">Our Vision</h2>
              <p className="mt-4 text-base text-muted-foreground leading-relaxed">
                To build the backbone of India's supply chain, powering millions of micro-entrepreneurs through advanced technology, sustainable logistics, and a commitment to trust and transparency.
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-primary py-20 relative overflow-hidden">
        <div className="container-ismart grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: "Verified Vendors", value: "2,500+", icon: <Handshake className="h-5 w-5" /> },
            { label: "Cities Reached", value: "120+", icon: <Globe className="h-5 w-5" /> },
            { label: "Annual GMV", value: "₹500Cr+", icon: <TrendingUp className="h-5 w-5" /> },
            { label: "Active Retailers", value: "75,000+", icon: <Users className="h-5 w-5" /> },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex flex-col items-center text-center gap-4"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-white backdrop-blur-md">
                {stat.icon}
              </div>
              <div>
                <p className="text-4xl font-black text-white">{stat.value}</p>
                <p className="text-[10px] font-bold text-white/50 uppercase tracking-[0.2em] mt-2">{stat.label}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Revenue Section from previous repo logic */}
      <div className="container-ismart py-20">
        <div className="max-w-4xl mx-auto rounded-[40px] border border-black/5 bg-white p-12 shadow-2xl">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl font-black text-foreground">Our Sustainable Business Model</h2>
            <p className="mt-4 text-muted-foreground font-medium">Building a profitable technology-first ecosystem that grows with our partners.</p>
          </div>
          
          <div className="grid gap-6 sm:grid-cols-2">
             {[
              { title: "Platform Commission", desc: "Percentage fee on each completed wholesale order ensuring shared success.", icon: <Rocket className="h-4 w-4" /> },
              { title: "Vendor Subscription", desc: "Subscription-based premium features for established manufacturing partners.", icon: <Award className="h-4 w-4" /> },
              { title: "Delivery Efficiency", desc: "Optimizing logistics routes to provide best-in-class shipping rates.", icon: <ShieldCheck className="h-4 w-4" /> },
              { title: "Business Insights", desc: "Premium analytics tools for vendors to track market trends and demand.", icon: <TrendingUp className="h-4 w-4" /> },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex items-start gap-5 p-6 rounded-3xl border border-black/5 hover:bg-secondary/20 transition-colors"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/5 text-primary">
                  {item.icon}
                </div>
                <div>
                  <h3 className="text-sm font-black uppercase tracking-wider text-foreground">{item.title}</h3>
                  <p className="mt-2 text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="container-ismart pb-20">
        <div className="rounded-[40px] bg-secondary p-12 text-center border border-black/5 shadow-inner">
           <h2 className="font-heading text-2xl font-black text-foreground">Ready to join the revolution?</h2>
           <p className="mt-4 text-muted-foreground font-medium mb-10">Whether you're a manufacturer or a shopkeeper, we have a place for you.</p>
           <div className="flex flex-wrap justify-center gap-4">
             <Link href="/sell">
                <button className="h-14 px-10 rounded-2xl bg-primary text-white text-xs font-black uppercase tracking-widest shadow-xl shadow-primary/20 transition-all hover:scale-105">
                  Become a Seller
                </button>
             </Link>
             <Link href="/login">
                <button className="h-14 px-10 rounded-2xl bg-white text-foreground text-xs font-black uppercase tracking-widest border border-black/5 shadow-sm transition-all hover:scale-105">
                  Register as Buyer
                </button>
             </Link>
           </div>
        </div>
      </div>
    </PageLayout>
  );
};

export default AboutPage;
