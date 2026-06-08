"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  FaEdit,
  FaTrash,
  FaBullhorn,
  FaCalendarAlt,
  FaExclamationTriangle,
  FaTools,
  FaSyncAlt,
} from "react-icons/fa";
import { MdLowPriority, MdPriorityHigh } from "react-icons/md";
import { BsFillLightningFill } from "react-icons/bs";

const AnnouncementCard = ({ announcement, onEdit, onDelete }) => {
  const getCategoryIcon = (category) => {
    switch (category) {
      case "General":
        return <FaBullhorn className="inline-block mr-1 text-[#a3e635]" />;
      case "Event":
        return <FaCalendarAlt className="inline-block mr-1 text-blue-400" />;
      case "Alert":
        return (
          <FaExclamationTriangle className="inline-block mr-1 text-red-500" />
        );
      case "Maintenance":
        return <FaTools className="inline-block mr-1 text-indigo-400" />;
      case "Update":
        return <FaSyncAlt className="inline-block mr-1 text-green-400" />;
      default:
        return null;
    }
  };

  const getPriorityIcon = (priority) => {
    switch (priority) {
      case "Normal":
        return <MdLowPriority className="inline-block mr-1 text-zinc-400" />;
      case "High":
        return <MdPriorityHigh className="inline-block mr-1 text-orange-400" />;
      case "Urgent":
        return (
          <BsFillLightningFill className="inline-block mr-1 text-red-500" />
        );
      default:
        return null;
    }
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return "N/A";
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="flex flex-col md:flex-row bg-zinc-900/80 rounded-2xl shadow-lg overflow-hidden border border-zinc-800/60 text-zinc-100 backdrop-blur-md"
    >
      <div className="md:w-2/5 p-4 flex items-center justify-center bg-zinc-950/30">
        <div className="relative w-full h-48">
          <Image
            src={announcement.photoUrl}
            alt={announcement.title}
            fill
            unoptimized
            sizes="(max-width: 768px) 100vw, 40vw"
            className="object-cover rounded-xl"
          />
        </div>
      </div>

      <div className="md:w-3/5 p-6 flex flex-col justify-between">
        <div className="space-y-4">
          <div className="flex justify-between items-start gap-2">
            <h3 className="text-xl font-bold text-white leading-tight line-clamp-1">{announcement.title}</h3>
            <span className="shrink-0 bg-[#a3e635]/10 text-[#a3e635] px-3 py-1 rounded-full text-[10px] font-bold border border-[#a3e635]/20">
              {formatDate(announcement.startDate)}
            </span>
          </div>

          <p className="text-xs text-zinc-400 leading-relaxed line-clamp-3">
            {announcement.description}
          </p>

          <div className="flex gap-4 text-xs font-semibold">
            <div className="flex items-center bg-zinc-950 border border-zinc-800/60 px-3 py-1.5 rounded-xl">
              {getCategoryIcon(announcement.category)}
              <span className="text-zinc-300 ml-1">{announcement.category}</span>
            </div>
            <div className="flex items-center bg-zinc-950 border border-zinc-800/60 px-3 py-1.5 rounded-xl">
              {getPriorityIcon(announcement.priority)}
              <span className="text-zinc-300 ml-1">{announcement.priority}</span>
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-zinc-800/40 mt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <p className="text-[10px] font-semibold text-zinc-500 uppercase tracking-wider">
            Ends: <span className="text-zinc-300 font-bold">{formatDate(announcement.endDate)}</span>
          </p>

          <div className="flex gap-3">
            <button
              className="flex items-center gap-1 py-1.5 px-3 bg-[#a3e635] hover:bg-[#a3e635] text-black text-xs font-bold rounded-xl transition-all duration-150 cursor-pointer"
              onClick={() => onEdit(announcement)}
            >
              <FaEdit /> <span>Edit</span>
            </button>
            <button
              className="flex items-center gap-1 py-1.5 px-3 bg-red-500/10 hover:bg-red-500 text-red-400 hover:text-white border border-red-500/20 hover:border-red-500 text-xs font-bold rounded-xl transition-all duration-150 cursor-pointer"
              onClick={() => onDelete(announcement._id)}
            >
              <FaTrash /> <span>Delete</span>
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default AnnouncementCard;
