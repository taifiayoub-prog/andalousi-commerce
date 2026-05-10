import { Suspense } from "react";
import { ProductsClient } from "@/app/products/products-client";
import { PageContainer } from "@/components/page-container";

function ProductsFallback() {
  return (
    <div className="space-y-6 py-4" data-testid="products-page">
      <div className="h-8 w-48 animate-pulse rounded-lg bg-white/5" />
      <div className="h-24 animate-pulse rounded-2xl bg-white/5" />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-80 animate-pulse rounded-2xl bg-white/5" />
        ))}
      </div>
    </div>
  );
}

export default function ProductsPage() {
  return (
    <PageContainer>
      <Suspense fallback={<ProductsFallback />}>
        <ProductsClient />
      </Suspense>
    </PageContainer>
  );
}
