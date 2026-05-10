"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

type StorefrontUI = {
  cartOpen: boolean;
  setCartOpen: (v: boolean) => void;
  previewId: string | null;
  setPreviewId: (id: string | null) => void;
};

const Ctx = createContext<StorefrontUI | null>(null);

export function StorefrontUIProvider({ children }: { children: ReactNode }) {
  const [cartOpen, setCartOpen] = useState(false);
  const [previewId, setPreviewId] = useState<string | null>(null);

  const value = useMemo(
    () => ({
      cartOpen,
      setCartOpen,
      previewId,
      setPreviewId,
    }),
    [cartOpen, previewId]
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useStorefrontUI() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useStorefrontUI must be used within StorefrontUIProvider");
  return v;
}

export function useSetCartOpen() {
  const { setCartOpen } = useStorefrontUI();
  return useCallback((open: boolean) => setCartOpen(open), [setCartOpen]);
}
