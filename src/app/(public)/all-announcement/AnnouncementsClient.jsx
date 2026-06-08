"use client";

import React, { useState } from "react";
import { FaFilter, FaClipboardList } from "react-icons/fa";
import { MdAnnouncement } from "react-icons/md";
import ModernPagination from "@/components/ui/ModernPagination";
import { motion } from "framer-motion";
import ShowAnnouncementCard from "@/components/announcement/ShowAnnouncementCard";
import { useGetPublicAnnouncementsQuery } from "@/redux/api/announcementsApi";

const CATEGORIES = ["All", "General", "Event", "Alert", "Maintenance", "Update"];
const ITEMS_PER_PAGE = 6;

export default function AnnouncementsClient() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [currentPage, setCurrentPage] = useState(0);

  const { data = { count: 0, data: [] }, isLoading } =
    useGetPublicAnnouncementsQuery(selectedCategory);

  const announcements = data.data || [];
  const totalCount = data.count || 0;
  const offset = currentPage * ITEMS_PER_PAGE;
  const currentItems = announcements.slice(offset, offset + ITEMS_PER_PAGE);

  return (
    <section className="py-20 w-full bg-[#faf8f5] text-gray-900">
      <div className="w-11/12 mx-auto space-y-10">
        {/* Top bar */}
        <div className="flex flex-wrap sm:flex-row justify-between items-center gap-4 bg-white border border-gray-200/60 py-4 px-6 rounded-lg shadow-sm">
          <h2 className="text-xl md:text-3xl font-bold flex items-center gap-2 text-gray-900">
            <FaClipboardList /> Show All {totalCount}{" "}
            <span className="text-[#a3e635] font-poppins">Announcements</span>
          </h2>

          <div className="flex items-center gap-2">
            <FaFilter className="text-gray-500" />
            <select
              value={selectedCategory}
              onChange={(e) => {
                setSelectedCategory(e.target.value);
                setCurrentPage(0);
              }}
              className="focus:border-[#a3e635] border border-gray-300 py-2 px-3 text-sm bg-white text-gray-800 rounded focus:outline-none"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
        </div>

        {currentItems.length === 0 && !isLoading ? (
          <div className="text-center text-gray-500 py-20 flex flex-col items-center bg-white border border-gray-200/60 rounded-lg shadow-sm">
            <MdAnnouncement className="text-6xl text-[#a3e635] mb-4" />
            <p className="text-lg font-semibold">
              No announcements found for category: {selectedCategory}
            </p>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 xl:grid-cols-2 gap-6"
          >
            {currentItems.map((announcement) => (
              <ShowAnnouncementCard
                key={announcement._id}
                announcement={announcement}
              />
            ))}
          </motion.div>
        )}

        <ModernPagination
          pageCount={Math.ceil(announcements.length / ITEMS_PER_PAGE)}
          onPageChange={({ selected }) => setCurrentPage(selected)}
          forcePage={currentPage}
          layoutId="announcements-public-pagination"
        />
      </div>
    </section>
  );
}
