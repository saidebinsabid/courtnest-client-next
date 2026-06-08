"use client";

import React, { useState } from "react";
import Image from "next/image";
import { FaBullhorn, FaCalendarAlt, FaExclamationTriangle, FaTools, FaSyncAlt } from "react-icons/fa";
import { MdLowPriority, MdPriorityHigh } from "react-icons/md";
import { BsFillLightningFill } from "react-icons/bs";
import { motion } from "framer-motion";
import DescriptionModal from "@/components/announcement/DescriptionModal";

const ShowAnnouncementCard = ({ announcement }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const getCategoryIcon = (category) => {
    switch (category) {
      case "General": return <FaBullhorn className="text-[#a3e635]" />;
      case "Event": return <FaCalendarAlt className="text-sky-400" />;
      case "Alert": return <FaExclamationTriangle className="text-red-400" />;
      case "Maintenance": return <FaTools className="text-indigo-300" />;
      case "Update": return <FaSyncAlt className="text-emerald-400" />;
      default: return <FaBullhorn className="text-[#a3e635]" />;
    }
  };

  const getPriorityIcon = (priority) => {
    switch (priority) {
      case "Normal": return <MdLowPriority className="text-zinc-300" />;
      case "High": return <MdPriorityHigh className="text-orange-400" />;
      case "Urgent": return <BsFillLightningFill className="text-red-400" />;
      default: return <MdLowPriority className="text-zinc-300" />;
    }
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return "N/A";
    return new Date(dateStr).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        whileHover={{ y: -6 }}
        onClick={() => setIsModalOpen(true)}
        className="group relative overflow-hidden rounded-2xl h-[360px] w-full cursor-pointer border border-black/5 shadow-lg"
      >
        {/* Background image */}
        <Image
          src={announcement.photoUrl}
          alt={announcement.title}
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/10" />

        {/* Top: active-notice date range */}
        <div className="absolute top-4 left-4 right-4 flex justify-between items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-black/50 backdrop-blur-sm border border-white/15 px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-white">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-lime-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#a3e635]" />
            </span>
            Active
          </span>
          <span className="rounded-full bg-[#a3e635] text-black px-3 py-1.5 text-[10px] font-black shadow">
            {formatDate(announcement.startDate)} — {formatDate(announcement.endDate)}
          </span>
        </div>

        {/* Bottom: title + meta */}
        <div className="absolute inset-x-0 bottom-0 p-5 space-y-3">
          <h3 className="text-white font-extrabold text-lg md:text-xl leading-tight uppercase tracking-tight line-clamp-2">
            {announcement.title}
          </h3>
          <p className="text-xs text-zinc-300 leading-relaxed line-clamp-2">
            {announcement.description}
          </p>
          <div className="flex flex-wrap gap-2 text-[10px] font-semibold">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/15 px-3 py-1 text-white/90">
              {getCategoryIcon(announcement.category)} {announcement.category}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/15 px-3 py-1 text-white/90">
              {getPriorityIcon(announcement.priority)} {announcement.priority}
            </span>
          </div>
        </div>
      </motion.div>

      <DescriptionModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        description={announcement.description}
      />
    </>
  );
};

export default ShowAnnouncementCard;
