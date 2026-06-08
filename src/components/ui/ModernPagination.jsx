"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

const ModernPagination = ({ pageCount, onPageChange, forcePage = 0, layoutId = "active-pill" }) => {
  const pathname = usePathname();
  const isDark = pathname?.includes("/dashboard");

  if (pageCount <= 1) return null;

  // Generate pagination items
  const getPageNumbers = () => {
    const pages = [];
    const maxVisible = 5;
    
    if (pageCount <= maxVisible) {
      for (let i = 0; i < pageCount; i++) pages.push(i);
    } else {
      // Always include first page
      pages.push(0);
      
      const start = Math.max(1, forcePage - 1);
      const end = Math.min(pageCount - 2, forcePage + 1);
      
      if (start > 1) {
        pages.push("ellipsis-start");
      }
      
      for (let i = start; i <= end; i++) {
        pages.push(i);
      }
      
      if (end < pageCount - 2) {
        pages.push("ellipsis-end");
      }
      
      // Always include last page
      pages.push(pageCount - 1);
    }
    return pages;
  };

  const handlePageClick = (pageIndex) => {
    if (pageIndex >= 0 && pageIndex < pageCount) {
      onPageChange({ selected: pageIndex });
      if (typeof window !== "undefined") {
        window.scrollTo({
          top: 0,
          behavior: "smooth",
        });
      }
    }
  };

  const pageNumbers = getPageNumbers();

  // Theme-specific styles
  const btnBaseClass = isDark
    ? "relative flex items-center justify-center min-w-[40px] h-10 px-3 rounded-xl text-sm font-semibold border border-zinc-850 bg-zinc-900/40 text-zinc-300 transition-colors duration-200 cursor-pointer overflow-hidden z-10"
    : "relative flex items-center justify-center min-w-[40px] h-10 px-3 rounded-xl text-sm font-semibold border border-gray-200 bg-white text-gray-700 transition-colors duration-200 cursor-pointer overflow-hidden z-10";

  const arrowBtnClass = isDark
    ? "flex items-center justify-center w-10 h-10 rounded-xl border border-zinc-850 bg-zinc-900/40 text-zinc-300 transition-colors hover:bg-zinc-800 hover:text-white cursor-pointer"
    : "flex items-center justify-center w-10 h-10 rounded-xl border border-gray-200 bg-white text-gray-700 transition-colors hover:bg-gray-50 hover:text-black cursor-pointer";

  const ellipsisClass = isDark ? "text-zinc-500 px-2 select-none" : "text-gray-400 px-2 select-none";

  return (
    <nav className="flex items-center justify-center gap-2 py-4 select-none">
      {/* Previous Button */}
      <motion.button
        type="button"
        disabled={forcePage === 0}
        onClick={() => handlePageClick(forcePage - 1)}
        className={`${arrowBtnClass} ${forcePage === 0 ? "opacity-30 pointer-events-none" : ""}`}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <motion.span
          animate={forcePage === 0 ? {} : { x: [0, -3, 0] }}
          transition={{ repeat: Infinity, repeatDelay: 3, duration: 0.8 }}
          className="flex items-center"
        >
          <FiChevronLeft size={18} />
        </motion.span>
      </motion.button>

      {/* Page Numbers */}
      <div className="flex items-center gap-1.5">
        {pageNumbers.map((page, idx) => {
          if (typeof page === "string") {
            return (
              <span key={`ellipsis-${idx}`} className={ellipsisClass}>
                •••
              </span>
            );
          }

          const isActive = page === forcePage;

          return (
            <motion.button
              key={`page-${page}`}
              type="button"
              onClick={() => handlePageClick(page)}
              className={btnBaseClass}
              whileHover={{ scale: 1.05, y: -1 }}
              whileTap={{ scale: 0.95 }}
            >
              {/* Sliding Active Pill */}
              {isActive && (
                <motion.div
                  layoutId={layoutId}
                  className="absolute inset-0 bg-[#a3e635] rounded-xl -z-10 shadow-md shadow-[#a3e635]/20"
                  transition={{ type: "spring", stiffness: 350, damping: 25 }}
                />
              )}
              
              <span
                className={`relative z-10 font-bold transition-colors duration-200 ${
                  isActive ? "text-zinc-950 font-extrabold" : isDark ? "text-zinc-300" : "text-gray-700"
                }`}
              >
                {page + 1}
              </span>
            </motion.button>
          );
        })}
      </div>

      {/* Next Button */}
      <motion.button
        type="button"
        disabled={forcePage === pageCount - 1}
        onClick={() => handlePageClick(forcePage + 1)}
        className={`${arrowBtnClass} ${forcePage === pageCount - 1 ? "opacity-30 pointer-events-none" : ""}`}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <motion.span
          animate={forcePage === pageCount - 1 ? {} : { x: [0, 3, 0] }}
          transition={{ repeat: Infinity, repeatDelay: 3, duration: 0.8 }}
          className="flex items-center"
        >
          <FiChevronRight size={18} />
        </motion.span>
      </motion.button>
    </nav>
  );
};

export default ModernPagination;
