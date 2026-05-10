"use client";

import { HomeHero } from "@/components/andalousi/home/home-hero";
import { HomeFeatured } from "@/components/andalousi/home/home-featured";
import { HomeCategories } from "@/components/andalousi/home/home-categories";
import { HomeFlash } from "@/components/andalousi/home/home-flash";
import { HomeTrending } from "@/components/andalousi/home/home-trending";
import { HomeTrust } from "@/components/andalousi/home/home-trust";
import { HomeTestimonials } from "@/components/andalousi/home/home-testimonials";
import { HomeNewsletter } from "@/components/andalousi/home/home-newsletter";
import { HomeFooter } from "@/components/andalousi/home/home-footer";
import { StickyMobileCta } from "@/components/andalousi/sticky-mobile-cta";

export function HomeView() {
  return (
    <div className="min-h-screen bg-[#05060a]" data-testid="home-page">
      <HomeHero />
      <HomeFeatured />
      <HomeCategories />
      <HomeFlash />
      <HomeTrending />
      <HomeTrust />
      <HomeTestimonials />
      <HomeNewsletter />
      <HomeFooter />
      <StickyMobileCta />
    </div>
  );
}
