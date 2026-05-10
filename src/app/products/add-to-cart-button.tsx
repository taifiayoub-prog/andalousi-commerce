"use client";

import { useCart } from "@/components/cart-context";

export function AddToCartButton({ productId }: { productId: string }) {
  const { addItem } = useCart();
  return (
    <button
      type="button"
      data-testid="add-to-cart"
      onClick={() => addItem(productId, 1)}
      className="rounded-full bg-gradient-to-l from-[#c9a227] to-[#8a7020] px-8 py-3 text-sm font-semibold text-[#0a0c12] shadow-gold transition hover:brightness-105"
    >
      أضف للعربة
    </button>
  );
}
