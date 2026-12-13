"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { STORE_INFO } from "@/data/homepage";
import { findCouponByCode } from "@/services/catalogService";
import { CartItem, Coupon, Product } from "@/types";

interface CartContextValue {
  items: CartItem[];
  totalCount: number;
  subtotal: number;
  appliedCoupon: Coupon | null;
  discount: number;
  shipping: number;
  total: number;
  isHydrated: boolean;
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addItem: (product: Product, packSize?: string, quantity?: number) => void;
  removeItem: (productId: string, packSize: string) => void;
  updateQuantity: (productId: string, packSize: string, quantity: number) => void;
  applyCouponCode: (code: string) => { ok: boolean; message: string };
  clearCoupon: () => void;
  clearCart: () => void;
}

const CART_STORAGE_KEY = "gopal_cart_v1";
const COUPON_STORAGE_KEY = "gopal_coupon_v1";

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);
  const [isHydrated, setIsHydrated] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const openCart = () => setIsCartOpen(true);
  const closeCart = () => setIsCartOpen(false);

  useEffect(() => {
    let cancelled = false;
    queueMicrotask(() => {
      if (cancelled) return;
      try {
        const rawCart = window.localStorage.getItem(CART_STORAGE_KEY);
        if (rawCart) {
          const parsed = JSON.parse(rawCart) as CartItem[];
          if (Array.isArray(parsed)) {
            setItems(parsed);
          }
        }
        const rawCoupon = window.localStorage.getItem(COUPON_STORAGE_KEY);
        if (rawCoupon) {
          const found = findCouponByCode(rawCoupon);
          if (found) setAppliedCoupon(found);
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
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors
    }
  }, [items, isHydrated]);

  useEffect(() => {
    if (!isHydrated) return;
    try {
      if (appliedCoupon) {
        window.localStorage.setItem(COUPON_STORAGE_KEY, appliedCoupon.code);
      } else {
        window.localStorage.removeItem(COUPON_STORAGE_KEY);
      }
    } catch {
      // Ignore storage quota errors
    }
  }, [appliedCoupon, isHydrated]);

  const addItem = (product: Product, packSize?: string, quantity = 1) => {
    const selectedSize = packSize || product.defaultPackSize;
    const variant = product.variants.find((v) => v.label === selectedSize);
    const unitPrice = variant ? variant.price : product.price;
    const qtyToAdd = Math.max(1, quantity);

    setItems((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.productId === product.id && item.packSize === selectedSize
      );
      if (existingIndex >= 0) {
        const next = [...prev];
        next[existingIndex] = {
          ...next[existingIndex],
          quantity: next[existingIndex].quantity + qtyToAdd,
        };
        return next;
      }
      return [
        ...prev,
        {
          productId: product.id,
          slug: product.slug,
          name: product.name,
          category: product.category,
          packSize: selectedSize,
          unitPrice,
          quantity: qtyToAdd,
          image: product.images[0] ?? "",
        },
      ];
    });
  };

  const removeItem = (productId: string, packSize: string) => {
    setItems((prev) =>
      prev.filter(
        (item) => !(item.productId === productId && item.packSize === packSize)
      )
    );
  };

  const updateQuantity = (productId: string, packSize: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(productId, packSize);
      return;
    }
    setItems((prev) =>
      prev.map((item) =>
        item.productId === productId && item.packSize === packSize
          ? { ...item, quantity }
          : item
      )
    );
  };

  const totalCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0),
    [items]
  );

  const discount = useMemo(() => {
    if (!appliedCoupon || subtotal < appliedCoupon.minOrder) return 0;
    if (appliedCoupon.type === "flat") {
      return Math.min(appliedCoupon.value, subtotal);
    }
    const raw = Math.round((subtotal * appliedCoupon.value) / 100);
    return appliedCoupon.maxDiscount ? Math.min(raw, appliedCoupon.maxDiscount) : raw;
  }, [appliedCoupon, subtotal]);

  const shipping = useMemo(() => {
    if (subtotal === 0 || subtotal >= STORE_INFO.freeShippingThreshold) return 0;
    return STORE_INFO.standardShippingFee;
  }, [subtotal]);

  const total = Math.max(0, subtotal - discount + shipping);

  const applyCouponCode = (code: string) => {
    const trimmed = code.trim().toUpperCase();
    if (!trimmed) {
      setAppliedCoupon(null);
      return { ok: false, message: "Please enter a coupon code." };
    }
    const found = findCouponByCode(trimmed);
    if (!found) {
      return { ok: false, message: `Coupon "${trimmed}" is not valid.` };
    }
    if (subtotal < found.minOrder) {
      return {
        ok: false,
        message: `${found.code} requires a minimum order of ₹${found.minOrder}.`,
      };
    }
    setAppliedCoupon(found);
    return { ok: true, message: `${found.code} applied (${found.description}).` };
  };

  const clearCoupon = () => setAppliedCoupon(null);
  const clearCart = () => {
    setItems([]);
    setAppliedCoupon(null);
  };

  return (
    <CartContext.Provider
      value={{
        items,
        totalCount,
        subtotal,
        appliedCoupon,
        discount,
        shipping,
        total,
        isHydrated,
        isCartOpen,
        openCart,
        closeCart,
        addItem,
        removeItem,
        updateQuantity,
        applyCouponCode,
        clearCoupon,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return ctx;
}
