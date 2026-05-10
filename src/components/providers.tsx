"use client";

import type { ReactNode } from "react";
import { CartProvider } from "@/components/cart-context";
import { StorefrontUIProvider } from "@/components/storefront-ui";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <CartProvider>
      <StorefrontUIProvider>{children}</StorefrontUIProvider>
    </CartProvider>
  );
}
