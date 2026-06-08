"use client";

import React from "react";

const services = [
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-[#0f172a]">
        <rect x="3" y="3" width="18" height="18" rx="4" stroke="currentColor" strokeWidth="2" />
        <line x1="12" y1="3" x2="12" y2="21" stroke="currentColor" strokeWidth="2" />
        <line x1="3" y1="12" x2="21" y2="12" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 3" />
        <rect x="6" y="6" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
    title: "Pro-Grade Play",
    description: "High-performance surfaces engineered for competitive rallies and casual hangouts.",
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-[#0f172a]">
        <rect x="3" y="3" width="18" height="18" rx="4" stroke="currentColor" strokeWidth="2" />
        <path d="M6 7L10 11M10 7L6 11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <circle cx="16" cy="16" r="2.5" stroke="currentColor" strokeWidth="2" fill="none" />
        <circle cx="16" cy="8" r="2" stroke="currentColor" strokeWidth="2" fill="none" />
        <path d="M8 15C10 15 12 14 13.5 12.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="2 2" />
        <path d="M13 11H15V13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Level Up Faster",
    description: "Personalized training from certified pros to sharpen your strategy and your shots.",
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-[#0f172a]">
        <circle cx="12" cy="8" r="3.5" stroke="currentColor" strokeWidth="2" fill="none" />
        <path d="M6 19c0-3 3-5 6-5s6 2 6 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <circle cx="7" cy="10" r="2.5" stroke="currentColor" strokeWidth="1.5" fill="none" />
        <path d="M3 18c0-2 2-3.5 4-3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="17" cy="10" r="2.5" stroke="currentColor" strokeWidth="1.5" fill="none" />
        <path d="M21 18c0-2-2-3.5-4-3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    title: "More Than Just Games",
    description: "Plug into a high-energy community with regular leagues, social mixers, and events.",
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-[#0f172a]">
        <path d="M5 9V7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <rect x="3" y="9" width="18" height="10" rx="3" stroke="currentColor" strokeWidth="2" />
        <path d="M7 13h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M12 5v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
    title: "Top-Tier Gear",
    description: "Access high-quality paddles, balls, and premium rental equipment to play your absolute best.",
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-[#0f172a]">
        <rect x="3" y="4" width="18" height="16" rx="3" stroke="currentColor" strokeWidth="2" />
        <line x1="3" y1="9" x2="21" y2="9" stroke="currentColor" strokeWidth="2" />
        <line x1="8" y1="2" x2="8" y2="6" stroke="currentColor" strokeWidth="2" />
        <line x1="16" y1="2" x2="16" y2="6" stroke="currentColor" strokeWidth="2" />
        <path d="M9 15l2 2 4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Flexible Booking",
    description: "Reserve courts easily with our instant booking system and friendly cancellation policies.",
  },
];

const Facilities = () => {
  return (
    <section className="bg-white text-black py-20 px-4 font-poppins">
      <div className="max-w-6xl mx-auto text-center">
        {/* Title */}
        <h2 className="text-4xl font-bold mb-4 text-[#0f172a]">
          Discover Our <span className="text-[#a3e635]">Services</span>
        </h2>
        <p className="text-gray-500 mb-16 max-w-3xl mx-auto text-base">
          From top-tier pro-grade courts to expert training sessions and seamless instant reservations, 
          discover everything you need to enjoy and level up your sports journey.
        </p>

        {/* First Row: 3 items */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-5xl mx-auto mb-12">
          {services.slice(0, 3).map((item, index) => (
            <div
              key={index}
              className="flex flex-col items-center text-center p-4 transition-all duration-300"
            >
              {/* Icon Container */}
              <div className="w-20 h-20 rounded-[24px] bg-[#f8fafc] flex items-center justify-center mb-5 border border-[#e2e8f0] shadow-sm">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold text-[#0f172a] mb-2.5">
                {item.title}
              </h3>
              <p className="text-sm text-gray-500 max-w-xs leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Second Row: 2 items centered */}
        <div className="flex flex-col md:flex-row justify-center gap-12 md:gap-24 max-w-4xl mx-auto">
          {services.slice(3).map((item, index) => (
            <div
              key={index}
              className="w-full md:w-[30%] flex flex-col items-center text-center p-4 transition-all duration-300"
            >
              {/* Icon Container */}
              <div className="w-20 h-20 rounded-[24px] bg-[#f8fafc] flex items-center justify-center mb-5 border border-[#e2e8f0] shadow-sm">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold text-[#0f172a] mb-2.5">
                {item.title}
              </h3>
              <p className="text-sm text-gray-500 max-w-xs leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Facilities;
