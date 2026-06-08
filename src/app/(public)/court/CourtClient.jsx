"use client";

import React, { useState } from "react";
import CourtCard from "@/components/court/CourtCard";
import Loading from "@/components/ui/Loading";
import ModernPagination from "@/components/ui/ModernPagination";
import { useGetAvailableCourtsQuery } from "@/redux/api/courtsApi";

export default function CourtClient() {
  const [page, setPage] = useState(1);
  const itemsPerPage = 6;

  const { data: courts = [], isLoading } = useGetAvailableCourtsQuery();

  if (isLoading) return <Loading />;

  const startIndex = (page - 1) * itemsPerPage;
  const paginatedCourts = courts.slice(startIndex, startIndex + itemsPerPage);
  const totalPages = Math.ceil(courts.length / itemsPerPage);

  return (
    <div className="w-11/12 mx-auto py-20 text-black bg-white">
      <h1 className="text-xl md:text-3xl flex items-center gap-1 font-bold mb-6">
        Available {courts.length}{" "}
        <span className="text-primary font-poppins">Courts</span>
      </h1>

      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
        {paginatedCourts.map((court) => (
          <CourtCard key={court._id} court={court} />
        ))}
      </div>

      <ModernPagination
        pageCount={totalPages}
        onPageChange={({ selected }) => setPage(selected + 1)}
        forcePage={page - 1}
        layoutId="court-pagination"
      />
    </div>
  );
}
