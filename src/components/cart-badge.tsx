"use client";

import { useCartItemCount } from "@/components/cart-context";

export function CartBadge() {
  const count = useCartItemCount();
  return (
    <span
      className={
        count === 0
          ? "sr-only ms-1 tabular-nums"
          : "ms-1 rounded-full bg-[#c9a227] px-2 py-0.5 text-[11px] font-semibold text-[#0a0c12]"
      }
      data-testid="cart-badge"
    >
      {count}
    </span>
  );
}
