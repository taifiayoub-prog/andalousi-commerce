import type { ProductCategory } from "@/lib/products";

export const CATEGORY_OPTIONS: { value: ProductCategory | "all"; label: string; labelAr: string }[] =
  [
    { value: "all", label: "All", labelAr: "الكل" },
    { value: "apparel", label: "Apparel", labelAr: "أزياء" },
    { value: "bags", label: "Bags", labelAr: "حقائب" },
    { value: "home", label: "Home", labelAr: "المنزل" },
  ];

export function categoryFromParam(value: string | null): ProductCategory | "all" {
  if (value === "apparel" || value === "bags" || value === "home") return value;
  return "all";
}
