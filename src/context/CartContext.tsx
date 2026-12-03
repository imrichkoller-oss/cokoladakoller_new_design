"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { CartItem, StoreSettings } from "@/lib/types";

interface AppliedCoupon {
  code: string;
  description: string | null;
  discount_type: "percent" | "fixed";
  discount_value: number;
  discount_amount: number;
}

interface CartContextValue {
  items: CartItem[];
  itemCount: number;
  subtotal: number;
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addItem: (item: Omit<CartItem, "quantity">, qty?: number) => void;
  updateQuantity: (productId: number, qty: number) => void;
  removeItem: (productId: number) => void;
  clearCart: () => void;
  giftWrapping: boolean;
  setGiftWrapping: (v: boolean) => void;
  giftNote: string;
  setGiftNote: (v: string) => void;
  coupon: AppliedCoupon | null;
  setCoupon: (c: AppliedCoupon | null) => void;
  settings: StoreSettings;
}

const DEFAULT_SETTINGS: StoreSettings = {
  min_order_amount: 15,
  free_shipping_threshold: 45,
  gift_wrapping_enabled: true,
  gift_wrapping_price: 3.5,
  gift_wrapping_label: "Luxusné darčekové balenie so zlatou stuhou a ručne písaným venovaním",
  vat_rate: 23,
  bank_iban: "SK2411000000002943006650",
  bank_bic: "TATRSKBX",
  bank_recipient: "Čokoláda Koller, s.r.o.",
  heat_notice_enabled: true,
  heat_notice_text:
    "Ručne temperovaná čokoláda je citlivá na vysoké teploty — v teplých dňoch prispôsobujeme termín odoslania počasiu, aby k vám dorazila v dokonalej kondícii.",
  contact_email: "obchod@cokoladakoller.sk",
  contact_phone: "+421 903 717 205",
};

const STORAGE_KEY = "cokoladakoller_cart_v1";

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [giftWrapping, setGiftWrapping] = useState(false);
  const [giftNote, setGiftNote] = useState("");
  const [coupon, setCoupon] = useState<AppliedCoupon | null>(null);
  const [settings, setSettings] = useState<StoreSettings>(DEFAULT_SETTINGS);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed.items)) setItems(parsed.items);
        if (typeof parsed.giftWrapping === "boolean") setGiftWrapping(parsed.giftWrapping);
        if (typeof parsed.giftNote === "string") setGiftNote(parsed.giftNote);
      }
    } catch {
      // ignore invalid storage
    }
    setHydrated(true);

    fetch("/api/checkout/options")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.settings) setSettings(data.settings);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ items, giftWrapping, giftNote })
      );
    } catch {
      // ignore quota errors
    }
  }, [items, giftWrapping, giftNote, hydrated]);

  const addItem = (item: Omit<CartItem, "quantity">, qty = 1) => {
    setItems((prev) => {
      const idx = prev.findIndex((x) => x.productId === item.productId);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], quantity: next[idx].quantity + qty };
        return next;
      }
      return [...prev, { ...item, quantity: qty }];
    });
    setIsOpen(true);
  };

  const updateQuantity = (productId: number, qty: number) => {
    if (qty <= 0) {
      setItems((prev) => prev.filter((x) => x.productId !== productId));
      return;
    }
    setItems((prev) =>
      prev.map((x) => (x.productId === productId ? { ...x, quantity: qty } : x))
    );
  };

  const removeItem = (productId: number) => {
    setItems((prev) => prev.filter((x) => x.productId !== productId));
  };

  const clearCart = () => {
    setItems([]);
    setGiftWrapping(false);
    setGiftNote("");
    setCoupon(null);
  };

  const subtotal = useMemo(
    () =>
      Number(
        items.reduce((sum, item) => sum + item.price * item.quantity, 0).toFixed(2)
      ),
    [items]
  );

  const itemCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  return (
    <CartContext.Provider
      value={{
        items,
        itemCount,
        subtotal,
        isOpen,
        openCart: () => setIsOpen(true),
        closeCart: () => setIsOpen(false),
        addItem,
        updateQuantity,
        removeItem,
        clearCart,
        giftWrapping,
        setGiftWrapping,
        giftNote,
        setGiftNote,
        coupon,
        setCoupon,
        settings,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
