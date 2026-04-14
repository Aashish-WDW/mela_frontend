"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { SignUpPage, SignUpStep } from "@/components/auth/sign-up";

const carouselSteps: SignUpStep[] = [
  { imageSrc: "/sourcing.png" },
  { imageSrc: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop" },
  { imageSrc: "/delivery.png" },
];

export default function Register() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleSignUp = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    // Simulate registration delay, then redirect to login
    await new Promise((r) => setTimeout(r, 900));
    setLoading(false);
    router.push("/login");
  };

  const handleGoogleSignUp = async () => {
    setLoading(true);
    // Simulate Google OAuth delay, then redirect to home
    await new Promise((r) => setTimeout(r, 800));
    setLoading(false);
    router.push("/");
  };

  const handleLoginRedirect = () => {
    router.push("/login");
  };

  return (
    <main className="min-h-screen bg-background">
      <SignUpPage
        steps={carouselSteps}
        onSignUp={handleSignUp}
        onGoogleSignUp={handleGoogleSignUp}
        onLoginClick={handleLoginRedirect}
      />
    </main>
  );
}
