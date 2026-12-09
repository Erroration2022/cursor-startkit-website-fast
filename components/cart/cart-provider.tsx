"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import type { CartLineItem, FulfillmentMethod } from "@/lib/cart-types";
import {
  DELIVERY_FEE_CENTS,
  formatCents,
  PICKUP_FEE_CENTS,
  TAX_RATE,
  type MenuItemRecord,
} from "@/lib/menu-utils";

const STORAGE_KEY = "demo-hanami-cart";
const EMPTY_CART: CartLineItem[] = [];

type CartContextValue = {
  items: CartLineItem[];
  itemCount: number;
  subtotalCents: number;
  taxCents: number;
  feeCents: number;
  totalCents: number;
  fulfillment: FulfillmentMethod;
  isOpen: boolean;
  lastAddedId: string | null;
  setFulfillment: (method: FulfillmentMethod) => void;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  addItem: (item: MenuItemRecord, quantity?: number) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  formatCents: (cents: number) => string;
};

const CartContext = createContext<CartContextValue | null>(null);

let cartListeners: Array<() => void> = [];
let cachedRaw: string | null = null;
let cachedSnapshot: CartLineItem[] = EMPTY_CART;

function emitCartChange() {
  cartListeners.forEach((listener) => listener());
}

function subscribeCart(listener: () => void) {
  const onStorage = (event: StorageEvent) => {
    if (event.key !== STORAGE_KEY) return;
    cachedRaw = null;
    listener();
  };

  if (typeof window !== "undefined") {
    window.addEventListener("storage", onStorage);
  }

  cartListeners = [...cartListeners, listener];
  return () => {
    cartListeners = cartListeners.filter((l) => l !== listener);
    if (typeof window !== "undefined") {
      window.removeEventListener("storage", onStorage);
    }
  };
}

function getCartSnapshot(): CartLineItem[] {
  if (typeof window === "undefined") return EMPTY_CART;

  const raw = window.localStorage.getItem(STORAGE_KEY);

  if (raw === cachedRaw) {
    return cachedSnapshot;
  }

  cachedRaw = raw;

  if (!raw) {
    cachedSnapshot = EMPTY_CART;
    return cachedSnapshot;
  }

  try {
    const parsed = JSON.parse(raw) as CartLineItem[];
    cachedSnapshot = Array.isArray(parsed) ? parsed : EMPTY_CART;
  } catch {
    cachedSnapshot = EMPTY_CART;
  }

  return cachedSnapshot;
}

function writeStoredCart(items: CartLineItem[]) {
  if (typeof window === "undefined") return;

  const raw = JSON.stringify(items);
  window.localStorage.setItem(STORAGE_KEY, raw);
  cachedRaw = raw;
  cachedSnapshot = items.length === 0 ? EMPTY_CART : items;
  emitCartChange();
}

export function CartProvider({ children }: { children: ReactNode }) {
  const items = useSyncExternalStore(
    subscribeCart,
    getCartSnapshot,
    () => EMPTY_CART,
  );

  const [fulfillment, setFulfillment] = useState<FulfillmentMethod>("pickup");
  const [isOpen, setIsOpen] = useState(false);
  const [lastAddedId, setLastAddedId] = useState<string | null>(null);

  const addItem = useCallback((item: MenuItemRecord, quantity = 1) => {
    const current = getCartSnapshot();
    const existing = current.find((line) => line.id === item.id);

    const next = existing
      ? current.map((line) =>
          line.id === item.id
            ? { ...line, quantity: line.quantity + quantity }
            : line,
        )
      : [
          ...current,
          {
            id: item.id,
            name: item.name,
            nameJa: item.nameJa,
            priceCents: item.priceCents,
            priceDisplay: item.price,
            category: item.category,
            quantity,
          },
        ];

    writeStoredCart(next);
    setLastAddedId(item.id);
    setIsOpen(true);
    window.setTimeout(() => setLastAddedId(null), 600);
  }, []);

  const removeItem = useCallback((id: string) => {
    writeStoredCart(getCartSnapshot().filter((line) => line.id !== id));
  }, []);

  const updateQuantity = useCallback((id: string, quantity: number) => {
    const current = getCartSnapshot();
    const next =
      quantity <= 0
        ? current.filter((line) => line.id !== id)
        : current.map((line) =>
            line.id === id ? { ...line, quantity } : line,
          );

    writeStoredCart(next);
  }, []);

  const clearCart = useCallback(() => {
    writeStoredCart([]);
  }, []);

  const subtotalCents = useMemo(
    () => items.reduce((sum, line) => sum + line.priceCents * line.quantity, 0),
    [items],
  );

  const feeCents =
    fulfillment === "delivery" ? DELIVERY_FEE_CENTS : PICKUP_FEE_CENTS;
  const taxCents = Math.round((subtotalCents + feeCents) * TAX_RATE);
  const totalCents = subtotalCents + feeCents + taxCents;
  const itemCount = items.reduce((sum, line) => sum + line.quantity, 0);

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      itemCount,
      subtotalCents,
      taxCents,
      feeCents,
      totalCents,
      fulfillment,
      isOpen,
      lastAddedId,
      setFulfillment,
      openCart: () => setIsOpen(true),
      closeCart: () => setIsOpen(false),
      toggleCart: () => setIsOpen((open) => !open),
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
      formatCents,
    }),
    [
      items,
      itemCount,
      subtotalCents,
      taxCents,
      feeCents,
      totalCents,
      fulfillment,
      isOpen,
      lastAddedId,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within CartProvider");
  }
  return context;
}
