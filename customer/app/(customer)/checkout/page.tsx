"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, MapPin, Clock, CreditCard, Banknote, Truck, Zap, CheckCircle2, Shield } from "lucide-react";
import PageLayout from "@/components/layout/PageLayout";
import { products } from "@/data/dummy";

// Quantity represents PACKETS
const cartItems = [
  { product: products[0], quantity: 2 }, // Tata Salt
  { product: products[1], quantity: 2 }, // Amul Butter
  { product: products[3], quantity: 2 }, // Lay's
];

const deliverySlots = [
  { id: "s1", label: "6:00 AM - 9:00 AM", available: true },
  { id: "s2", label: "9:00 AM - 12:00 PM", available: true },
  { id: "s3", label: "12:00 PM - 3:00 PM", available: true },
  { id: "s4", label: "3:00 PM - 6:00 PM", available: false },
  { id: "s5", label: "6:00 PM - 9:00 PM", available: true },
];

export default function CheckoutPage() {
  const [step, setStep] = useState(1);
  const [deliveryType, setDeliveryType] = useState<"wholesale" | "express">("wholesale");
  const [selectedSlot, setSelectedSlot] = useState("s2");
  const [paymentMethod, setPaymentMethod] = useState<"online" | "cod">("online");
  const [address, setAddress] = useState({
    name: "Kumar General Store",
    line1: "Shop No. 12, Market Road",
    line2: "Ameerpet, Hyderabad",
    pincode: "500016",
    phone: "9876543210",
  });

  const subtotal = cartItems.reduce((acc, item) => acc + (item.product.bulkPrice * item.product.moq * item.quantity), 0);
  const gst = cartItems.reduce((acc, item) => acc + (item.product.bulkPrice * item.product.moq * item.quantity * item.product.gstRate) / 100, 0);
  const deliveryFee = subtotal > 5000 ? 0 : deliveryType === "express" ? 99 : 49;
  const total = subtotal + gst + deliveryFee;

  return (
    <PageLayout>
      <div className="container-ismart py-6">
        {/* Header */}
        <div className="mb-6 flex items-center gap-3">
          <Link href="/cart" className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground hover:text-foreground hover:border-foreground">
            <ArrowLeft className="h-4 w-4" />
          </Link>
          <h1 className="font-heading text-2xl font-bold text-foreground">Checkout</h1>
        </div>

        {/* Progress Steps */}
        <div className="mb-8 flex items-center justify-center gap-0">
          {[
            { num: 1, label: "Address" },
            { num: 2, label: "Delivery" },
            { num: 3, label: "Payment" },
            { num: 4, label: "Confirm" },
          ].map((s, i) => (
            <div key={s.num} className="flex items-center">
              <button
                onClick={() => s.num < step + 1 && setStep(s.num)}
                className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                  step === s.num ? "bg-primary text-primary-foreground" : step > s.num ? "bg-success/10 text-success" : "bg-secondary text-muted-foreground"
                }`}
              >
                {step > s.num ? <CheckCircle2 className="h-3 w-3" /> : <span>{s.num}</span>}
                <span className="hidden sm:inline">{s.label}</span>
              </button>
              {i < 3 && <div className={`mx-1 h-0.5 w-6 sm:w-10 ${step > s.num ? "bg-success" : "bg-border"}`} />}
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-6 lg:flex-row">
          {/* Left: Steps */}
          <div className="flex-1">
            {/* Step 1: Address */}
            {step === 1 && (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="rounded-xl border border-border bg-background p-6">
                <div className="flex items-center gap-2 mb-5">
                  <MapPin className="h-5 w-5 text-primary" />
                  <h2 className="font-heading text-lg font-bold text-foreground">Delivery Address</h2>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="mb-1 block text-xs font-medium text-foreground">Business Name</label>
                    <input value={address.name} onChange={(e) => setAddress({ ...address, name: e.target.value })} className="h-10 w-full rounded-lg border border-border bg-background px-3 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary" />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium text-foreground">Address Line 1</label>
                    <input value={address.line1} onChange={(e) => setAddress({ ...address, line1: e.target.value })} className="h-10 w-full rounded-lg border border-border bg-background px-3 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary" />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="mb-1 block text-xs font-medium text-foreground">Area / City</label>
                      <input value={address.line2} onChange={(e) => setAddress({ ...address, line2: e.target.value })} className="h-10 w-full rounded-lg border border-border bg-background px-3 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary" />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-medium text-foreground">Pincode</label>
                      <input value={address.pincode} onChange={(e) => setAddress({ ...address, pincode: e.target.value })} className="h-10 w-full rounded-lg border border-border bg-background px-3 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary" />
                    </div>
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium text-foreground">Phone Number</label>
                    <input value={address.phone} onChange={(e) => setAddress({ ...address, phone: e.target.value })} className="h-10 w-full rounded-lg border border-border bg-background px-3 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary" />
                  </div>
                </div>
                <button onClick={() => setStep(2)} className="mt-6 w-full rounded-xl bg-primary py-3 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.02]">
                  Continue to Delivery
                </button>
              </motion.div>
            )}

            {/* Step 2: Delivery */}
            {step === 2 && (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
                <div className="rounded-xl border border-border bg-background p-6">
                  <div className="flex items-center gap-2 mb-5">
                    <Truck className="h-5 w-5 text-primary" />
                    <h2 className="font-heading text-lg font-bold text-foreground">Delivery Type</h2>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      onClick={() => setDeliveryType("wholesale")}
                      className={`flex flex-col items-center gap-2 rounded-xl border-2 p-4 text-center transition-colors ${
                        deliveryType === "wholesale" ? "border-primary bg-primary/5" : "border-border hover:border-primary/40"
                      }`}
                    >
                      <Truck className={`h-6 w-6 ${deliveryType === "wholesale" ? "text-primary" : "text-muted-foreground"}`} />
                      <span className="text-sm font-semibold text-foreground">Wholesale</span>
                      <span className="text-xs text-muted-foreground">Next-day delivery</span>
                      <span className="text-xs font-medium text-success">{subtotal > 5000 ? "FREE" : "₹49"}</span>
                    </button>
                    <button
                      onClick={() => setDeliveryType("express")}
                      className={`flex flex-col items-center gap-2 rounded-xl border-2 p-4 text-center transition-colors ${
                        deliveryType === "express" ? "border-primary bg-primary/5" : "border-border hover:border-primary/40"
                      }`}
                    >
                      <Zap className={`h-6 w-6 ${deliveryType === "express" ? "text-primary" : "text-muted-foreground"}`} />
                      <span className="text-sm font-semibold text-foreground">Express</span>
                      <span className="text-xs text-muted-foreground">Same-day (2-4 hrs)</span>
                      <span className="text-xs font-medium text-foreground">₹99</span>
                    </button>
                  </div>
                </div>

                <div className="rounded-xl border border-border bg-background p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <Clock className="h-5 w-5 text-primary" />
                    <h2 className="font-heading text-base font-bold text-foreground">Select Time Slot</h2>
                  </div>
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                    {deliverySlots.map((slot) => (
                      <button
                        key={slot.id}
                        onClick={() => slot.available && setSelectedSlot(slot.id)}
                        disabled={!slot.available}
                        className={`rounded-lg border px-3 py-2.5 text-xs font-medium transition-colors ${
                          selectedSlot === slot.id ? "border-primary bg-primary/5 text-primary" : slot.available ? "border-border text-foreground hover:border-primary/40" : "border-border bg-secondary text-muted-foreground opacity-50 cursor-not-allowed"
                        }`}
                      >
                        {slot.label}
                        {!slot.available && <span className="block text-[10px] text-muted-foreground">Unavailable</span>}
                      </button>
                    ))}
                  </div>
                </div>

                <button onClick={() => setStep(3)} className="w-full rounded-xl bg-primary py-3 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.02]">
                  Continue to Payment
                </button>
              </motion.div>
            )}

            {/* Step 3: Payment */}
            {step === 3 && (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="rounded-xl border border-border bg-background p-6">
                <div className="flex items-center gap-2 mb-5">
                  <CreditCard className="h-5 w-5 text-primary" />
                  <h2 className="font-heading text-lg font-bold text-foreground">Payment Method</h2>
                </div>
                <div className="space-y-3">
                  <button
                    onClick={() => setPaymentMethod("online")}
                    className={`flex w-full items-center gap-4 rounded-xl border-2 p-4 text-left transition-colors ${
                      paymentMethod === "online" ? "border-primary bg-primary/5" : "border-border hover:border-primary/40"
                    }`}
                  >
                    <CreditCard className={`h-5 w-5 ${paymentMethod === "online" ? "text-primary" : "text-muted-foreground"}`} />
                    <div>
                      <p className="text-sm font-semibold text-foreground">Pay Online</p>
                      <p className="text-xs text-muted-foreground">UPI / Credit Card / Debit Card / Net Banking (Razorpay)</p>
                    </div>
                  </button>
                  <button
                    onClick={() => setPaymentMethod("cod")}
                    className={`flex w-full items-center gap-4 rounded-xl border-2 p-4 text-left transition-colors ${
                      paymentMethod === "cod" ? "border-primary bg-primary/5" : "border-border hover:border-primary/40"
                    }`}
                  >
                    <Banknote className={`h-5 w-5 ${paymentMethod === "cod" ? "text-primary" : "text-muted-foreground"}`} />
                    <div>
                      <p className="text-sm font-semibold text-foreground">Cash on Delivery</p>
                      <p className="text-xs text-muted-foreground">Pay when your order arrives</p>
                    </div>
                  </button>
                </div>
                <button onClick={() => setStep(4)} className="mt-6 w-full rounded-xl bg-primary py-3 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.02]">
                  Review Order
                </button>
              </motion.div>
            )}

            {/* Step 4: Confirm */}
            {step === 4 && (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
                <div className="rounded-xl border border-border bg-background p-5">
                  <h2 className="font-heading text-base font-bold text-foreground mb-3">Order Review</h2>

                  <div className="rounded-lg bg-card p-3 mb-3">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-medium text-muted-foreground">Deliver to</span>
                      <button onClick={() => setStep(1)} className="text-[11px] text-primary hover:underline">Change</button>
                    </div>
                    <p className="text-sm font-medium text-foreground">{address.name}</p>
                    <p className="text-xs text-muted-foreground">{address.line1}, {address.line2} - {address.pincode}</p>
                  </div>

                  <div className="rounded-lg bg-card p-3 mb-3">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-medium text-muted-foreground">Delivery</span>
                      <button onClick={() => setStep(2)} className="text-[11px] text-primary hover:underline">Change</button>
                    </div>
                    <p className="text-sm font-medium text-foreground capitalize">{deliveryType} Delivery</p>
                    <p className="text-xs text-muted-foreground">{deliverySlots.find(s => s.id === selectedSlot)?.label}</p>
                  </div>

                  <div className="rounded-lg bg-card p-3">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-medium text-muted-foreground">Payment</span>
                      <button onClick={() => setStep(3)} className="text-[11px] text-primary hover:underline">Change</button>
                    </div>
                    <p className="text-sm font-medium text-foreground">{paymentMethod === "online" ? "Pay Online (Razorpay)" : "Cash on Delivery"}</p>
                  </div>
                </div>

                <div className="rounded-xl border border-border bg-background p-5">
                  <h3 className="text-sm font-semibold text-foreground mb-3">Items ({cartItems.length})</h3>
                  <div className="space-y-2">
                    {cartItems.map((item) => {
                      const totalPieces = item.product.moq * item.quantity;
                      const itemTotal = item.product.bulkPrice * totalPieces;
                      return (
                        <div key={item.product.id} className="flex items-center gap-3 rounded-lg bg-card p-2.5">
                          <img src={item.product.image} alt="" className="h-10 w-10 rounded-lg object-contain" />
                          <div className="flex-1 min-w-0">
                            <p className="text-xs font-medium text-foreground truncate">{item.product.title}</p>
                            <p className="text-[10px] text-muted-foreground font-semibold">
                              {item.quantity} Packets ({item.product.moq} units/ea)
                            </p>
                          </div>
                          <span className="text-sm font-bold text-foreground shrink-0">₹{itemTotal.toLocaleString()}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <button className="w-full rounded-xl bg-primary py-3.5 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.02]">
                  {paymentMethod === "online" ? "Pay ₹" + Math.round(total).toLocaleString() : "Place Order — ₹" + Math.round(total).toLocaleString()}
                </button>
              </motion.div>
            )}
          </div>

          {/* Right: Order Summary */}
          <div className="w-full lg:w-80">
            <div className="sticky top-20 rounded-xl border border-border bg-background p-5">
              <h2 className="font-heading text-base font-bold text-foreground mb-4">Order Summary</h2>
              <div className="space-y-3 text-sm">
                {cartItems.map((item) => {
                   const totalPieces = item.product.moq * item.quantity;
                   const itemTotal = item.product.bulkPrice * totalPieces;
                   return (
                    <div key={item.product.id} className="flex justify-between text-xs text-muted-foreground items-start">
                      <div className="flex flex-col">
                        <span className="truncate max-w-[150px] font-medium">{item.product.title}</span>
                        <span className="text-[10px] opacity-70">{item.quantity} Packets</span>
                      </div>
                      <span className="font-bold text-foreground">₹{itemTotal.toLocaleString()}</span>
                    </div>
                  );
                })}
                <div className="border-t border-border pt-3 space-y-2">
                  <div className="flex justify-between text-muted-foreground text-xs font-medium"><span>Subtotal</span><span>₹{subtotal.toLocaleString()}</span></div>
                  <div className="flex justify-between text-muted-foreground text-xs font-medium"><span>GST</span><span>₹{Math.round(gst).toLocaleString()}</span></div>
                  <div className="flex justify-between text-muted-foreground text-xs font-medium">
                    <span>Delivery ({deliveryType})</span>
                    <span>{deliveryFee === 0 ? <span className="text-success font-black text-[10px] uppercase">FREE</span> : `₹${deliveryFee}`}</span>
                  </div>
                </div>
                <div className="border-t border-border pt-3 flex justify-between font-black text-foreground text-lg">
                  <span className="font-heading">Total</span><span>₹{Math.round(total).toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
