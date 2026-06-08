"use client";

// This thin client shell is needed only because `dynamic({ ssr: false })` is
// forbidden in Server Components (Next 16 rule). The static sections (Hero,
// Facilities, etc.) are themselves client components, so they hydrate normally.
import dynamic from "next/dynamic";
import Hero from "@/components/home/Hero";
import Facilities from "@/components/home/Facilities";
import ServicesSection from "@/components/home/ServicesSection";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import ReviewsSection from "@/components/home/ReviewsSection";
import HomeAnnouncements from "@/components/home/HomeAnnouncements";
import DiscountCoupon from "@/components/home/DiscountCoupon";

const LocationSection = dynamic(() => import("@/components/home/LocationSection"), {
  ssr: false,
  loading: () => (
    <div className="h-[400px] w-full bg-[#0c0c0e] flex items-center justify-center text-zinc-500">
      Loading Map...
    </div>
  ),
});

export default function HomeClient() {
  return (
    <>
      <Hero />
      <Facilities />
      <ServicesSection />
      <WhyChooseUs />
      <ReviewsSection />
      <HomeAnnouncements />
      <DiscountCoupon />
      <LocationSection />
    </>
  );
}
