"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaRegCopy, FaCheck, FaRegCalendarAlt } from "react-icons/fa";

const ShowCouponCard = ({ coupon }) => {
  const { code, value, minAmount, startDate, endDate, description } = coupon;
  const [copied, setCopied] = useState(false);

  const formatDate = (dateStr) => {
    if (!dateStr) return "N/A";
    return new Date(dateStr).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* clipboard not available */
    }
  };

  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
      className="group relative h-full overflow-hidden rounded-2xl bg-white border border-zinc-200/80 shadow-[0_10px_40px_-18px_rgba(0,0,0,0.25)] hover:shadow-[0_18px_50px_-18px_rgba(0,0,0,0.3)] transition-shadow"
    >
      {/* Lime accent edge */}
      <div className="absolute inset-y-0 left-0 w-1.5 bg-[#a3e635]" />

      <div className="p-6 pl-7 flex flex-col h-full">
        {/* Top: save badge + min */}
        <div className="flex items-center justify-between">
          <span className="inline-flex items-baseline gap-1 rounded-full bg-[#a3e635] text-zinc-900 px-3 py-1 text-xs font-extrabold uppercase tracking-wider">
            Save {value}%
          </span>
          <span className="text-[11px] font-semibold text-zinc-400">
            min ${minAmount || 0}
          </span>
        </div>

        {/* Code box with copy */}
        <div className="mt-5 flex items-center justify-between gap-3 rounded-xl border-2 border-dashed border-zinc-300 bg-zinc-50 px-4 py-3">
          <span className="font-mono text-xl font-extrabold tracking-[0.18em] text-zinc-900 truncate">
            {code}
          </span>
          <button
            type="button"
            onClick={handleCopy}
            aria-label="Copy code"
            className={`shrink-0 h-9 w-9 rounded-lg flex items-center justify-center transition-all cursor-pointer ${
              copied
                ? "bg-[#a3e635] text-zinc-900"
                : "bg-zinc-900 text-white hover:bg-zinc-800"
            }`}
          >
            {copied ? <FaCheck /> : <FaRegCopy />}
          </button>
        </div>

        {/* Description */}
        {description && (
          <p className="mt-4 text-sm text-zinc-500 leading-relaxed line-clamp-2">
            {description}
          </p>
        )}

        {/* Validity */}
        <div className="mt-auto pt-5">
          <div className="border-t border-dashed border-zinc-200 pt-3 flex items-center gap-2 text-[11px] font-medium text-zinc-500">
            <FaRegCalendarAlt className="text-[#a3e635]" />
            <span>
              {formatDate(startDate)} <span className="text-zinc-300">→</span>{" "}
              {formatDate(endDate)}
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ShowCouponCard;
