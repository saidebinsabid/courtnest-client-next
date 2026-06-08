"use client";

import React from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { usePathname } from "next/navigation";

export default function PublicLayout({ children }) {
  const pathname = usePathname();
  // Pages with a full-bleed banner the navbar floats over — content starts at
  // the very top (no padding); other pages clear the fixed navbar with padding.
  const hasBanner = pathname === "/" || pathname === "/contact";

  return (
    <div className="flex flex-col min-h-screen bg-[#faf8f5] text-[#1f2937]">
      <Navbar />
      <main className={`flex-grow min-h-[calc(100vh-512px)] ${hasBanner ? "" : "pt-24 lg:pt-28"}`}>
        {children}
      </main>
      <Footer />
    </div>
  );
}
