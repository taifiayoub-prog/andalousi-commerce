import Link from "next/link";
import { notFound } from "next/navigation";
import { PageContainer } from "@/components/page-container";
import { AddToCartButton } from "@/app/products/add-to-cart-button";
import { getProductById, formatPrice, formatPriceAr } from "@/lib/products";

type Props = { params: Promise<{ id: string }> };

export default async function ProductDetailPage({ params }: Props) {
  const { id } = await params;
  const product = getProductById(id);
  if (!product) notFound();

  return (
    <PageContainer>
      <div className="grid gap-10 lg:grid-cols-2" data-testid="product-detail">
        <div
          className={`relative aspect-[4/5] overflow-hidden rounded-3xl border border-white/[0.06] bg-gradient-to-br ${product.visual}`}
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(255,255,255,0.12),transparent_55%)]" />
        </div>
        <div className="flex flex-col gap-6">
          <Link
            href="/products"
            className="text-xs font-medium text-[#c9a227] hover:text-[#e8d48b]"
          >
            ← العودة للمجموعة
          </Link>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#c9a227]">Andalousi</p>
            <h1
              className="mt-2 font-display text-3xl leading-tight text-white sm:text-4xl"
              data-testid="product-title"
            >
              {product.nameAr}
            </h1>
            <p className="mt-2 text-sm text-zinc-500">{product.name}</p>
          </div>
          <p className="text-sm leading-relaxed text-zinc-400">{product.descriptionAr}</p>
          <p className="text-xs leading-relaxed text-zinc-600">{product.description}</p>
          <div className="flex flex-wrap items-baseline gap-3 border-y border-white/[0.06] py-6">
            <p className="font-display text-3xl text-[#e8d48b]" data-testid="product-detail-price">
              {formatPriceAr(product.priceCents)}
            </p>
            <span className="text-sm text-zinc-500 tabular-nums">{formatPrice(product.priceCents)}</span>
          </div>
          <div className="flex flex-wrap gap-3">
            <AddToCartButton productId={product.id} />
            <p className="w-full text-xs text-zinc-500">
              الدفع عند الاستلام · شحن موثوق داخل المغرب (واجهة تجريبية).
            </p>
          </div>
        </div>
      </div>
    </PageContainer>
  );
}
