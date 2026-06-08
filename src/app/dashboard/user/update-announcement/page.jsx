"use client";

import React, { useState } from "react";
import Loading from "@/components/ui/Loading";
import ShowAnnouncementCard from "@/components/announcement/ShowAnnouncementCard";
import ModernPagination from "@/components/ui/ModernPagination";
import { motion } from "framer-motion";
import { FaClipboardList } from "react-icons/fa";
import { MdAnnouncement } from "react-icons/md";
import { useGetAnnouncementsByCategoryQuery } from "@/redux/api/announcementsApi";

const ITEMS_PER_PAGE = 6;

const UserAnnouncement = () => {
  const [currentPage, setCurrentPage] = useState(1);

  const {
    data: updates = [],
    isLoading,
    isFetching,
  } = useGetAnnouncementsByCategoryQuery("Update");

  if (isLoading || isFetching) return <Loading />;

  const totalPages = Math.ceil(updates.length / ITEMS_PER_PAGE);
  const paginatedUpdates = updates.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  return (
    <div className="w-11/12 mx-auto py-10 space-y-8">
      {/* ── Header bar ── */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-zinc-900/60 border border-zinc-800/80 px-6 py-4 rounded-2xl shadow-md">
        <h2 className="text-2xl md:text-3xl font-bold text-white flex items-center gap-2">
          <FaClipboardList className="text-[#a3e635]" />
          Latest{" "}
          <span className="text-[#a3e635] font-poppins">Updates</span>
          <span className="text-zinc-400 text-lg font-normal ml-1">
            ({updates.length})
          </span>
        </h2>
      </div>

      {/* ── Cards ── */}
      {paginatedUpdates.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 bg-zinc-900/40 border border-zinc-800 rounded-2xl text-center">
          <MdAnnouncement className="text-5xl text-[#a3e635]/85 mb-4" />
          <p className="text-zinc-400 font-semibold">
            No update announcements available at this time.
          </p>
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="grid grid-cols-1 xl:grid-cols-2 gap-6"
        >
          {paginatedUpdates.map((announcement) => (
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
          layoutId="user-announcement-pagination"
        />
      )}
    </div>
  );
};

export default UserAnnouncement;
