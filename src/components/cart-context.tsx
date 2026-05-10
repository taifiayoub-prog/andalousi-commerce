"use client";

import {
  createContext,
  useCallback,
  useContext,
  useLayoutEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type CartLine = { productId: string; quantity: number };

type CartState = {
  lines: CartLine[];
  addItem: (productId: string, quantity?: number) => void;
  setQuantity: (productId: string, quantity: number) => void;
  removeItem: (productId: string) => void;
  clear: () => void;
};

const STORAGE_KEY = "ecommerce-ai-cart";

const CartContext = createContext<CartState | null>(null);

function loadInitial(): CartLine[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (x): x is CartLine =>
        typeof x === "object" &&
        x !== null &&
        "productId" in x &&
        "quantity" in x &&
        typeof (x as CartLine).productId === "string" &&
        typeof (x as CartLine).quantity === "number"
    );
  } catch {
    return [];
  }
}

function persistLines(lines: CartLine[]) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);

  useLayoutEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- sync read from localStorage before paint
    setLines(loadInitial());
  }, []);

  const addItem = useCallback((productId: string, quantity = 1) => {
    setLines((prev) => {
      const i = prev.findIndex((l) => l.productId === productId);
      const next =
        i === -1
          ? [...prev, { productId, quantity }]
          : (() => {
              const copy = [...prev];
              copy[i] = { productId, quantity: copy[i].quantity + quantity };
              return copy;
            })();
      persistLines(next);
      return next;
    });
  }, []);

  const setQuantity = useCallback((productId: string, quantity: number) => {
    setLines((prev) => {
      const next =
        quantity <= 0
          ? prev.filter((l) => l.productId !== productId)
          : prev.map((l) => (l.productId === productId ? { ...l, quantity } : l));
      persistLines(next);
      return next;
    });
  }, []);

  const removeItem = useCallback((productId: string) => {
    setLines((prev) => {
      const next = prev.filter((l) => l.productId !== productId);
      persistLines(next);
      return next;
    });
  }, []);

  const clear = useCallback(() => {
    setLines(() => {
      persistLines([]);
      return [];
    });
  }, []);

  const value = useMemo(
    () => ({ lines, addItem, setQuantity, removeItem, clear }),
    [lines, addItem, setQuantity, removeItem, clear]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}

export function useCartItemCount() {
  const { lines } = useCart();
  return lines.reduce((n, l) => n + l.quantity, 0);
}
