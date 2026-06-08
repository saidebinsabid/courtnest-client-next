"use client";

import React from "react";
import img01 from "@/assets/why-choose-us-01.jpg";
import img02 from "@/assets/why-choose-us-02.jpg";

const WhyChooseUs = () => {
  return (
    <section className="bg-white text-black py-20 px-4 font-poppins">
      <div className="max-w-6xl mx-auto text-center">

        {/* Section Capsule Badge */}
        <div className="inline-block px-4 py-1 border border-slate-800 rounded-full text-[10px] md:text-xs font-bold text-slate-800 tracking-wider uppercase mb-5">
          Why Choose Us
        </div>

        {/* Section Header */}
        <h2 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight uppercase mb-16">
          Trusted Club With <br className="xs:hidden" /> Quality Services
        </h2>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">

          {/* Card 1 */}
          <div
            className="relative h-[400px] md:h-[460px] rounded-lg overflow-hidden shadow-lg group cursor-pointer bg-cover bg-center"
            style={{ backgroundImage: `url(${img01.src || img01})` }}
          >
            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-black/50 transition-colors duration-300 group-hover:bg-black/60" />

            {/* Content Container */}
            <div className="absolute inset-0 flex flex-col items-center justify-end pb-12 p-6 text-white text-center z-10">
              
              {/* Green Verified Check Badge (Circular Layout) */}
              <div className="w-16 h-16 mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-full h-full">
                  <circle cx="12" cy="12" r="10" fill="#a3e635" />
                  <path d="M8.5 12.5l2.5 2.5 5-5" stroke="#160501" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                </svg>
              </div>

              {/* Title */}
              <h3 className="text-xl md:text-2xl font-black uppercase tracking-wide max-w-sm leading-tight">
                Certified Courts <br /> With Consistent <br /> Comfort
              </h3>
            </div>
          </div>

          {/* Card 2 */}
          <div
            className="relative h-[400px] md:h-[460px] rounded-lg overflow-hidden shadow-lg group cursor-pointer bg-cover bg-center"
            style={{ backgroundImage: `url(${img02.src || img02})` }}
          >
            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-black/50 transition-colors duration-300 group-hover:bg-black/60" />

            {/* Content Container */}
            <div className="absolute inset-0 flex flex-col items-center justify-between py-12 px-6 text-white text-center z-10">

              {/* Top Title */}
              <h3 className="text-xl md:text-2xl font-black uppercase tracking-wide max-w-sm leading-tight mt-2">
                Highly Rated By <br /> Loyal Members
              </h3>

              {/* Bottom Rating and Review */}
              <div className="flex flex-col items-center max-w-sm mb-2">

                {/* 5 Green Stars */}
                <div className="flex gap-1 text-[#a3e635] text-2xl mb-4">
                  ★ ★ ★ ★ ★
                </div>

                {/* Meaningful Description */}
                <p className="text-xs md:text-sm text-white/90 leading-relaxed font-medium">
                  Our sports community rates us 4.9/5 stars for outstanding court maintenance, premium night lighting, and exceptional customer support.
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
