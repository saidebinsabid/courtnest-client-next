"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import {
  MdSportsTennis,
  MdSportsSoccer,
  MdSportsBasketball,
  MdSportsCricket,
  MdSportsHockey,
} from "react-icons/md";
import { GiShuttlecock } from "react-icons/gi";
import { FaCalendarAlt, FaDollarSign } from "react-icons/fa";
import { FaArrowRight } from "react-icons/fa6";
import useAuth from "@/hooks/useAuth";
import BookingModalCourt from "@/components/court/BookingModalCourt";

const CourtCard = ({ court }) => {
  const { name, image, type, slots = [], price } = court;
  const { user } = useAuth();
  const router = useRouter();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleBookingClick = () => {
    if (!user) {
      router.push("/auth/login");
      return;
    }
    setIsModalOpen(true);
  };

  const getCourtIcon = (type) => {
    switch (type.toLowerCase()) {
      case "tennis":
        return <MdSportsTennis className="text-primary" />;
      case "badminton":
        return <GiShuttlecock className="text-primary text-xl" />;
      case "football":
      case "soccer":
        return <MdSportsSoccer className="text-primary" />;
      case "cricket":
        return <MdSportsCricket className="text-primary" />;
      case "hockey":
        return <MdSportsHockey className="text-primary" />;
      case "basketball":
        return <MdSportsBasketball className="text-primary" />;
      default:
        return <MdSportsTennis className="text-primary" />;
    }
  };

  return (
    <div
      onClick={handleBookingClick}
      className="relative group overflow-hidden rounded-3xl aspect-[4/5] w-full shadow-lg border border-gray-200/60 hover:shadow-lime-400/10 transition-all duration-300 cursor-pointer"
    >
      {/* Background Image */}
      <Image
        src={image}
        alt={name}
        fill
        sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
      
      {/* Subtle overlay gradient to darken bottom part for text contrast */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent pointer-events-none" />

      {/* Floating badges at top */}
      <div className="absolute top-4 left-4 right-4 flex justify-between items-center pointer-events-none">
        {/* Type Badge */}
        <div className="flex items-center gap-1.5 bg-[#0c0c0e]/85 backdrop-blur-md border border-zinc-800/80 px-3 py-1.5 rounded-full text-[10px] font-bold text-[#a3e635] uppercase tracking-wider shadow-md">
          {getCourtIcon(type)}
          <span>{type}</span>
        </div>

        {/* Price Badge */}
        <div className="bg-[#a3e635] text-black px-3 py-1.5 rounded-full text-xs font-black shadow-md">
          ${price} / session
        </div>
      </div>

      {/* Floating Bottom Card Banner */}
      <div className="absolute bottom-4 left-4 right-4 bg-black/35 backdrop-blur-lg border border-white/15 p-4 rounded-2xl flex items-center justify-between shadow-lg">
        {/* Left Info */}
        <div className="space-y-1 pr-2 overflow-hidden flex-grow text-left">
          <h3 className="text-sm md:text-base font-extrabold tracking-wide text-white uppercase truncate">
            {name}
          </h3>
          <p className="text-[10px] text-zinc-300 font-semibold tracking-wider flex items-center gap-1">
            <FaCalendarAlt className="text-[#a3e635] text-[10px]" />
            {slots.length} {slots.length === 1 ? "Slot" : "Slots"} Available
          </p>
        </div>

        {/* Right Arrow Button */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation(); // Prevent duplicate calls
            handleBookingClick();
          }}
          className="w-12 h-12 flex items-center justify-center rounded-full bg-[#a3e635] hover:bg-[#bef264] text-black transition-all duration-300 shadow-[0_4px_12px_rgba(163,230,53,0.3)] hover:scale-105 active:scale-95 cursor-pointer shrink-0"
          aria-label="Book Court"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="3"
            stroke="currentColor"
            className="w-5 h-5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25"
            />
          </svg>
        </button>
      </div>

      {isModalOpen && (
        <BookingModalCourt
          isOpen={isModalOpen}
          setIsOpen={setIsModalOpen}
          court={court}
        />
      )}
    </div>
  );
};

export default CourtCard;
