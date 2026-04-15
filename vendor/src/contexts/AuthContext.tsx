"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

interface VendorUser {
  phone: string;
  name?: string;
}

interface AuthContextType {
  vendor: VendorUser | null;
  loading: boolean;
  login: (phone: string, otp: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

const DUMMY_PHONE = "9876543210";
const DUMMY_OTP = "123456";
const STORAGE_KEY = "bm_vendor_auth";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [vendor, setVendor] = useState<VendorUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        setVendor(JSON.parse(stored));
      }
    } catch (e) {
      console.error("Failed to load vendor session", e);
    } finally {
      setLoading(false);
    }
  }, []);

  async function login(phone: string, otp: string): Promise<{ success: boolean; error?: string }> {
    // Simulate network delay
    await new Promise((r) => setTimeout(r, 1200));

    const normalizedPhone = phone.replace(/\s+/g, "").replace(/^(\+91|91)/, "");

    if (normalizedPhone === DUMMY_PHONE && otp === DUMMY_OTP) {
      const vendorUser: VendorUser = { 
        phone: normalizedPhone,
        name: "Ramesh Trading Co." // Dummy name
      };
      setVendor(vendorUser);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(vendorUser));
      return { success: true };
    }
    
    return { 
      success: false, 
      error: "Invalid phone number or OTP. Use 9876543210 and 123456." 
    };
  }

  function logout() {
    setVendor(null);
    localStorage.removeItem(STORAGE_KEY);
  }

  return (
    <AuthContext.Provider value={{ vendor, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
