"use client";

import { Navbar } from "@/app/components/layout/Navbar";
import { HeroSection } from "@/app/components/sections/HeroSection";
import { CategoriesSection } from "@/app/components/sections/CategoriesSection";
import { PopularRestaurants } from "@/app/components/sections/PopularRestaurants";
import { FeaturedOffers } from "@/app/components/sections/FeaturedOffers";

export default function Home() {
  return (
    <div data-editor-id="app/page.tsx:10:5" className="min-h-screen">
      <Navbar />
      <HeroSection />
      <CategoriesSection />
      <PopularRestaurants />
      <FeaturedOffers />
    </div>
  );
}