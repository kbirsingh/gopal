import type { Metadata } from "next";
import { CheckoutClient } from "@/components/checkout/CheckoutClient";

export const metadata: Metadata = {
  title: "Checkout — Gopal Ayurvedic Center",
  description:
    "Review your order, choose a delivery address, and place your Gopal Ayurvedic order.",
};

export default function CheckoutPage() {
  return <CheckoutClient />;
}
