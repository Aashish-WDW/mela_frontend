"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Loader2, ChevronRight, ArrowLeft, ArrowRight, Building, Phone, Mail, MapPin, ShieldCheck, X } from "lucide-react";
import Select from "@/components/ui/Select";

interface FormData {
  businessName: string;
  category: string;
  experience: string;
  phone: string;
  email: string;
  city: string;
  gstin: string;
}

const CATEGORY_OPTIONS = [
  { value: "FMCG", label: "FMCG & Groceries" },
  { value: "Electronics", label: "Electronics" },
  { value: "Apparel", label: "Apparel & Textiles" },
  { value: "General", label: "General Merchandise" },
];

const EXPERIENCE_OPTIONS = [
  { value: "0-2", label: "0-2 Years" },
  { value: "2-5", label: "2-5 Years" },
  { value: "5-10", label: "5-10 Years" },
  { value: "10+", label: "10+ Years" },
];

const steps = [
  { id: 1, title: "Business Info", icon: <Building className="h-4 w-4" /> },
  { id: 2, title: "Contact Details", icon: <Phone className="h-4 w-4" /> },
  { id: 3, title: "Final Details", icon: <ShieldCheck className="h-4 w-4" /> },
];

export default function OnboardingForm({ onClose, isPage = false }: { onClose?: () => void; isPage?: boolean }) {
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    businessName: "",
    category: "",
    experience: "",
    phone: "",
    email: "",
    city: "",
    gstin: "",
  });

  const handleNext = () => setCurrentStep((prev) => Math.min(prev + 1, steps.length));
  const handleBack = () => setCurrentStep((prev) => Math.max(prev - 1, 1));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setIsSubmitting(false);
    setIsSuccess(true);
  };

  const updateFormData = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div className={isPage ? "w-full" : "fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"}>
      {!isPage && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        />
      )}

      <motion.div
        initial={isPage ? { opacity: 0, y: 10 } : { opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={isPage ? { opacity: 0, y: 10 } : { opacity: 0, scale: 0.95, y: 20 }}
        className={`relative w-full overflow-hidden transition-all ${
          isPage 
            ? "max-w-2xl mx-auto rounded-[40px] border border-black/5 bg-white/80 backdrop-blur-xl shadow-sm" 
            : "max-w-xl rounded-[32px] bg-white shadow-2xl shadow-black/20"
        }`}
      >
        {/* Header */}
        <div className={`flex items-center justify-between border-b border-black/5 p-6 sm:px-8 ${isPage ? "bg-primary/5" : "bg-secondary/30"}`}>
          <div>
            <h2 className="font-heading text-xl font-black text-foreground">Vendor Registration</h2>
            <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mt-1">Step {currentStep} of {steps.length}: {steps[currentStep-1].title}</p>
          </div>
          {!isPage && onClose && (
            <button
              onClick={onClose}
              className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-black/5 transition-colors"
            >
              <X className="h-5 w-5 text-muted-foreground" />
            </button>
          )}
        </div>

        {/* Progress Bar */}
        <div className="flex h-1 w-full bg-black/5">
          <motion.div
            initial={{ width: "33.33%" }}
            animate={{ width: `${(currentStep / steps.length) * 100}%` }}
            className="h-full bg-primary"
          />
        </div>

        <div className="p-8 sm:p-10">
          <AnimatePresence mode="wait">
            {!isSuccess ? (
              <motion.form
                key={currentStep}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                onSubmit={currentStep === steps.length ? handleSubmit : (e) => e.preventDefault()}
                className="space-y-6"
              >
                {currentStep === 1 && (
                  <div className="space-y-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Business Registered Name</label>
                      <div className="relative group">
                        <Building className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground group-focus-within:text-primary transition-colors" />
                        <input
                          type="text"
                          placeholder="e.g. Ramesh Trading Co."
                          value={formData.businessName}
                          onChange={(e) => updateFormData("businessName", e.target.value)}
                          className="h-12 w-full rounded-2xl border border-black/10 bg-secondary/20 pl-11 pr-4 text-sm font-medium outline-none focus:border-primary/30 focus:bg-white focus:ring-4 focus:ring-primary/5 transition-all"
                          required
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
                      <Select
                        label="Main Category"
                        value={formData.category}
                        onChange={(val) => updateFormData("category", val)}
                        options={CATEGORY_OPTIONS}
                        placeholder="Select Category"
                        required
                      />
                      <Select
                        label="Wholesale Experience"
                        value={formData.experience}
                        onChange={(val) => updateFormData("experience", val)}
                        options={EXPERIENCE_OPTIONS}
                        placeholder="Select Experience"
                        required
                      />
                    </div>
                  </div>
                )}

                {currentStep === 2 && (
                  <div className="space-y-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Contact Phone Number</label>
                      <div className="relative group">
                        <div className="absolute left-4 top-1/2 -translate-y-1/2 flex items-center gap-1.5 border-r border-black/10 pr-2">
                           <span className="text-xs font-black text-muted-foreground">+91</span>
                        </div>
                        <input
                          type="tel"
                          placeholder="9876543210"
                          value={formData.phone}
                          onChange={(e) => updateFormData("phone", e.target.value)}
                          className="h-12 w-full rounded-2xl border border-black/10 bg-secondary/20 pl-[4.5rem] pr-4 text-sm font-medium outline-none focus:border-primary/30 focus:bg-white focus:ring-4 focus:ring-primary/5 transition-all"
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Email Address</label>
                      <div className="relative group">
                        <Mail className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground group-focus-within:text-primary transition-colors" />
                        <input
                          type="email"
                          placeholder="business@example.com"
                          value={formData.email}
                          onChange={(e) => updateFormData("email", e.target.value)}
                          className="h-12 w-full rounded-2xl border border-black/10 bg-secondary/20 pl-11 pr-4 text-sm font-medium outline-none focus:border-primary/30 focus:bg-white focus:ring-4 focus:ring-primary/5 transition-all"
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Primary Distribution City</label>
                      <div className="relative group">
                        <MapPin className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground group-focus-within:text-primary transition-colors" />
                        <input
                          type="text"
                          placeholder="e.g. Bangalore"
                          value={formData.city}
                          onChange={(e) => updateFormData("city", e.target.value)}
                          className="h-12 w-full rounded-2xl border border-black/10 bg-secondary/20 pl-11 pr-4 text-sm font-medium outline-none focus:border-primary/30 focus:bg-white focus:ring-4 focus:ring-primary/5 transition-all"
                          required
                        />
                      </div>
                    </div>
                  </div>
                )}

                {currentStep === 3 && (
                  <div className="space-y-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">GSTIN Number</label>
                      <input
                        type="text"
                        placeholder="22AAAAA0000A1Z5"
                        value={formData.gstin}
                        onChange={(e) => updateFormData("gstin", e.target.value)}
                        className="h-12 w-full rounded-2xl border border-black/10 bg-secondary/20 px-4 text-sm font-medium outline-none focus:border-primary/30 focus:bg-white focus:ring-4 focus:ring-primary/5 transition-all"
                        required
                      />
                    </div>


                    <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 flex gap-3">
                      <ShieldCheck className="h-5 w-5 text-amber-600 shrink-0" />
                      <p className="text-[10px] font-bold text-amber-800 leading-relaxed uppercase tracking-wide">
                        By submitting, you agree to Bazar Mela&apos;s vendor terms. Our team will verify your details within 24 hours.
                      </p>
                    </div>
                  </div>
                )}

                <div className="flex items-center gap-3 pt-4">
                  {currentStep > 1 && (
                    <button
                      type="button"
                      onClick={handleBack}
                      className="flex h-14 items-center justify-center gap-2 rounded-2xl border border-black/5 bg-secondary/50 px-6 text-[10px] font-black uppercase tracking-widest text-foreground hover:bg-secondary transition-all"
                    >
                      <ArrowLeft className="h-4 w-4" /> Back
                    </button>
                  )}
                  {currentStep < steps.length ? (
                    <button
                      type="button"
                      onClick={handleNext}
                      className="flex-1 flex h-14 items-center justify-center gap-2 rounded-2xl bg-primary px-6 text-[10px] font-black uppercase tracking-widest text-white shadow-xl shadow-primary/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
                    >
                      Continue <ArrowRight className="h-4 w-4" />
                    </button>
                  ) : (
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="flex-1 flex h-14 items-center justify-center gap-2 rounded-2xl bg-primary px-6 text-[10px] font-black uppercase tracking-widest text-white shadow-xl shadow-primary/20 transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-70"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" /> Submitting...
                        </>
                      ) : (
                        <>
                          Submit Application <ChevronRight className="h-4 w-4" />
                        </>
                      )}
                    </button>
                  )}
                </div>
              </motion.form>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center py-10 text-center"
              >
                <div className="flex h-24 w-24 items-center justify-center rounded-full bg-green-100 text-green-600 mb-8 animate-bounce">
                  <CheckCircle2 className="h-12 w-12" />
                </div>
                <h3 className="font-heading text-3xl font-black text-foreground mb-4">Application Received!</h3>
                <p className="text-sm text-muted-foreground leading-relaxed max-w-xs mx-auto mb-10">
                  Thank you for your interest in joining Bazar Mela. Our onboarding team will call you at <span className="text-primary font-bold">+91 {formData.phone}</span> within 24 business hours.
                </p>
                <button
                  onClick={onClose}
                  className="flex h-14 w-full items-center justify-center gap-2 rounded-2xl bg-secondary text-[10px] font-black uppercase tracking-widest text-foreground hover:bg-black/5 transition-all"
                >
                  Return to Portal
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
