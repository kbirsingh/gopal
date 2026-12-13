"use client";

import Image from "next/image";
import Link from "next/link";
import { FormEvent, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { Reveal } from "@/components/ui/Reveal";
import { DEMO_ORDERS } from "@/services/authService";

type Tab = "profile" | "addresses" | "orders";

export function AccountView() {
  const {
    user,
    isHydrated,
    openLoginModal,
    signOut,
    updateProfile,
    addAddress,
    removeAddress,
    setDefaultAddress,
  } = useAuth();

  const [activeTab, setActiveTab] = useState<Tab>("profile");

  // Profile edit state
  const [profileName, setProfileName] = useState("");
  const [profileEmail, setProfileEmail] = useState("");
  const [profilePhone, setProfilePhone] = useState("");
  const [profileEditing, setProfileEditing] = useState(false);
  const [profileSaved, setProfileSaved] = useState(false);

  // Add address state
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [addrLabel, setAddrLabel] = useState("Home");
  const [addrRecipient, setAddrRecipient] = useState("");
  const [addrPhone, setAddrPhone] = useState("");
  const [addrLine1, setAddrLine1] = useState("");
  const [addrCity, setAddrCity] = useState("");
  const [addrState, setAddrState] = useState("");
  const [addrPincode, setAddrPincode] = useState("");

  if (!isHydrated) {
    return (
      <div className="max-w-5xl mx-auto px-gutter-lg py-section font-body text-body-md text-on-surface-variant">
        Loading account...
      </div>
    );
  }

  if (!user) {
    return (
      <div className="max-w-3xl mx-auto px-gutter-lg py-section">
        <div className="rounded-xl bg-surface-container-lowest border border-outline-variant p-12 text-center flex flex-col items-center gap-gutter-md">
          <div className="relative w-16 h-16 rounded-full overflow-hidden border border-outline-variant bg-surface-container-low">
            <Image
              src="/images/logo1.jpeg"
              alt="Gopal Ayurvedic Center"
              fill
              sizes="64px"
              className="object-cover"
            />
          </div>
          <h1 className="font-headline text-headline-md text-on-surface">
            Sign in to your Gopal account
          </h1>
          <p className="font-body text-body-md text-on-surface-variant max-w-md">
            View your profile details, manage saved delivery addresses, and check your order history.
          </p>
          <button
            type="button"
            onClick={openLoginModal}
            className="rounded-full bg-primary text-on-primary px-8 py-3 font-label text-label-lg hover:bg-primary-container transition-colors cursor-pointer"
          >
            Sign In / Create Account
          </button>
        </div>
      </div>
    );
  }

  const startEditingProfile = () => {
    setProfileName(user.name);
    setProfileEmail(user.email);
    setProfilePhone(user.phone);
    setProfileEditing(true);
    setProfileSaved(false);
  };

  const handleSaveProfile = (e: FormEvent) => {
    e.preventDefault();
    updateProfile({
      name: profileName.trim() || user.name,
      email: profileEmail.trim() || user.email,
      phone: profilePhone.trim() || user.phone,
    });
    setProfileEditing(false);
    setProfileSaved(true);
  };

  const handleAddAddress = (e: FormEvent) => {
    e.preventDefault();
    addAddress({
      label: addrLabel.trim() || "Home",
      recipientName: addrRecipient.trim() || user.name,
      phone: addrPhone.trim() || user.phone,
      line1: addrLine1.trim(),
      city: addrCity.trim(),
      state: addrState.trim(),
      pincode: addrPincode.trim(),
      isDefault: user.addresses.length === 0,
    });
    setShowAddressForm(false);
    setAddrLine1("");
    setAddrCity("");
    setAddrState("");
    setAddrPincode("");
  };

  return (
    <div className="max-w-5xl w-full mx-auto px-gutter-lg py-gutter-xl">
      {/* Header with Brand Logo & User Summary */}
      <Reveal className="rounded-xl bg-surface-container-low border border-outline-variant p-gutter-xl flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-lg mb-gutter-xl">
        <div className="flex items-center gap-gutter-md">
          <div className="relative w-14 h-14 rounded-full overflow-hidden border border-outline-variant bg-surface-container-lowest shrink-0">
            <Image
              src="/images/logo1.jpeg"
              alt="Gopal Ayurvedic Center"
              fill
              sizes="56px"
              className="object-cover"
            />
          </div>
          <div>
            <h1 className="font-headline text-headline-md text-on-surface">
              {user.name}
            </h1>
            <p className="font-body text-body-sm text-on-surface-variant">
              {user.email} · Member since {user.joinedAt}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={signOut}
          className="self-start sm:self-center rounded-full bg-surface-container-lowest border border-outline-variant px-5 py-2 font-label text-label-md text-on-surface hover:border-error hover:text-error transition-colors cursor-pointer"
        >
          Sign Out
        </button>
      </Reveal>

      {/* Tabs */}
      <Reveal className="flex flex-wrap gap-gutter-sm border-b border-outline-variant pb-gutter-md mb-gutter-xl">
        {(
          [
            { id: "profile", label: "Profile Details" },
            { id: "addresses", label: `Saved Addresses (${user.addresses.length})` },
            { id: "orders", label: `Order History (${DEMO_ORDERS.length})` },
          ] as const
        ).map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`rounded-full px-5 py-2 font-label text-label-md transition-colors cursor-pointer ${
                active
                  ? "bg-primary text-on-primary"
                  : "bg-surface-container-lowest text-on-surface border border-outline-variant hover:bg-surface-container-low"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </Reveal>

      {/* Tab 1: Profile Details */}
      {activeTab === "profile" && (
        <Reveal>
        <section className="rounded-xl bg-surface-container-lowest border border-outline-variant p-gutter-xl">
          <div className="flex items-center justify-between mb-gutter-lg">
            <h2 className="font-headline text-title-lg text-on-surface">
              Personal Information
            </h2>
            {!profileEditing && (
              <button
                type="button"
                onClick={startEditingProfile}
                className="rounded-full border border-outline-variant px-4 py-1.5 font-label text-label-md text-primary hover:bg-surface-container-low cursor-pointer"
              >
                Edit Details
              </button>
            )}
          </div>

          {profileEditing ? (
            <form
              onSubmit={handleSaveProfile}
              className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md max-w-2xl"
            >
              <div className="flex flex-col gap-gutter-xs">
                <label className="font-label text-label-md text-on-surface">
                  Full name
                </label>
                <input
                  type="text"
                  required
                  value={profileName}
                  onChange={(e) => setProfileName(e.target.value)}
                  className="rounded-md bg-surface border border-outline-variant px-4 py-2 font-body text-body-md text-on-surface focus:outline-none focus:border-primary"
                />
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <label className="font-label text-label-md text-on-surface">
                  Email address
                </label>
                <input
                  type="email"
                  required
                  value={profileEmail}
                  onChange={(e) => setProfileEmail(e.target.value)}
                  className="rounded-md bg-surface border border-outline-variant px-4 py-2 font-body text-body-md text-on-surface focus:outline-none focus:border-primary"
                />
              </div>
              <div className="flex flex-col gap-gutter-xs sm:col-span-2">
                <label className="font-label text-label-md text-on-surface">
                  Phone number
                </label>
                <input
                  type="text"
                  required
                  value={profilePhone}
                  onChange={(e) => setProfilePhone(e.target.value)}
                  className="rounded-md bg-surface border border-outline-variant px-4 py-2 font-body text-body-md text-on-surface focus:outline-none focus:border-primary"
                />
              </div>
              <div className="sm:col-span-2 flex items-center gap-gutter-sm pt-2">
                <button
                  type="submit"
                  className="rounded-full bg-primary text-on-primary px-6 py-2 font-label text-label-md hover:bg-primary-container cursor-pointer"
                >
                  Save Changes
                </button>
                <button
                  type="button"
                  onClick={() => setProfileEditing(false)}
                  className="rounded-full border border-outline-variant px-5 py-2 font-label text-label-md text-on-surface hover:bg-surface-container-low cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </form>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-lg">
              <div>
                <p className="font-label text-label-sm uppercase tracking-wider text-on-surface-variant">
                  Full Name
                </p>
                <p className="font-body text-body-lg text-on-surface mt-1">
                  {user.name}
                </p>
              </div>
              <div>
                <p className="font-label text-label-sm uppercase tracking-wider text-on-surface-variant">
                  Email Address
                </p>
                <p className="font-body text-body-lg text-on-surface mt-1">
                  {user.email}
                </p>
              </div>
              <div>
                <p className="font-label text-label-sm uppercase tracking-wider text-on-surface-variant">
                  Phone
                </p>
                <p className="font-body text-body-lg text-on-surface tabular-nums mt-1">
                  {user.phone}
                </p>
              </div>
            </div>
          )}

          {profileSaved && (
            <p className="mt-gutter-md font-label text-label-md text-primary">
              Profile details updated locally.
            </p>
          )}
        </section>
        </Reveal>
      )}

      {/* Tab 2: Saved Addresses */}
      {activeTab === "addresses" && (
        <Reveal>
        <section className="flex flex-col gap-gutter-lg">
          <div className="flex items-center justify-between">
            <h2 className="font-headline text-title-lg text-on-surface">
              Saved Delivery Addresses
            </h2>
            <button
              type="button"
              onClick={() => setShowAddressForm((prev) => !prev)}
              className="rounded-full bg-primary text-on-primary px-5 py-2 font-label text-label-md hover:bg-primary-container cursor-pointer"
            >
              {showAddressForm ? "Close Form" : "+ Add Address"}
            </button>
          </div>

          {showAddressForm && (
            <form
              onSubmit={handleAddAddress}
              className="rounded-xl bg-surface-container-lowest border border-outline-variant p-gutter-xl grid grid-cols-1 sm:grid-cols-2 gap-gutter-md"
            >
              <input
                type="text"
                required
                value={addrLabel}
                onChange={(e) => setAddrLabel(e.target.value)}
                placeholder="Label (e.g. Home, Office)"
                className="rounded-md bg-surface border border-outline-variant px-4 py-2 font-body text-body-md"
              />
              <input
                type="text"
                required
                value={addrRecipient}
                onChange={(e) => setAddrRecipient(e.target.value)}
                placeholder="Recipient name"
                className="rounded-md bg-surface border border-outline-variant px-4 py-2 font-body text-body-md"
              />
              <input
                type="text"
                required
                value={addrPhone}
                onChange={(e) => setAddrPhone(e.target.value)}
                placeholder="Phone number"
                className="rounded-md bg-surface border border-outline-variant px-4 py-2 font-body text-body-md"
              />
              <input
                type="text"
                required
                value={addrPincode}
                onChange={(e) => setAddrPincode(e.target.value)}
                placeholder="PIN code"
                className="rounded-md bg-surface border border-outline-variant px-4 py-2 font-body text-body-md"
              />
              <input
                type="text"
                required
                value={addrLine1}
                onChange={(e) => setAddrLine1(e.target.value)}
                placeholder="Street address, apartment, landmark"
                className="sm:col-span-2 rounded-md bg-surface border border-outline-variant px-4 py-2 font-body text-body-md"
              />
              <input
                type="text"
                required
                value={addrCity}
                onChange={(e) => setAddrCity(e.target.value)}
                placeholder="City"
                className="rounded-md bg-surface border border-outline-variant px-4 py-2 font-body text-body-md"
              />
              <input
                type="text"
                required
                value={addrState}
                onChange={(e) => setAddrState(e.target.value)}
                placeholder="State"
                className="rounded-md bg-surface border border-outline-variant px-4 py-2 font-body text-body-md"
              />
              <div className="sm:col-span-2">
                <button
                  type="submit"
                  className="rounded-full bg-primary text-on-primary px-6 py-2.5 font-label text-label-md hover:bg-primary-container cursor-pointer"
                >
                  Save Address
                </button>
              </div>
            </form>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
            {user.addresses.map((addr) => (
              <article
                key={addr.id}
                className="rounded-xl bg-surface-container-lowest border border-outline-variant p-gutter-lg flex flex-col justify-between gap-gutter-md"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="font-title text-title-sm text-on-surface">
                      {addr.label}
                    </span>
                    {addr.isDefault && (
                      <span className="rounded-full bg-secondary-container text-on-secondary-container px-2.5 py-0.5 font-label text-label-sm">
                        Default
                      </span>
                    )}
                  </div>
                  <p className="font-body text-body-md text-on-surface">
                    {addr.recipientName}
                  </p>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    {addr.line1}, {addr.city}, {addr.state} – {addr.pincode}
                  </p>
                  <p className="font-body text-body-sm text-on-surface-variant tabular-nums mt-1">
                    {addr.phone}
                  </p>
                </div>

                <div className="flex items-center gap-gutter-md pt-gutter-sm border-t border-outline-variant">
                  {!addr.isDefault && (
                    <button
                      type="button"
                      onClick={() => setDefaultAddress(addr.id)}
                      className="font-label text-label-md text-primary hover:underline cursor-pointer"
                    >
                      Set as Default
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => removeAddress(addr.id)}
                    className="font-label text-label-md text-on-surface-variant hover:text-error cursor-pointer"
                  >
                    Remove
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
        </Reveal>
      )}

      {/* Tab 3: Order History */}
      {activeTab === "orders" && (
        <Reveal>
        <section className="flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between mb-gutter-xs">
            <h2 className="font-headline text-title-lg text-on-surface">
              Order History
            </h2>
            <span className="font-body text-body-sm text-on-surface-variant">
              Sample preview orders (connects to backend later)
            </span>
          </div>

          {DEMO_ORDERS.map((order) => (
            <article
              key={order.id}
              className="rounded-xl bg-surface-container-lowest border border-outline-variant p-gutter-lg flex flex-col gap-gutter-md"
            >
              <div className="flex flex-wrap items-center justify-between gap-gutter-sm pb-gutter-sm border-b border-outline-variant">
                <div>
                  <span className="font-mono text-mono-sm text-on-surface">
                    {order.id}
                  </span>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    Placed on {order.placedAt}
                  </p>
                </div>
                <div className="flex items-center gap-gutter-md">
                  <span
                    className={`rounded-full px-3 py-1 font-label text-label-sm ${
                      order.status === "DELIVERED"
                        ? "bg-primary text-on-primary"
                        : "bg-tertiary-container text-on-tertiary-container"
                    }`}
                  >
                    {order.status}
                  </span>
                  <span className="font-title text-title-md text-on-surface tabular-nums">
                    ₹{order.total}
                  </span>
                </div>
              </div>

              <ul className="flex flex-col gap-1.5">
                {order.items.map((item) => (
                  <li
                    key={`${order.id}-${item.name}`}
                    className="flex items-center justify-between font-body text-body-sm text-on-surface-variant"
                  >
                    <span>
                      {item.name} ({item.packSize}) × {item.quantity}
                    </span>
                    <span className="tabular-nums text-on-surface">
                      ₹{item.price * item.quantity}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="pt-gutter-xs">
                <Link
                  href="/shop"
                  className="font-label text-label-md text-primary hover:underline"
                >
                  Buy again from Apothecary →
                </Link>
              </div>
            </article>
          ))}
        </section>
        </Reveal>
      )}
    </div>
  );
}
