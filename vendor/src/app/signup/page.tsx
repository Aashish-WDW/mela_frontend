"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ChevronLeft } from "lucide-react";
import OnboardingForm from "@/components/onboarding/OnboardingForm";

export default function VendorSignupPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-secondary/20 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Back Navigation */}
        <motion.div 
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-10"
        >
          <button
            onClick={() => router.push("/login")}
            className="group flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-muted-foreground hover:text-primary transition-all"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-full border border-black/5 bg-white shadow-sm group-hover:border-primary/20 group-hover:shadow-primary/5 transition-all">
              <ChevronLeft className="h-4 w-4" />
            </div>
            Back to Login
          </button>
        </motion.div>

        {/* Heading Section */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-[10px] font-black uppercase tracking-widest text-primary mb-6 border border-primary/20"
          >
            Sell on Bazar Mela
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl font-black text-foreground tracking-tight mb-4"
          >
            Join World&apos;s Smartest <br /> <span className="text-primary">Wholesale Network</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-base text-muted-foreground font-medium max-w-xl mx-auto leading-relaxed"
          >
            Start selling to 50,000+ verified retailers. Our onboarding team is ready to help you grow your business.
          </motion.p>
        </div>

        {/* The Form */}
        <div className="relative">
          <div className="absolute -top-24 -left-24 h-64 w-64 rounded-full bg-primary/5 blur-3xl" />
          <div className="absolute -bottom-24 -right-24 h-64 w-64 rounded-full bg-amber-500/5 blur-3xl" />
          
          <OnboardingForm isPage={true} />
        </div>

        {/* Footer info */}
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-12 text-center text-xs font-medium text-muted-foreground"
        >
          Already have an account?{" "}
          <button onClick={() => router.push("/login")} className="text-primary font-black hover:underline underline-offset-4">
            Sign In here
          </button>
        </motion.p>
      </div>
    </div>
  );
}
