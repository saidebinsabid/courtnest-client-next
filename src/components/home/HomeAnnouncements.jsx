"use client";

import React from "react";
import Image from "next/image";
import { useGetHomeAnnouncementsQuery } from "@/redux/api/announcementsApi";

const HomeAnnouncements = () => {
  // Admin-selected (showOnHome) announcements, max 4.
  const { data: all = [], isLoading } = useGetHomeAnnouncementsQuery();
  const announcements = all.slice(0, 4);

  const getStars = (priority) => {
    const starCount = priority === "Urgent" ? 5 : priority === "High" ? 4 : 3;
    return (
      <div className="flex gap-0.5 text-[#a3e635] text-sm">
        {Array.from({ length: 5 }).map((_, i) => (
          <span key={i}>{i < starCount ? "★" : "☆"}</span>
        ))}
      </div>
    );
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return "";
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
  };

  const renderDescription = (text) => {
    if (!text) return null;
    return text.split("\n").map((line, idx) => {
      if (!line.trim()) return <br key={idx} />;
      return (
        <p
          key={idx}
          className="text-zinc-650 text-xs md:text-sm leading-relaxed font-quicksand font-medium text-justify"
          style={{
            textAlign: "justify",
            textAlignLast: "left",
            hyphens: "auto",
            WebkitHyphens: "auto",
            msHyphens: "auto",
            wordBreak: "break-word",
          }}
        >
          {line}
        </p>
      );
    });
  };

  if (isLoading) {
    return (
      <section className="py-20 px-4 w-full bg-white text-black font-poppins">
        <div className="w-11/12 max-w-7xl mx-auto">
          {/* Skeleton Header */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-16">
            <div className="md:col-span-7 space-y-4">
              <div className="w-28 h-6 bg-gray-200 animate-pulse rounded-full" />
              <div className="w-full md:w-3/4 h-12 bg-gray-200 animate-pulse rounded-lg" />
            </div>
            <div className="md:col-span-5 flex items-end">
              <div className="w-full h-16 bg-gray-200 animate-pulse rounded-lg" />
            </div>
          </div>

          {/* Skeleton Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {Array.from({ length: 4 }).map((_, idx) => (
              <div key={idx} className="flex flex-col gap-6">
                <div className="w-full min-h-[220px] bg-gray-150 animate-pulse rounded-3xl" />
                <div className="w-full aspect-[4/3] bg-gray-150 animate-pulse rounded-3xl" />
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (announcements.length === 0) return null;

  return (
    <section className="py-20 px-4 w-full bg-white text-black font-poppins">
      <div className="w-11/12 max-w-7xl mx-auto">
        
        {/* Header Section matching reference */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-16">
          <div className="md:col-span-7">
            {/* Pill Badge */}
            <span className="inline-block bg-zinc-950 text-white px-4 py-1.5 rounded-full text-[11px] font-black uppercase tracking-wider mb-4">
              Club Updates
            </span>
            {/* Main Header */}
            <h2 className="text-4xl md:text-5xl font-black tracking-tight text-black leading-none uppercase font-poppins">
              LATEST EVENTS &<br />ANNOUNCEMENT
            </h2>
          </div>
          {/* Subheader Description */}
          <div className="md:col-span-5 flex items-end">
            <p className="text-gray-500 text-sm md:text-base leading-relaxed md:pb-2 font-quicksand font-medium">
              Welcome to the CourtNest Notice Board. Stay up-to-date with essential club updates, scheduled court maintenance notifications, upcoming member events, and exclusive announcements designed to enhance your playing experience.
            </p>
          </div>
        </div>

        {/* Masonry Grid Layout (4 columns) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-start">
          {announcements.map((item, idx) => {
            const isTextTop = idx % 2 === 0;

            const textCard = (
              <div className="w-full bg-[#f8fafc] rounded-2xl p-6 md:p-8 flex flex-col justify-between min-h-[240px] transition-all duration-300 shadow-md hover:shadow-lg">
                <div className="space-y-4">
                  {/* Category badge & stars */}
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <span className="bg-[#a3e635]/15 text-black px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider">
                      {item.category}
                    </span>
                    {getStars(item.priority)}
                  </div>
                  
                  {/* Title */}
                  <h4 className="font-poppins font-black text-base tracking-wider uppercase text-zinc-950 leading-tight">
                    {item.title}
                  </h4>

                  {/* Dates */}
                  <div className="flex items-center gap-2 text-xs text-lime-950 font-black bg-[#a3e635] px-3.5 py-1.5 rounded-tl-xl rounded-br-xl w-max shadow-sm tracking-wide uppercase font-poppins">
                    <span className="flex items-center gap-1">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-lime-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-lime-650"></span>
                      </span>
                      Active:
                    </span>
                    <span className="font-bold font-quicksand normal-case">
                      {formatDate(item.startDate)} — {formatDate(item.endDate)}
                    </span>
                  </div>

                  {/* Description */}
                  {renderDescription(item.description)}
                </div>
              </div>
            );

            const imageCard = (
              <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-md hover:shadow-lg transition-all duration-300">
                <Image
                  src={item.photoUrl}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 25vw, 25vw"
                  className="object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
            );

            return (
              <div
                key={item._id}
                className="flex flex-col gap-6"
              >
                {isTextTop ? (
                  <>
                    {textCard}
                    {imageCard}
                  </>
                ) : (
                  <>
                    {imageCard}
                    {textCard}
                  </>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HomeAnnouncements;
