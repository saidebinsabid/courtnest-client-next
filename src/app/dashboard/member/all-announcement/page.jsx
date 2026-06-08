"use client";

import React, { useState } from "react";
import Loading from "@/components/ui/Loading";
import ShowAnnouncementCard from "@/components/announcement/ShowAnnouncementCard";
import ModernPagination from "@/components/ui/ModernPagination";
import { motion } from "framer-motion";
import { FaFilter, FaClipboardList } from "react-icons/fa";
import { MdAnnouncement } from "react-icons/md";
import { useGetAnnouncementsQuery } from "@/redux/api/announcementsApi";

const CATEGORIES = ["All", "General", "Event", "Alert", "Maintenance", "Update"];
const ITEMS_PER_PAGE = 6;

const MemberAnnouncement = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  const { data: announcements = [], isLoading, isFetching } = useGetAnnouncementsQuery();

  if (isLoading || isFetching) return <Loading />;

  const filtered =
    selectedCategory === "All"
      ? announcements
      : announcements.filter((a) => a.category === selectedCategory);

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginatedData = filtered.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const handleCategory = (cat) => {
    setSelectedCategory(cat);
    setCurrentPage(1);
  };

  return (
    <div className="w-11/12 mx-auto py-10 space-y-8">
      {/* ── Header bar ── */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-zinc-900/60 border border-zinc-800/80 px-6 py-4 rounded-2xl shadow-md">
        <h2 className="text-2xl md:text-3xl font-bold text-white flex items-center gap-2">
          <FaClipboardList className="text-[#a3e635]" />
          All{" "}
          <span className="text-[#a3e635] font-poppins">
            Announcements
          </span>
          <span className="text-zinc-400 text-lg font-normal ml-1">
            ({filtered.length})
          </span>
        </h2>

        {/* Category filter */}
        <div className="flex items-center gap-2">
          <FaFilter className="text-zinc-500 shrink-0" />
          <select
            value={selectedCategory}
            onChange={(e) => handleCategory(e.target.value)}
            className="select select-sm bg-zinc-950 border-zinc-700 text-zinc-100 focus:border-[#a3e635] focus:outline-none rounded-lg px-3 py-1.5 text-sm"
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* ── Cards ── */}
      {paginatedData.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 bg-zinc-900/40 border border-zinc-800 rounded-2xl text-center">
          <MdAnnouncement className="text-5xl text-[#a3e635]/85 mb-4" />
          <p className="text-zinc-400 font-semibold">
            No announcements found
            {selectedCategory !== "All" ? ` for "${selectedCategory}"` : ""}.
          </p>
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="grid grid-cols-1 xl:grid-cols-2 gap-6"
        >
          {paginatedData.map((announcement) => (
            <ShowAnnouncementCard
              key={announcement._id}
              announcement={announcement}
            />
          ))}
        </motion.div>
      )}

      {totalPages > 1 && (
        <ModernPagination
          pageCount={totalPages}
          onPageChange={({ selected }) => setCurrentPage(selected + 1)}
          forcePage={currentPage - 1}
          layoutId="member-all-announcements-pagination"
        />
      )}
    </div>
  );
};

export default MemberAnnouncement;
