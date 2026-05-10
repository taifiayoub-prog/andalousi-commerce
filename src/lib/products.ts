export type ProductCategory = "apparel" | "bags" | "home";

export type Product = {
  id: string;
  name: string;
  nameAr: string;
  priceCents: number;
  category: ProductCategory;
  description: string;
  descriptionAr: string;
  /** Space-separated keywords for on-site search (Latin + Arabic tokens) */
  searchText: string;
  /** Tailwind gradient classes for editorial product tile */
  visual: string;
  badge?: string;
};

export const PRODUCTS: Product[] = [
  {
    id: "sku-1",
    name: "Jeté en soie — Atlas Nocturne",
    nameAr: "جيتي حرير — أطلس ليلي",
    priceCents: 189_900,
    category: "apparel",
    description:
      "Hand-finished silk twill with a deep zellige-inspired motif. Featherweight drape for Casablanca evenings.",
    descriptionAr:
      "حرير تويل منتهي يدوياً بنقش مستوحى من الزليج. سقوط خفيف لأمسيات الدار البيضاء.",
    searchText:
      "silk twill zellige jeté atlas casablanca evening حرير زليج جيتي أطلس قطن فاخر",
    visual: "from-[#1a2744] via-[#0d1526] to-[#050810]",
    badge: "محدود",
  },
  {
    id: "sku-2",
    name: "Sac 48h — Taza grainé",
    nameAr: "حقيبة 48 ساعة — تازة المحبّب",
    priceCents: 329_000,
    category: "bags",
    description:
      "Full-grain leather weekender, 20L, padded laptop sleeve. Urban backpack silhouette, airport-ready.",
    descriptionAr:
      "جلد كامل الحبّة، 20 لتر، جيب مبطّن للحاسوب. شكل حضري، جاهز للسفر والرحلات اليومية.",
    searchText:
      "weekender leather laptop 20L backpack travel airport urban حقيبة جلد تازة سفر",
    visual: "from-[#2c1810] via-[#1a0f0c] to-[#0a0605]",
    badge: "الأكثر طلباً",
  },
  {
    id: "sku-3",
    name: "Théière béton glacé — Rhamna",
    nameAr: "إبريق خرسانة بارد — الرحامنة",
    priceCents: 45_900,
    category: "home",
    description:
      "Artisan-glazed stoneware pour, stackable silhouette. For slow mornings in Fès or Rabat.",
    descriptionAr:
      "خزف حجري بطلاء حرفي، تصميم قابل للتراص. لصباح بطيء في فاس أو الرباط.",
    searchText: "stoneware teapot ceramic glaze stackable rhamna فاس إبريق خزف منزل",
    visual: "from-[#3d3d42] via-[#252528] to-[#101012]",
  },
];

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}

/** Minor MAD units (1/100 MAD) — displayed in Latin digits for cart clarity */
export function formatPrice(cents: number): string {
  return new Intl.NumberFormat("fr-MA", {
    style: "currency",
    currency: "MAD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(cents / 100);
}

/** Arabic presentation for storefront surfaces */
export function formatPriceAr(cents: number): string {
  return new Intl.NumberFormat("ar-MA", {
    style: "currency",
    currency: "MAD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(cents / 100);
}
