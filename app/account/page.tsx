import type { Metadata } from "next";
import { AccountView } from "@/components/auth/AccountView";

export const metadata: Metadata = {
  title: "My Account — Gopal Ayurvedic Center",
  description: "Manage your profile details, saved addresses, and order history.",
};

export default function AccountPage() {
  return <AccountView />;
}
