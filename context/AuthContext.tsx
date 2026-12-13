"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { createUserFromSignIn } from "@/services/authService";
import { SavedAddress, UserProfile } from "@/types";

interface AuthContextValue {
  user: UserProfile | null;
  isHydrated: boolean;
  isLoginModalOpen: boolean;
  openLoginModal: () => void;
  closeLoginModal: () => void;
  signIn: (identifier: string, password: string, name?: string) => void;
  signOut: () => void;
  updateProfile: (updates: Pick<UserProfile, "name" | "email" | "phone">) => void;
  addAddress: (address: Omit<SavedAddress, "id">) => void;
  removeAddress: (id: string) => void;
  setDefaultAddress: (id: string) => void;
}

const AUTH_STORAGE_KEY = "gopal_auth_v1";

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isHydrated, setIsHydrated] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

  useEffect(() => {
    let cancelled = false;
    queueMicrotask(() => {
      if (cancelled) return;
      try {
        const raw = window.localStorage.getItem(AUTH_STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as UserProfile;
          if (parsed && parsed.id) {
            setUser(parsed);
          }
        }
      } catch {
        // Ignore malformed storage
      } finally {
        setIsHydrated(true);
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!isHydrated) return;
    try {
      if (user) {
        window.localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
      } else {
        window.localStorage.removeItem(AUTH_STORAGE_KEY);
      }
    } catch {
      // Ignore storage errors
    }
  }, [user, isHydrated]);

  const openLoginModal = () => setIsLoginModalOpen(true);
  const closeLoginModal = () => setIsLoginModalOpen(false);

  const signIn = (identifier: string, _password: string, name?: string) => {
    const profile = createUserFromSignIn(identifier, name);
    setUser(profile);
    setIsLoginModalOpen(false);
  };

  const signOut = () => {
    setUser(null);
  };

  const updateProfile = (updates: Pick<UserProfile, "name" | "email" | "phone">) => {
    setUser((prev) => (prev ? { ...prev, ...updates } : prev));
  };

  const addAddress = (address: Omit<SavedAddress, "id">) => {
    setUser((prev) => {
      if (!prev) return prev;
      const newAddr: SavedAddress = {
        ...address,
        id: `addr-${Date.now()}`,
      };
      const existing = address.isDefault
        ? prev.addresses.map((a) => ({ ...a, isDefault: false }))
        : prev.addresses;
      return {
        ...prev,
        addresses: [...existing, newAddr],
      };
    });
  };

  const removeAddress = (id: string) => {
    setUser((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        addresses: prev.addresses.filter((a) => a.id !== id),
      };
    });
  };

  const setDefaultAddress = (id: string) => {
    setUser((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        addresses: prev.addresses.map((a) => ({
          ...a,
          isDefault: a.id === id,
        })),
      };
    });
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isHydrated,
        isLoginModalOpen,
        openLoginModal,
        closeLoginModal,
        signIn,
        signOut,
        updateProfile,
        addAddress,
        removeAddress,
        setDefaultAddress,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return ctx;
}
