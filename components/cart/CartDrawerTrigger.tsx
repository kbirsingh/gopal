"use client";

import { useCart } from "@/context/CartContext";

export function CartDrawerTrigger({
  label = "Shopping Cart",
  className = "",
}: {
  label?: string;
  className?: string;
}) {
  const { openCart } = useCart();

  return (
    <button
      type="button"
      onClick={openCart}
      className={`text-left cursor-pointer ${className}`}
    >
      {label}
    </button>
  );
}
