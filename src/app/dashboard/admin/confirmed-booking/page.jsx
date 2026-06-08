"use client";

import React, { useState } from "react";
import { MdOutlineEventBusy } from "react-icons/md";
import AdminConfirmedBookingTable from "@/components/booking/AdminConfirmedBookingTable";
import AdminRoute from "@/routes/AdminRoute";
import { useGetConfirmedBookingsQuery } from "@/redux/api/bookingsApi";

const AdminConfirmedBookingPage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [query, setQuery] = useState("");

  const { data: bookings = [], isLoading } = useGetConfirmedBookingsQuery();

  const filteredBookings = bookings.filter((booking) => {
    const lower = query.toLowerCase();
    return (
      booking?.courtName?.toLowerCase().includes(lower) ||
      booking?.userName?.toLowerCase().includes(lower)
    );
  });

  if (isLoading) return <div className="text-center py-10 text-zinc-400">Loading...</div>;

  return (
    <AdminRoute>
      <div className="w-full max-w-7xl mx-auto space-y-6 py-6 text-zinc-100">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white">Confirmed Bookings</h1>
          <p className="text-zinc-400 text-sm mt-1">Review all paid booking requests and payments.</p>
        </div>

        {/* Search Bar */}
        <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
          <input
            type="text"
            placeholder="Search by Court or User Name"
            className="w-full sm:w-1/3 px-4 py-3 bg-zinc-900 border border-zinc-800 rounded-xl text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-[#a3e635] transition-all duration-200"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") setQuery(searchTerm);
            }}
          />
          <button
            onClick={() => setQuery(searchTerm)}
            className="w-full sm:w-auto bg-[#a3e635] hover:bg-[#bef264] text-black px-5 py-3 rounded-xl font-bold text-sm transition-all duration-150 cursor-pointer shadow"
          >
            Search
          </button>
        </div>

        {filteredBookings.length > 0 ? (
          <div className="pt-2">
            <AdminConfirmedBookingTable bookings={filteredBookings} />
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center text-center py-20 bg-zinc-900/40 border border-zinc-850 rounded-2xl">
            <MdOutlineEventBusy className="text-5xl text-[#a3e635]/85 mb-4" />
            <h2 className="text-xl font-semibold text-white">No confirmed bookings</h2>
            <p className="text-zinc-500 text-sm mt-1">No court bookings have been paid for yet.</p>
          </div>
        )}
      </div>
    </AdminRoute>
  );
};

export default AdminConfirmedBookingPage;
