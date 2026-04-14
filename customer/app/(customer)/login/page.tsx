"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Phone, ShieldCheck, ChevronLeft } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import useEmblaCarousel from "embla-carousel-react";

const carouselSlides = [
  { src: "/sourcing.png" },
  {
    src: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop",
  },
  { src: "/delivery.png" },
];

export default function LoginPage() {
  const router = useRouter();
  const { user, login } = useAuth();

  const [step, setStep] = useState<"phone" | "otp">("phone");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [otpSent, setOtpSent] = useState(false);

  const otpRefs = useRef<(HTMLInputElement | null)[]>([]);

  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, duration: 60, watchDrag: false });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    const interval = setInterval(() => emblaApi.scrollNext(), 5000);
    return () => {
      emblaApi.off("select", onSelect);
      clearInterval(interval);
    };
  }, [emblaApi, onSelect]);

  // Redirect if already logged in
  useEffect(() => {
    if (user) router.replace("/");
  }, [user, router]);

  function handlePhoneSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    const normalized = phone.replace(/\s+/g, "").replace(/^(\+91|91)/, "");
    if (normalized.length !== 9 && normalized.length !== 10) {
      setError("Please enter a valid 10-digit phone number.");
      return;
    }
    setOtpSent(true);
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
    setError("");
    const code = otp.join("");
    if (code.length < 6) {
      setError("Please enter the complete 6-digit OTP.");
      return;
    }
    setLoading(true);
    const result = await login(phone.replace(/\s+/g, "").replace(/^(\+91|91)/, ""), code);
    setLoading(false);
    if (result.success) {
      router.replace("/");
    } else {
      setError(result.error ?? "Something went wrong.");
      setOtp(["", "", "", "", "", ""]);
      otpRefs.current[0]?.focus();
    }
  }

  return (
    <div className="min-h-[100dvh] flex flex-col md:flex-row w-full overflow-hidden">
      {/* Left: Form */}
      <section className="flex-1 flex items-center justify-center bg-primary overflow-y-auto">
        <div className="w-full max-w-sm px-6 py-12">
          <div className="flex flex-col gap-8">
            {/* Logo */}
            <img src="/logo.png" alt="Bazar Mela" className="h-12 w-auto object-contain self-start" />

            <AnimatePresence mode="wait">
              {step === "phone" ? (
                <motion.div
                  key="phone-step"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.25 }}
                  className="flex flex-col gap-6"
                >
                  <div>
                    <h1 className="text-4xl font-black leading-tight text-white">Sign In</h1>
                    <p className="text-white/70 text-sm font-medium mt-1">
                      Enter your phone number to receive an OTP.
                    </p>
                  </div>

                  <form onSubmit={handlePhoneSubmit} className="flex flex-col gap-4">
                    <div>
                      <label className="text-xs font-bold uppercase tracking-wider text-white/70 mb-1.5 block">
                        Phone Number
                      </label>
                      <div className="flex h-12 rounded-2xl border border-white/20 bg-white/10 backdrop-blur-md transition-all focus-within:border-white/50 focus-within:bg-white/20 overflow-hidden">
                        <span className="flex items-center gap-1.5 pl-4 pr-2 text-sm font-bold text-white/70 shrink-0 border-r border-white/15">
                          <Phone className="h-4 w-4" />
                          +91
                        </span>
                        <input
                          type="tel"
                          value={phone}
                          onChange={(e) => { setPhone(e.target.value); setError(""); }}
                          placeholder="98765 43210"
                          maxLength={13}
                          className="flex-1 bg-transparent text-sm px-3 focus:outline-none text-white placeholder:text-white/30 min-w-0"
                          autoFocus
                        />
                      </div>
                    </div>

                    <AnimatePresence>
                      {error && (
                        <motion.p
                          initial={{ opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          className="text-xs font-semibold text-white/90 bg-white/10 rounded-xl px-4 py-2.5"
                        >
                          {error}
                        </motion.p>
                      )}
                    </AnimatePresence>

                    <button
                      type="submit"
                      className="w-full flex items-center justify-center gap-2 rounded-xl bg-white py-3.5 font-black text-primary shadow-2xl shadow-black/10 hover:scale-[1.02] active:scale-[0.98] transition-all"
                    >
                      Send OTP <ArrowRight className="h-4 w-4" />
                    </button>
                  </form>

                  <p className="text-center text-xs font-medium text-white/60">
                    New vendor?{" "}
                    <span
                      onClick={() => router.push("/signup")}
                      className="text-white font-bold hover:underline underline-offset-4 cursor-pointer"
                    >
                      Register here
                    </span>
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  key="otp-step"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.25 }}
                  className="flex flex-col gap-6"
                >
                  {/* Back + Heading */}
                  <div className="flex flex-col gap-3">
                    <button
                      onClick={() => { setStep("phone"); setError(""); setOtp(["","","","","",""]); }}
                      className="flex items-center gap-1.5 text-white/60 hover:text-white text-xs font-semibold transition-colors w-fit"
                    >
                      <ChevronLeft className="h-3.5 w-3.5" /> Change number
                    </button>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <ShieldCheck className="h-5 w-5 text-white/80" />
                        <h1 className="text-3xl font-black leading-tight text-white">Enter OTP</h1>
                      </div>
                      <p className="text-white/70 text-sm font-medium">
                        Sent to <span className="text-white font-bold">+91 {phone}</span>
                      </p>
                    </div>
                  </div>

                  <form onSubmit={handleOtpSubmit} className="flex flex-col gap-4">
                    {/* OTP Boxes */}
                    <div className="flex items-center justify-between gap-2">
                      {otp.map((digit, i) => (
                        <input
                          key={i}
                          ref={(el) => { otpRefs.current[i] = el; }}
                          type="text"
                          inputMode="numeric"
                          maxLength={1}
                          value={digit}
                          onChange={(e) => handleOtpChange(e.target.value, i)}
                          onKeyDown={(e) => handleOtpKeyDown(e, i)}
                          className="w-12 h-12 shrink-0 rounded-xl border border-white/20 bg-white/10 text-center text-xl font-black text-white focus:outline-none focus:border-white focus:bg-white/25 transition-all caret-white"
                        />
                      ))}
                    </div>

                    <AnimatePresence>
                      {error && (
                        <motion.p
                          initial={{ opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          className="text-xs font-semibold text-white/90 bg-white/10 rounded-xl px-4 py-2.5"
                        >
                          {error}
                        </motion.p>
                      )}
                    </AnimatePresence>

                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full flex items-center justify-center gap-2 rounded-xl bg-white py-3.5 font-black text-primary shadow-2xl shadow-black/10 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-60 disabled:pointer-events-none"
                    >
                      {loading ? (
                        <>
                          <span className="h-4 w-4 animate-spin rounded-full border-2 border-primary/30 border-t-primary" />
                          Verifying…
                        </>
                      ) : (
                        <>Verify & Sign In <ArrowRight className="h-4 w-4" /></>
                      )}
                    </button>

                    <p className="text-center text-xs text-white/60">
                      Didn&apos;t receive it?{" "}
                      <span
                        onClick={() => { setOtp(["","","","","",""]); setError(""); otpRefs.current[0]?.focus(); }}
                        className="text-white font-bold hover:underline underline-offset-4 cursor-pointer"
                      >
                        Resend OTP
                      </span>
                    </p>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Right: Carousel */}
      <section className="hidden md:flex flex-[1.4] relative bg-secondary/30 overflow-hidden">
        <div className="embla h-full w-full" ref={emblaRef}>
          <div className="embla__container h-full flex">
            {carouselSlides.map((slide, i) => (
              <div key={i} className="embla__slide flex-[0_0_100%] h-full">
                <div
                  className="w-full h-full bg-cover bg-center"
                  style={{ backgroundImage: `url(${slide.src})` }}
                />
              </div>
            ))}
          </div>
        </div>
        {/* Dots */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
          {carouselSlides.map((_, i) => (
            <div
              key={i}
              className={`h-1.5 rounded-full transition-all duration-300 ${i === selectedIndex ? "w-6 bg-white" : "w-1.5 bg-white/40"}`}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
