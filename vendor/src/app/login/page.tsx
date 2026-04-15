"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Phone, ShieldCheck, ChevronLeft, Building2, Store, Truck, BarChart3 } from "lucide-react";

const carouselSlides = [
  {
    title: "Reach 50,000+ Retailers",
    desc: "Expand your wholesale business across Tier-1, Tier-2, and Tier-3 cities instantly.",
    icon: <Store className="h-12 w-12 text-primary" />,
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2070&auto=format&fit=crop"
  },
  {
    title: "Next-Day Settlements",
    desc: "Enjoy guaranteed T+1 payments directly to your bank account. No more chasing buyers.",
    icon: <BarChart3 className="h-12 w-12 text-primary" />,
    image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?q=80&w=2070&auto=format&fit=crop"
  },
  {
    title: "Pan-India Logistics",
    desc: "We handle the pickup and delivery. Just pack your orders and focus on sourcing.",
    icon: <Truck className="h-12 w-12 text-primary" />,
    image: "https://images.unsplash.com/photo-1519003722824-194d4455a60c?q=80&w=2075&auto=format&fit=crop"
  }
];

import { useAuth } from "@/contexts/AuthContext";

export default function VendorLoginPage() {
  const router = useRouter();
  const { login } = useAuth();
  const [step, setStep] = useState<"phone" | "otp">("phone");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);

  const otpRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setSelectedIndex((prev) => (prev + 1) % carouselSlides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  function handlePhoneSubmit(e: React.FormEvent) {
    e.preventDefault();
    const normalized = phone.replace(/\s+/g, "").replace(/^(\+91|91)/, "");
    if (normalized.length !== 10) {
      setError("Please enter a valid 10-digit phone number.");
      return;
    }
    setError("");
    setStep("otp");
  }

  function handleOtpChange(value: string, index: number) {
    if (!/^\d?$/.test(value)) return;
    const next = [...otp];
    next[index] = value;
    setOtp(next);
    setError("");
    if (value && index < 5) {
      otpRefs.current[index + 1]?.focus();
    }
  }

  function handleOtpKeyDown(e: React.KeyboardEvent, index: number) {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }
  }

  async function handleOtpSubmit(e: React.FormEvent) {
    e.preventDefault();
    const code = otp.join("");
    if (code.length < 6) {
      setError("Please enter the complete 6-digit code.");
      return;
    }

    setLoading(true);
    setError("");
    
    const result = await login(phone, code);
    
    setLoading(false);
    
    if (result.success) {
      router.push("/vendor");
    } else {
      setError(result.error || "Login failed");
      setOtp(["", "", "", "", "", ""]);
      otpRefs.current[0]?.focus();
    }
  }

  return (
    <div className="min-h-screen flex flex-col md:flex-row w-full overflow-hidden bg-white">
      {/* Left: Form */}
      <section className="flex-1 flex items-center justify-center p-8 lg:p-12 bg-primary">
        <div className="w-full max-w-[400px]">
          <div className="flex flex-col gap-10">
            {/* Logo */}
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => router.push("/")}>
              <img src="/logo.png" alt="Bazar Mela Logo" className="h-16 w-auto object-contain" />
            </div>

            <AnimatePresence mode="wait">
              {step === "phone" ? (
                <motion.div
                  key="phone-step"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="flex flex-col gap-8"
                >
                  <div>
                    <h1 className="text-4xl font-black text-white tracking-tight">Vendor Login</h1>
                    <p className="text-white/80 font-medium mt-2">
                      Access your wholesale dashboard instantly.
                    </p>
                  </div>

                  <form onSubmit={handlePhoneSubmit} className="flex flex-col gap-5">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-white/70 ml-1">
                        Registered Phone Number
                      </label>
                      <div className="flex h-14 rounded-2xl border border-white/10 bg-white/10 transition-all focus-within:border-white/30 focus-within:bg-white/20 focus-within:ring-4 focus-within:ring-white/5 overflow-hidden">
                        <span className="flex items-center gap-1.5 pl-5 pr-3 text-sm font-bold text-white/60 border-r border-white/10">
                          +91
                        </span>
                        <input
                          type="tel"
                          value={phone}
                          onChange={(e) => { setPhone(e.target.value); setError(""); }}
                          placeholder="9876543210"
                          className="flex-1 bg-transparent text-sm px-4 focus:outline-none font-bold text-white placeholder:text-white/30"
                          autoFocus
                        />
                      </div>
                    </div>

                    <AnimatePresence>
                      {error && (
                        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-xs font-bold text-red-500 bg-red-50 p-3 rounded-xl">
                          {error}
                        </motion.p>
                      )}
                    </AnimatePresence>

                    <button
                      type="submit"
                      className="w-full h-14 flex items-center justify-center gap-2 rounded-2xl bg-white font-black text-[10px] uppercase tracking-widest text-primary shadow-xl shadow-black/10 hover:scale-[1.02] active:scale-[0.98] transition-all"
                    >
                      Receive OTP <ArrowRight className="h-4 w-4" />
                    </button>
                  </form>

                  <div className="flex flex-col gap-4 text-center">
                    <div className="h-[1px] w-full bg-white/10 relative">
                      <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary px-3 text-[10px] font-black text-white/50 uppercase">Or</span>
                    </div>
                      <p className="text-xs font-medium text-white/70">
                        Not selling on Bazar Mela yet?{" "}
                        <button
                          onClick={() => router.push("/signup")}
                          className="text-white font-black hover:underline underline-offset-4"
                        >
                          Get Started
                        </button>
                      </p>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="otp-step"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="flex flex-col gap-8"
                >
                  <div className="flex flex-col gap-4">
                    <button
                      onClick={() => setStep("phone")}
                      className="flex items-center gap-2 text-white/70 text-[10px] font-black uppercase tracking-widest hover:text-white transition-all w-fit"
                    >
                      <ChevronLeft className="h-4 w-4" /> Change Number
                    </button>
                    <div>
                      <h1 className="text-4xl font-black text-white tracking-tight">Verify Identity</h1>
                      <p className="text-white/70 font-medium mt-1">
                        Enter the 6-digit code sent to <span className="text-white font-black">+91 {phone}</span>
                      </p>
                    </div>
                  </div>

                  <form onSubmit={handleOtpSubmit} className="flex flex-col gap-6">
                    <div className="flex items-center justify-between gap-2.5">
                      {otp.map((digit, i) => (
                        <input
                          key={i}
                          ref={(el) => { otpRefs.current[i] = el; }}
                          type="text"
                          maxLength={1}
                          value={digit}
                          onChange={(e) => handleOtpChange(e.target.value, i)}
                          onKeyDown={(e) => handleOtpKeyDown(e, i)}
                          className="w-full h-14 rounded-2xl border border-white/10 bg-white/10 text-center text-xl font-black text-white focus:outline-none focus:border-white/30 focus:bg-white/20 focus:ring-4 focus:ring-white/5 transition-all"
                        />
                      ))}
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full h-14 flex items-center justify-center gap-2 rounded-2xl bg-white font-black text-[10px] uppercase tracking-widest text-primary shadow-xl shadow-black/10 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-70"
                    >
                      {loading ? "Verifying..." : "Secure Login"} <ShieldCheck className="h-4 w-4" />
                    </button>
                  </form>

                  <p className="text-center text-[10px] font-black uppercase tracking-widest text-white/50">
                    Didn&apos;t receive code? <span className="text-white cursor-pointer hover:underline">Resend OTP</span>
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Right: Carousel */}
      <section className="hidden lg:flex flex-[1.2] relative bg-secondary/40 overflow-hidden">
        <div className="absolute inset-0 z-0 text-white">
          <AnimatePresence initial={false}>
            <motion.div
              key={selectedIndex}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${carouselSlides[selectedIndex].image})` }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="relative z-10 flex flex-col justify-end p-20 w-full text-white">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedIndex}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-md"
            >
              <h2 className="text-5xl font-black tracking-tight leading-tight mb-4 drop-shadow-sm">
                {carouselSlides[selectedIndex].title}
              </h2>
              <p className="text-lg text-white/70 font-medium leading-relaxed">
                {carouselSlides[selectedIndex].desc}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* Dots */}
          <div className="flex gap-2.5 mt-16">
            {carouselSlides.map((_, i) => (
              <button
                key={i}
                onClick={() => setSelectedIndex(i)}
                className={`h-1.5 rounded-full transition-all duration-500 ${i === selectedIndex ? "w-10 bg-primary shadow-lg shadow-primary/50" : "w-1.5 bg-white/30"}`}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
