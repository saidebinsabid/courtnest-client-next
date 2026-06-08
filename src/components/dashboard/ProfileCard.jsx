"use client";

import React from "react";
import { motion } from "framer-motion";

const ProfileCard = ({ name, email, photoURL, dateLabel, date }) => {
  const displayDate =
    date instanceof Date && !isNaN(date)
      ? date.toLocaleDateString("en-US", {
          year: "numeric",
          month: "long",
          day: "numeric",
        })
      : "Date not available";

  return (
    <motion.div
      className="max-w-md w-full mx-auto bg-zinc-900/80 border border-zinc-800/80 rounded-2xl shadow-xl p-8 backdrop-blur-md text-zinc-100"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      whileHover={{ y: -5, transition: { duration: 0.2 } }}
    >
      <div className="flex flex-col items-center text-center">
        {/* Glowing Avatar */}
        <div className="relative">
          <div className="absolute inset-0 rounded-full bg-[#a3e635]/20 blur-md animate-pulse" />
          <motion.img
            src={photoURL || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde"}
            alt={name}
            className="relative w-28 h-28 rounded-full border-4 border-[#a3e635] shadow-lg object-cover"
            whileHover={{ rotate: 5, scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300, damping: 15 }}
          />
        </div>

        {/* User Details */}
        <h2 className="mt-5 text-2xl font-bold tracking-tight text-white">{name || "User"}</h2>
        <p className="text-zinc-400 text-sm mt-1">{email}</p>

        {/* Date Badge */}
        <div className="mt-6 inline-flex items-center gap-2 bg-zinc-950/60 border border-zinc-800/80 px-4 py-2 rounded-xl text-xs">
          <span className="font-semibold text-[#a3e635] uppercase tracking-wider">{dateLabel}:</span>{" "}
          <span className="text-zinc-300 font-medium">{displayDate}</span>
        </div>
      </div>
    </motion.div>
  );
};

export default ProfileCard;
