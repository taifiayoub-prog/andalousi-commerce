import type { Metadata } from "next";
import { Syne, Tajawal } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";
import { SiteHeader } from "@/components/andalousi/site-header";
import { CartDrawer } from "@/components/andalousi/cart-drawer";
import { ProductQuickPreview } from "@/components/andalousi/product-quick-preview";
import { WhatsAppFab } from "@/components/andalousi/whatsapp-fab";

/** Every weight Google exposes for Tajawal via `next/font/google` (no 600). */
type TajawalWeight = "200" | "300" | "400" | "500" | "700" | "800" | "900";

const TAJAWAL_WEIGHTS = ["300", "400", "500", "700", "800"] as const satisfies readonly TajawalWeight[];

const tajawal = Tajawal({
  subsets: ["arabic", "latin"],
  weight: [...TAJAWAL_WEIGHTS],
  variable: "--font-tajawal",
  display: "swap",
  adjustFontFallback: true,
});

const syne = Syne({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-syne",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Andalousi — أناقة مغربية معاصرة",
    template: "%s · Andalousi",
  },
  description:
    "متجر إلكتروني فاخر للمغرب: أزياء، حقائب، وقطع منزلية مختارة. الدفع عند الاستلام وتوصيل سريع.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className={`${tajawal.variable} ${syne.variable}`}>
      <body className="min-h-screen bg-[#05060a] font-sans antialiased text-zinc-100">
        <Providers>
          <SiteHeader />
          <CartDrawer />
          <ProductQuickPreview />
          <main className="min-h-[60vh]">{children}</main>
          <WhatsAppFab />
        </Providers>
      </body>
    </html>
  );
}
