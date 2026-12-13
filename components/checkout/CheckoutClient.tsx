"use client";

import Image from "next/image";
import Link from "next/link";
import { FormEvent, useEffect, useLayoutEffect, useRef, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";
import { STORE_INFO } from "@/data/homepage";
import { Reveal } from "@/components/ui/Reveal";
import { SavedAddress } from "@/types";

interface NewAddress {
  recipientName?: string;
  phone?: string;
  line1?: string;
  city?: string;
  state?: string;
  pincode?: string;
}

const EMPTY_ADDRESS: NewAddress = {};

export function CheckoutClient() {
  const {
    user,
    isHydrated: authHydrated,
    openLoginModal,
  } = useAuth();
  const {
    items,
    subtotal,
    discount,
    shipping,
    total,
    isHydrated: cartHydrated,
    clearCart,
  } = useCart();

  // null/undefined means "not edited" — fall back to the profile value.
  const [contactEmail, setContactEmail] = useState<string | null>(null);
  const [contactPhone, setContactPhone] = useState<string | null>(null);
  const [addressMode, setAddressMode] = useState<"saved" | "new">("saved");
  const [selectedAddressId, setSelectedAddressId] = useState<string | null>(null);
  const [newAddress, setNewAddress] = useState<NewAddress>(EMPTY_ADDRESS);
  const [placing, setPlacing] = useState(false);
  const [orderId, setOrderId] = useState<string | null>(null);
  const [placedTotal, setPlacedTotal] = useState(0);
  const [formError, setFormError] = useState<string | null>(null);

  const promptedRef = useRef(false);

  // Auto-open the sign-in modal once when arriving at checkout with items
  // in the bag and no signed-in user.
  useEffect(() => {
    if (
      !promptedRef.current &&
      authHydrated &&
      cartHydrated &&
      !user &&
      items.length > 0
    ) {
      promptedRef.current = true;
      openLoginModal();
    }
  }, [authHydrated, cartHydrated, user, items.length, openLoginModal]);

  // Next.js preserves page state across navigations (Activity), so the
  // placed-order confirmation would survive a round trip. Reset it when
  // this page is hidden so each checkout visit starts fresh.
  const orderPlacedRef = useRef(false);
  useLayoutEffect(() => {
    return () => {
      if (orderPlacedRef.current) {
        orderPlacedRef.current = false;
        setOrderId(null);
        setPlacedTotal(0);
      }
    };
  }, []);

  const savedAddresses = user?.addresses ?? [];
  const defaultAddressId =
    savedAddresses.find((a) => a.isDefault)?.id ?? savedAddresses[0]?.id ?? null;
  const effectiveAddressId = selectedAddressId ?? defaultAddressId;
  const selectedAddress: SavedAddress | undefined = savedAddresses.find(
    (a) => a.id === effectiveAddressId
  );

  const updateNewAddress = (field: keyof NewAddress, value: string) => {
    setNewAddress((prev) => ({ ...prev, [field]: value }));
  };

  const handlePlaceOrder = (e: FormEvent) => {
    e.preventDefault();
    setFormError(null);

    const email = (contactEmail ?? user?.email ?? "").trim();
    const phone = (contactPhone ?? user?.phone ?? "").trim();
    const addr = {
      recipientName: (newAddress.recipientName ?? user?.name ?? "").trim(),
      phone: (newAddress.phone ?? user?.phone ?? "").trim(),
      line1: (newAddress.line1 ?? "").trim(),
      city: (newAddress.city ?? "").trim(),
      state: (newAddress.state ?? "").trim(),
      pincode: (newAddress.pincode ?? "").trim(),
    };

    if (!email || !phone) {
      setFormError("Please provide a contact email and phone number.");
      return;
    }

    if (addressMode === "saved" && !selectedAddress) {
      setFormError("Please select a delivery address.");
      return;
    }

    if (
      addressMode === "new" &&
      (!addr.recipientName ||
        !addr.phone ||
        !addr.line1 ||
        !addr.city ||
        !addr.state ||
        !addr.pincode)
    ) {
      setFormError("Please complete all delivery address fields.");
      return;
    }

    setPlacing(true);
    // Frontend preview: simulate order submission, then clear the bag.
    window.setTimeout(() => {
      orderPlacedRef.current = true;
      setOrderId(`GP-${Date.now().toString(36).toUpperCase()}`);
      setPlacedTotal(total);
      clearCart();
      setPlacing(false);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 900);
  };

  if (!authHydrated || !cartHydrated) {
    return (
      <div className="max-w-5xl mx-auto px-gutter-lg py-section font-body text-body-md text-on-surface-variant">
        Loading checkout...
      </div>
    );
  }

  // Order confirmation screen — only while the just-placed bag is still empty
  if (orderId && items.length === 0) {
    return (
      <Reveal className="max-w-3xl mx-auto px-gutter-lg py-section">
        <div className="rounded-xl bg-surface-container-lowest border border-outline-variant p-12 text-center flex flex-col items-center gap-gutter-md">
          <div className="w-16 h-16 rounded-full bg-primary text-on-primary flex items-center justify-center">
            <svg
              className="w-8 h-8"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M20 6 9 17l-5-5" />
            </svg>
          </div>
          <h1 className="font-headline text-headline-md text-on-surface">
            Order placed successfully
          </h1>
          <p className="font-body text-body-md text-on-surface-variant max-w-md">
            Thank you{user ? `, ${user.name}` : ""}. Your order has been received
            and our apothecary team will begin preparing it.
          </p>
          <div className="rounded-lg bg-surface-container-low border border-outline-variant px-6 py-3">
            <p className="font-label text-label-sm uppercase tracking-wider text-on-surface-variant">
              Order ID
            </p>
            <p className="font-mono text-mono-sm text-primary">{orderId}</p>
          </div>
          <p className="font-title text-title-lg text-on-surface tabular-nums">
            Total paid: ₹{placedTotal}
          </p>
          <p className="font-body text-body-sm text-on-surface-variant max-w-md">
            This is a frontend preview — your order will be submitted to the
            backend once checkout APIs are connected.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-gutter-sm pt-gutter-sm">
            <Link
              href="/shop"
              className="rounded-full bg-primary text-on-primary px-6 py-2.5 font-label text-label-md hover:bg-primary-container transition-colors"
            >
              Continue Shopping
            </Link>
            <Link
              href="/account"
              className="rounded-full border border-outline-variant px-6 py-2.5 font-label text-label-md text-on-surface hover:bg-surface-container-low transition-colors"
            >
              View Account
            </Link>
          </div>
        </div>
      </Reveal>
    );
  }

  // Empty bag state
  if (items.length === 0) {
    return (
      <Reveal className="max-w-3xl mx-auto px-gutter-lg py-section">
        <div className="rounded-xl bg-surface-container-lowest border border-outline-variant p-12 text-center flex flex-col items-center gap-gutter-md">
          <div className="w-14 h-14 rounded-full bg-surface-container-low border border-outline-variant flex items-center justify-center text-primary">
            <svg
              className="w-6 h-6"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              aria-hidden="true"
            >
              <circle cx="9" cy="20" r="1.5" />
              <circle cx="17" cy="20" r="1.5" />
              <path d="M3 4h2l2.4 11.2a1 1 0 0 0 1 .8h9.6a1 1 0 0 0 1-.8L21 8H6" />
            </svg>
          </div>
          <h1 className="font-headline text-headline-md text-on-surface">
            Your bag is empty
          </h1>
          <p className="font-body text-body-md text-on-surface-variant max-w-md">
            Add a few small-batch products before heading to checkout.
          </p>
          <Link
            href="/shop"
            className="rounded-full bg-primary text-on-primary px-6 py-2.5 font-label text-label-md hover:bg-primary-container transition-colors"
          >
            Browse Apothecary
          </Link>
        </div>
      </Reveal>
    );
  }

  // Auth gate — prompt sign-in / sign-up before checkout
  if (!user) {
    return (
      <Reveal className="max-w-3xl mx-auto px-gutter-lg py-section">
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
            Sign in to complete your order
          </h1>
          <p className="font-body text-body-md text-on-surface-variant max-w-md">
            We need your account details to save your delivery address and
            order history. You can sign in or create a new account.
          </p>
          <button
            type="button"
            onClick={openLoginModal}
            className="rounded-full bg-primary text-on-primary px-8 py-3 font-label text-label-lg hover:bg-primary-container transition-colors cursor-pointer"
          >
            Sign In / Create Account
          </button>
          <Link
            href="/shop"
            className="font-label text-label-md text-on-surface-variant hover:text-primary transition-colors"
          >
            ← Continue shopping
          </Link>
        </div>
      </Reveal>
    );
  }

  return (
    <div className="max-w-6xl w-full mx-auto px-gutter-lg py-gutter-xl">
      <Reveal className="mb-gutter-xl">
        <h1 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
          Checkout
        </h1>
        <p className="font-body text-body-md text-on-surface-variant mt-1">
          Signed in as {user.name} ·{" "}
          <Link href="/account" className="text-primary hover:underline">
            Manage account
          </Link>
        </p>
      </Reveal>

      <form
        onSubmit={handlePlaceOrder}
        className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start"
      >
        {/* Left: contact + delivery */}
        <Reveal className="lg:col-span-7 flex flex-col gap-gutter-lg">
          {/* Contact details */}
          <section className="rounded-xl bg-surface-container-lowest border border-outline-variant p-gutter-xl flex flex-col gap-gutter-md">
            <h2 className="font-headline text-title-lg text-on-surface">
              Contact Details
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <label
                  htmlFor="checkout-email"
                  className="font-label text-label-md text-on-surface"
                >
                  Email address
                </label>
                <input
                  id="checkout-email"
                  type="email"
                  required
                  value={contactEmail ?? user.email}
                  onChange={(e) => setContactEmail(e.target.value)}
                  className="rounded-md bg-surface border border-outline-variant px-4 py-2.5 font-body text-body-md text-on-surface focus:outline-none focus:border-primary"
                />
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <label
                  htmlFor="checkout-phone"
                  className="font-label text-label-md text-on-surface"
                >
                  Phone number
                </label>
                <input
                  id="checkout-phone"
                  type="tel"
                  required
                  value={contactPhone ?? user.phone}
                  onChange={(e) => setContactPhone(e.target.value)}
                  className="rounded-md bg-surface border border-outline-variant px-4 py-2.5 font-body text-body-md text-on-surface focus:outline-none focus:border-primary"
                />
              </div>
            </div>
          </section>

          {/* Delivery address */}
          <section className="rounded-xl bg-surface-container-lowest border border-outline-variant p-gutter-xl flex flex-col gap-gutter-md">
            <h2 className="font-headline text-title-lg text-on-surface">
              Delivery Address
            </h2>

            {savedAddresses.length > 0 && (
              <div className="flex flex-col gap-gutter-sm">
                <label className="inline-flex items-center gap-gutter-sm font-body text-body-md text-on-surface cursor-pointer">
                  <input
                    type="radio"
                    name="address-mode"
                    checked={addressMode === "saved"}
                    onChange={() => setAddressMode("saved")}
                    className="accent-primary"
                  />
                  Deliver to a saved address
                </label>

                {addressMode === "saved" && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm pl-gutter-lg">
                    {savedAddresses.map((addr) => (
                      <label
                        key={addr.id}
                        className={`rounded-lg border p-gutter-md cursor-pointer flex flex-col gap-1 transition-colors ${
                          effectiveAddressId === addr.id
                            ? "border-primary bg-surface-container-low"
                            : "border-outline-variant bg-surface hover:border-primary/50"
                        }`}
                      >
                        <span className="flex items-center justify-between gap-2">
                          <input
                            type="radio"
                            name="saved-address"
                            checked={effectiveAddressId === addr.id}
                            onChange={() => setSelectedAddressId(addr.id)}
                            className="accent-primary"
                          />
                          <span className="font-title text-title-sm text-on-surface">
                            {addr.label}
                          </span>
                          {addr.isDefault && (
                            <span className="rounded-full bg-secondary-container text-on-secondary-container px-2 py-0.5 font-label text-label-sm">
                              Default
                            </span>
                          )}
                        </span>
                        <span className="font-body text-body-sm text-on-surface">
                          {addr.recipientName} · {addr.phone}
                        </span>
                        <span className="font-body text-body-sm text-on-surface-variant">
                          {addr.line1}, {addr.city}, {addr.state} – {addr.pincode}
                        </span>
                      </label>
                    ))}
                  </div>
                )}
              </div>
            )}

            <label className="inline-flex items-center gap-gutter-sm font-body text-body-md text-on-surface cursor-pointer">
              <input
                type="radio"
                name="address-mode"
                checked={addressMode === "new"}
                onChange={() => setAddressMode("new")}
                className="accent-primary"
              />
              {savedAddresses.length > 0
                ? "Use a new address"
                : "Enter delivery address"}
            </label>

            {addressMode === "new" && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md pl-gutter-lg">
                <div className="flex flex-col gap-gutter-xs">
                  <label
                    htmlFor="addr-recipient"
                    className="font-label text-label-md text-on-surface"
                  >
                    Recipient name
                  </label>
                  <input
                    id="addr-recipient"
                    type="text"
                    value={newAddress.recipientName ?? user.name}
                    onChange={(e) =>
                      updateNewAddress("recipientName", e.target.value)
                    }
                    className="rounded-md bg-surface border border-outline-variant px-4 py-2.5 font-body text-body-md text-on-surface focus:outline-none focus:border-primary"
                  />
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <label
                    htmlFor="addr-phone"
                    className="font-label text-label-md text-on-surface"
                  >
                    Phone number
                  </label>
                  <input
                    id="addr-phone"
                    type="tel"
                    value={newAddress.phone ?? user.phone}
                    onChange={(e) => updateNewAddress("phone", e.target.value)}
                    className="rounded-md bg-surface border border-outline-variant px-4 py-2.5 font-body text-body-md text-on-surface focus:outline-none focus:border-primary"
                  />
                </div>
                <div className="sm:col-span-2 flex flex-col gap-gutter-xs">
                  <label
                    htmlFor="addr-line1"
                    className="font-label text-label-md text-on-surface"
                  >
                    Street address
                  </label>
                  <input
                    id="addr-line1"
                    type="text"
                    value={newAddress.line1}
                    onChange={(e) => updateNewAddress("line1", e.target.value)}
                    placeholder="House no., street, landmark"
                    className="rounded-md bg-surface border border-outline-variant px-4 py-2.5 font-body text-body-md text-on-surface focus:outline-none focus:border-primary"
                  />
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <label
                    htmlFor="addr-city"
                    className="font-label text-label-md text-on-surface"
                  >
                    City
                  </label>
                  <input
                    id="addr-city"
                    type="text"
                    value={newAddress.city}
                    onChange={(e) => updateNewAddress("city", e.target.value)}
                    className="rounded-md bg-surface border border-outline-variant px-4 py-2.5 font-body text-body-md text-on-surface focus:outline-none focus:border-primary"
                  />
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <label
                    htmlFor="addr-state"
                    className="font-label text-label-md text-on-surface"
                  >
                    State
                  </label>
                  <input
                    id="addr-state"
                    type="text"
                    value={newAddress.state}
                    onChange={(e) => updateNewAddress("state", e.target.value)}
                    className="rounded-md bg-surface border border-outline-variant px-4 py-2.5 font-body text-body-md text-on-surface focus:outline-none focus:border-primary"
                  />
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <label
                    htmlFor="addr-pincode"
                    className="font-label text-label-md text-on-surface"
                  >
                    PIN code
                  </label>
                  <input
                    id="addr-pincode"
                    type="text"
                    inputMode="numeric"
                    value={newAddress.pincode}
                    onChange={(e) => updateNewAddress("pincode", e.target.value)}
                    className="rounded-md bg-surface border border-outline-variant px-4 py-2.5 font-body text-body-md text-on-surface focus:outline-none focus:border-primary"
                  />
                </div>
              </div>
            )}
          </section>

          {formError && (
            <p className="font-body text-body-sm text-error bg-error-container/40 border border-error/30 rounded-md p-3">
              {formError}
            </p>
          )}

          <button
            type="submit"
            disabled={placing}
            className="w-full rounded-full bg-primary text-on-primary py-4 font-label text-label-lg uppercase tracking-wider hover:bg-primary-container transition-colors duration-state-change disabled:opacity-60 cursor-pointer"
          >
            {placing ? "Placing your order…" : "Place Order"}
          </button>
          <p className="font-body text-body-sm text-on-surface-variant text-center">
            Demo checkout — no payment is processed in this preview.
          </p>
        </Reveal>

        {/* Right: order summary */}
        <Reveal delay={120} className="lg:col-span-5">
          <div className="rounded-xl bg-surface-container-lowest border border-outline-variant p-gutter-xl flex flex-col gap-gutter-md lg:sticky lg:top-24">
            <h2 className="font-headline text-title-lg text-on-surface">
              Order Summary
            </h2>

            <ul className="flex flex-col divide-y divide-outline-variant">
              {items.map((item) => (
                <li
                  key={`${item.productId}-${item.packSize}`}
                  className="py-gutter-sm flex items-center justify-between gap-gutter-sm"
                >
                  <div className="min-w-0">
                    <p className="font-title text-title-sm text-on-surface truncate">
                      {item.name}
                    </p>
                    <p className="font-label text-label-sm uppercase tracking-wider text-on-surface-variant">
                      {item.packSize} × {item.quantity}
                    </p>
                  </div>
                  <span className="font-title text-title-sm text-on-surface tabular-nums shrink-0">
                    ₹{item.unitPrice * item.quantity}
                  </span>
                </li>
              ))}
            </ul>

            <div className="flex flex-col gap-1.5 border-t border-outline-variant pt-gutter-sm">
              <div className="flex items-center justify-between font-label text-label-sm uppercase tracking-wider text-on-surface-variant">
                <span>Subtotal</span>
                <span className="tabular-nums text-on-surface">₹{subtotal}</span>
              </div>
              {discount > 0 && (
                <div className="flex items-center justify-between font-label text-label-sm uppercase tracking-wider text-primary">
                  <span>Discount</span>
                  <span className="tabular-nums">-₹{discount}</span>
                </div>
              )}
              <div className="flex items-center justify-between font-label text-label-sm uppercase tracking-wider text-on-surface-variant">
                <span>Shipping</span>
                <span className="tabular-nums text-on-surface">
                  {shipping === 0 ? "Complimentary" : `₹${shipping}`}
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-outline-variant pt-gutter-sm">
              <span className="font-headline text-title-lg text-on-surface">
                Total
              </span>
              <span className="font-headline text-headline-md text-primary tabular-nums">
                ₹{total}
              </span>
            </div>

            <p className="font-body text-body-sm text-on-surface-variant text-center">
              {subtotal >= STORE_INFO.freeShippingThreshold
                ? "Complimentary shipping unlocked"
                : `Free shipping on orders above ₹${STORE_INFO.freeShippingThreshold}`}
            </p>
          </div>
        </Reveal>
      </form>
    </div>
  );
}
