"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Phone, Mail, ShieldCheck, Sparkles, CheckCircle2, Lock } from "lucide-react";
import GoogleAuthButton from "./GoogleAuthButton";
import PhoneLoginForm from "./PhoneLoginForm";
import EmailLoginForm from "./EmailLoginForm";
import EmailSignupForm from "./EmailSignupForm";

interface AuthCardProps {
  initialMode?: "login" | "signup";
  initialMethod?: "phone" | "email";
  redirectTo?: string;
  onSuccess?: () => void;
  title?: string;
  subtitle?: string;
}

export default function AuthCard({
  initialMode = "login",
  initialMethod = "email",
  redirectTo = "/",
  onSuccess,
  title,
  subtitle,
}: AuthCardProps) {
  const [mode, setMode] = useState<"login" | "signup">(initialMode);
  const [method, setMethod] = useState<"phone" | "email">(initialMethod);

  return (
    <div className="bg-white/75 backdrop-blur-xl border border-white/80 rounded-xl p-6 sm:p-8 shadow-luxury space-y-6 max-w-md w-full">
      {/* Heading */}
      <div className="text-center space-y-1">
        <h2 className="text-xl sm:text-2xl font-serif text-[#18181B] tracking-tight">
          {title || (mode === "login" ? "Welcome Back" : "Create Account")}
        </h2>
        <p className="text-xs text-[#706E6B]">
          {subtitle ||
            (mode === "login"
              ? "Sign in to access your orders and account settings."
              : "Sign up to track orders, save items, and view invoices.")}
        </p>
      </div>

      {/* Option 1: Continue with Google */}
      <div>
        <GoogleAuthButton
          redirectTo={redirectTo}
          onSuccess={onSuccess}
          label={mode === "login" ? "Continue with Google" : "Sign up with Google"}
        />
      </div>

      {/* Divider */}
      <div className="relative flex items-center justify-center">
        <div className="border-t border-[#EAE6DF] w-full" />
        <span className="bg-white px-3 text-[10px] font-bold uppercase tracking-widest text-gray-400 absolute">
          Or Continue With
        </span>
      </div>

      {/* Option 2 & 3: Method Selector (Mobile Number vs Email) */}
      <div className="grid grid-cols-2 p-1 bg-[#FAF8F5] border border-[#EAE6DF] rounded-lg text-xs">
        <button
          type="button"
          onClick={() => setMethod("phone")}
          className={`py-2 px-3 font-medium text-xs flex items-center justify-center gap-1.5 transition-all rounded-lg ${
            method === "phone"
              ? "bg-[#B38E5D] text-white shadow-xs font-semibold"
              : "text-gray-600 hover:text-black"
          }`}
        >
          <Phone className="w-3.5 h-3.5" />
          <span>Mobile Number</span>
        </button>

        <button
          type="button"
          onClick={() => setMethod("email")}
          className={`py-2 px-3 font-medium text-xs flex items-center justify-center gap-1.5 transition-all rounded-lg ${
            method === "email"
              ? "bg-[#B38E5D] text-white shadow-xs font-semibold"
              : "text-gray-600 hover:text-black"
          }`}
        >
          <Mail className="w-3.5 h-3.5" />
          <span>Email</span>
        </button>
      </div>

      {/* Active Form Body */}
      <div>
        {method === "phone" ? (
          <PhoneLoginForm
            redirectTo={redirectTo}
            onSuccess={onSuccess}
            isSignup={mode === "signup"}
          />
        ) : mode === "login" ? (
          <EmailLoginForm redirectTo={redirectTo} onSuccess={onSuccess} />
        ) : (
          <EmailSignupForm redirectTo={redirectTo} onSuccess={onSuccess} />
        )}
      </div>

      {/* Switcher Footer between Sign In & Create Account */}
      <div className="pt-4 border-t border-gray-100 text-center text-xs text-gray-500">
        {mode === "login" ? (
          <p>
            New to Instant Stationary?{" "}
            <button
              type="button"
              onClick={() => setMode("signup")}
              className="text-black font-semibold hover:underline"
            >
              Create an Account →
            </button>
          </p>
        ) : (
          <p>
            Already have an account?{" "}
            <button
              type="button"
              onClick={() => setMode("login")}
              className="text-black font-semibold hover:underline"
            >
              Sign In Instead →
            </button>
          </p>
        )}
      </div>
    </div>
  );
}
