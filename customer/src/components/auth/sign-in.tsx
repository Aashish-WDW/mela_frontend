import React, { useState, useEffect, useCallback } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import useEmblaCarousel from 'embla-carousel-react';

// --- HELPER COMPONENTS (ICONS) ---

const GoogleIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 48 48">
    <path fill="#FFC107" d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8-6.627 0-12-5.373-12-12s12-5.373 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-2.641-.21-5.236-.611-7.743z" />
    <path fill="#FF3D00" d="M6.306 14.691l6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 16.318 4 9.656 8.337 6.306 14.691z" />
    <path fill="#4CAF50" d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238C29.211 35.091 26.715 36 24 36c-5.202 0-9.619-3.317-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z" />
    <path fill="#1976D2" d="M43.611 20.083H42V20H24v8h11.303c-.792 2.237-2.231 4.166-4.087 5.571l6.19 5.238C42.022 35.026 44 30.038 44 24c0-2.641-.21-5.236-.611-7.743z" />
  </svg>
);


// --- TYPE DEFINITIONS ---

export interface SignInStep {
  imageSrc: string;
  title: string;
  description: string;
}

interface SignInPageProps {
  title?: React.ReactNode;
  description?: React.ReactNode;
  steps?: SignInStep[];
  onSignIn?: (event: React.FormEvent<HTMLFormElement>) => void;
  onGoogleSignIn?: () => void;
  onResetPassword?: () => void;
  onCreateAccount?: () => void;
}

// --- SUB-COMPONENTS ---

const GlassInputWrapper = ({ children }: { children: React.ReactNode }) => (
  <div className="rounded-2xl border border-white/20 bg-white/10 backdrop-blur-md transition-all focus-within:border-white/50 focus-within:bg-white/20">
    {children}
  </div>
);

// --- MAIN COMPONENT ---

export const SignInPage: React.FC<SignInPageProps> = ({
  title = <span className="font-heading font-black text-white tracking-tight">Sign In</span>,
  description = "Access your shopkeeper portal and manage your wholesale orders seamlessly.",
  steps = [],
  onSignIn,
  onGoogleSignIn,
  onResetPassword,
  onCreateAccount,
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    duration: 60,
    watchDrag: false // Disable direct dragging for pure automatic experience
  });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on('select', onSelect);

    const interval = setInterval(() => {
      emblaApi.scrollNext();
    }, 5000);

    return () => {
      emblaApi.off('select', onSelect);
      clearInterval(interval);
    };
  }, [emblaApi, onSelect]);

  return (
    <div className="h-[100dvh] flex flex-col md:flex-row font-body w-[100dvw] overflow-hidden">
      {/* Left column: sign-in form */}
      <section className="flex-1 flex items-center justify-center p-6 bg-primary overflow-hidden">
        <div className="w-full max-w-sm">
          <div className="flex flex-col gap-4">
            <div className="space-y-4">
              <div className="animate-element animate-delay-75 inline-block">
                <img src="/logo.png" alt="Bazar Mela" className="h-14 w-auto object-contain" />
              </div>
              <div className="space-y-1">
                <h1 className="animate-element animate-delay-100 text-4xl font-black leading-tight text-white">{title}</h1>
                <p className="animate-element animate-delay-200 text-white/80 text-sm font-medium">{description}</p>
              </div>
            </div>

            <form className="space-y-4" onSubmit={onSignIn}>
              <div className="animate-element animate-delay-300">
                <label className="text-xs font-bold uppercase tracking-wider text-white/70 mb-1.5 block ml-1">Email Address</label>
                <GlassInputWrapper>
                  <input name="email" type="email" placeholder="shop@example.com" className="w-full bg-transparent text-sm p-3.5 rounded-xl focus:outline-none text-white placeholder:text-white/40" />
                </GlassInputWrapper>
              </div>

              <div className="animate-element animate-delay-400">
                <label className="text-xs font-bold uppercase tracking-wider text-white/70 mb-1.5 block ml-1">Password</label>
                <GlassInputWrapper>
                  <div className="relative">
                    <input name="password" type={showPassword ? 'text' : 'password'} placeholder="••••••••" className="w-full bg-transparent text-sm p-3.5 pr-12 rounded-xl focus:outline-none text-white placeholder:text-white/40" />
                    <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute inset-y-0 right-4 flex items-center text-white/60 hover:text-white transition-colors">
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </GlassInputWrapper>
              </div>

              <div className="animate-element animate-delay-500 flex items-center justify-between text-[11px] font-bold px-1">
                <label className="flex items-center gap-2 cursor-pointer group">
                  <input type="checkbox" name="rememberMe" className="accent-white w-3.5 h-3.5 rounded-full" />
                  <span className="text-white/70 group-hover:text-white">Remember me</span>
                </label>
                <a href="#" onClick={(e) => { e.preventDefault(); onResetPassword?.(); }} className="text-white hover:underline underline-offset-4 decoration-2">Forgot password?</a>
              </div>

              <button type="submit" className="animate-element animate-delay-600 w-full rounded-xl bg-white py-3.5 font-black text-primary shadow-2xl shadow-black/10 hover:scale-[1.02] active:scale-[0.98] transition-all">
                Sign In
              </button>
            </form>

            <div className="animate-element animate-delay-700 relative flex items-center justify-center">
              <span className="w-full border-t border-white/20"></span>
              <span className="px-4 text-[9px] font-bold uppercase tracking-widest text-white/50 bg-primary absolute">Or secure login with</span>
            </div>

            <button onClick={onGoogleSignIn} className="animate-element animate-delay-800 w-full flex items-center justify-center gap-2.5 border-2 border-white/20 rounded-xl py-3.5 font-bold text-white hover:bg-white/10 transition-all text-sm">
              <GoogleIcon />
              Google Account
            </button>

            <p className="animate-element animate-delay-900 text-center text-xs font-medium text-white/70 mt-1">
              New vendor? <a href="#" onClick={(e) => { e.preventDefault(); onCreateAccount?.(); }} className="text-white font-bold hover:underline underline-offset-4 decoration-2">Create Account</a>
            </p>
          </div>
        </div>
      </section>

      {/* Right column: Full-bleed Automatic Carousel */}
      <section className="hidden md:block flex-[1.4] relative bg-secondary/30 overflow-hidden">
        <div className="embla h-full w-full" ref={emblaRef}>
          <div className="embla__container h-full flex">
            {steps.map((step, index) => (
              <div key={index} className="embla__slide flex-[0_0_100%] h-full relative">
                <div
                  className="w-full h-full bg-cover bg-center relative transition-opacity duration-1000"
                  style={{ backgroundImage: `url(${step.imageSrc})` }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};