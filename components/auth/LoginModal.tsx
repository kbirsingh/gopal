"use client";

import Image from "next/image";
import { FormEvent, useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";

export function LoginModal() {
  const { isLoginModalOpen, closeLoginModal, signIn } = useAuth();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [name, setName] = useState("");
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    if (!isLoginModalOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLoginModal();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isLoginModalOpen, closeLoginModal]);

  if (!isLoginModalOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!identifier.trim() || !password.trim()) return;
    signIn(identifier, password, mode === "signup" ? name : undefined);
    setName("");
    setIdentifier("");
    setPassword("");
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md"
      role="dialog"
      aria-modal="true"
      aria-label={mode === "signin" ? "Sign in to Gopal" : "Create a Gopal account"}
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-on-surface/45 backdrop-blur-[2px]"
        onClick={closeLoginModal}
        aria-hidden="true"
      />

      {/* Modal Card */}
      <div className="relative z-10 w-full max-w-md rounded-xl bg-surface border border-outline-variant p-gutter-xl shadow-2xl">
        <button
          type="button"
          onClick={closeLoginModal}
          aria-label="Close login modal"
          className="absolute top-4 right-4 w-9 h-9 rounded-full border border-outline-variant bg-surface-container-lowest flex items-center justify-center text-on-surface-variant hover:text-primary cursor-pointer"
        >
          <svg
            className="w-4 h-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>

        {/* Brand Logo Header */}
        <div className="flex flex-col items-center text-center gap-gutter-sm mb-gutter-lg">
          <div className="relative w-14 h-14 rounded-full overflow-hidden border border-outline-variant bg-surface-container-lowest">
            <Image
              src="/images/logo1.jpeg"
              alt="Gopal Ayurvedic Center"
              fill
              sizes="56px"
              className="object-cover"
            />
          </div>
          <h2 className="font-headline text-headline-md text-on-surface">
            {mode === "signin" ? "Welcome back" : "Create your account"}
          </h2>
          <p className="font-body text-body-sm text-on-surface-variant">
            {mode === "signin"
              ? "Sign in to view your profile, saved addresses, and orders."
              : "Join Gopal Ayurvedic Center for faster ordering."}
          </p>
        </div>

        {/* Mode Toggle */}
        <div className="grid grid-cols-2 rounded-full bg-surface-container-low p-1 border border-outline-variant mb-gutter-lg">
          <button
            type="button"
            onClick={() => setMode("signin")}
            className={`py-2 rounded-full font-label text-label-md transition-colors cursor-pointer ${
              mode === "signin"
                ? "bg-primary text-on-primary"
                : "text-on-surface-variant hover:text-on-surface"
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => setMode("signup")}
            className={`py-2 rounded-full font-label text-label-md transition-colors cursor-pointer ${
              mode === "signup"
                ? "bg-primary text-on-primary"
                : "text-on-surface-variant hover:text-on-surface"
            }`}
          >
            Create Account
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
          {mode === "signup" && (
            <div className="flex flex-col gap-gutter-xs">
              <label
                htmlFor="auth-name"
                className="font-label text-label-md text-on-surface"
              >
                Full name
              </label>
              <input
                id="auth-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Meera Iyer"
                className="rounded-md bg-surface-container-lowest border border-outline-variant px-4 py-2.5 font-body text-body-md text-on-surface focus:outline-none focus:border-primary"
              />
            </div>
          )}

          <div className="flex flex-col gap-gutter-xs">
            <label
              htmlFor="auth-identifier"
              className="font-label text-label-md text-on-surface"
            >
              Email or phone number
            </label>
            <input
              id="auth-identifier"
              type="text"
              required
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              placeholder="meera.iyer@example.com or +91 98111 00002"
              className="rounded-md bg-surface-container-lowest border border-outline-variant px-4 py-2.5 font-body text-body-md text-on-surface focus:outline-none focus:border-primary"
            />
          </div>

          <div className="flex flex-col gap-gutter-xs">
            <label
              htmlFor="auth-password"
              className="font-label text-label-md text-on-surface"
            >
              Password
            </label>
            <input
              id="auth-password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="rounded-md bg-surface-container-lowest border border-outline-variant px-4 py-2.5 font-body text-body-md text-on-surface focus:outline-none focus:border-primary"
            />
          </div>

          <button
            type="submit"
            className="mt-gutter-xs w-full rounded-full bg-primary text-on-primary py-3 font-label text-label-lg hover:bg-primary-container transition-colors cursor-pointer"
          >
            {mode === "signin" ? "Sign In" : "Create Account"}
          </button>
        </form>

        <div className="mt-gutter-md pt-gutter-md border-t border-outline-variant flex items-center justify-between gap-2">
          <span className="font-body text-body-sm text-on-surface-variant">
            Frontend preview mode
          </span>
          <button
            type="button"
            onClick={() => signIn("meera.iyer@example.com", "demo", "Meera Iyer")}
            className="font-label text-label-md text-primary hover:underline cursor-pointer"
          >
            Quick Demo Sign-In
          </button>
        </div>
      </div>
    </div>
  );
}
