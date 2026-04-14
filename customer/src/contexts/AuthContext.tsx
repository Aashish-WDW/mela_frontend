"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

interface AuthUser {
  phone: string;
}

interface AuthContextType {
  user: AuthUser | null;
  login: (phone: string, otp: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

const DUMMY_PHONE = "987654321";
const DUMMY_OTP = "123456";
const STORAGE_KEY = "bm_auth_user";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) setUser(JSON.parse(stored));
    } catch {
      // ignore
    }
  }, []);

  async function login(phone: string, otp: string): Promise<{ success: boolean; error?: string }> {
    // Simulate network delay
    await new Promise((r) => setTimeout(r, 800));

    const normalizedPhone = phone.replace(/\s+/g, "").replace(/^(\+91|91)/, "");

    if (normalizedPhone === DUMMY_PHONE && otp === DUMMY_OTP) {
      const authUser: AuthUser = { phone: normalizedPhone };
      setUser(authUser);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(authUser));
      return { success: true };
    }
    return { success: false, error: "Invalid phone number or OTP. Please try again." };
  }

  function logout() {
    setUser(null);
    localStorage.removeItem(STORAGE_KEY);
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
