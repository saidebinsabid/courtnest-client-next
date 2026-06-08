"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaCheckCircle, FaTimesCircle } from "react-icons/fa";
import ModernPagination from "@/components/ui/ModernPagination";

const ITEMS_PER_PAGE = 10;

const BookingsTable = ({ bookings, onAccept, onReject }) => {
  const [currentPage, setCurrentPage] = useState(0);
  const offset = currentPage * ITEMS_PER_PAGE;
  const currentBookings = bookings.slice(offset, offset + ITEMS_PER_PAGE);

  return (
    <div className="w-full text-zinc-100">
      <div className="overflow-x-auto overflow-y-hidden shadow-xl rounded-2xl border border-zinc-800/60">
        <table className="table w-full bg-zinc-900/80 border-collapse">
          <thead className="bg-zinc-950/80 text-zinc-300 border-b border-zinc-800/60">
            <tr>
              <th className="px-4 py-4 text-left font-semibold text-sm">#</th>
              <th className="px-4 py-4 text-left font-semibold text-sm hidden lg:table-cell">User</th>
              <th className="px-4 py-4 text-left font-semibold text-sm">Email</th>
              <th className="px-4 py-4 text-left font-semibold text-sm">Court</th>
              <th className="px-4 py-4 text-left font-semibold text-sm hidden lg:table-cell">Type</th>
              <th className="px-4 py-4 text-left font-semibold text-sm">Date</th>
              <th className="px-4 py-4 text-left font-semibold text-sm">Slots</th>
              <th className="px-4 py-4 text-left font-semibold text-sm">Total</th>
              <th className="px-4 py-4 text-left font-semibold text-sm">Status</th>
              <th className="px-4 py-4 text-left font-semibold text-sm">Action</th>
            </tr>
          </thead>
          <tbody>
            {currentBookings.map((booking, idx) => (
              <motion.tr
                key={booking._id}
                className={`border-b border-zinc-800/40 ${
                  idx % 2 === 0 ? "bg-zinc-950/25" : "bg-transparent"
                } hover:bg-zinc-800/20`}
                whileHover={{ scale: 1.002 }}
                transition={{ duration: 0.2 }}
              >
                <td className="px-4 py-4 text-zinc-400 text-sm">{offset + idx + 1}</td>
                <td className="px-4 py-4 hidden lg:table-cell font-semibold text-sm text-white">
                  {booking.userName}
                </td>
                <td className="px-4 py-4 text-zinc-300 text-sm">{booking.userEmail}</td>
                <td className="px-4 py-4 text-zinc-300 text-sm">{booking.courtName}</td>
                <td className="px-4 py-4 hidden lg:table-cell text-zinc-300 text-sm">{booking.courtType}</td>
                <td className="px-4 py-4 text-zinc-300 text-sm">{booking.date}</td>
                <td className="px-4 py-4 text-sm">
                  {booking.slots?.map((slot, i) => (
                    <span
                      key={i}
                      className="inline-block text-[10px] bg-zinc-950 text-zinc-400 px-2 py-0.5 rounded-lg border border-zinc-800/40 mt-0.5 mr-1"
                    >
                      {slot}
                    </span>
                  ))}
                </td>
                <td className="px-4 py-4 font-bold text-white text-sm">${booking.totalPrice}</td>
                <td className="px-4 py-4 text-sm">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-bold uppercase border ${
                      booking.status === "pending"
                        ? "bg-[#a3e635]/10 text-[#a3e635] border-[#a3e635]/20"
                        : booking.status === "approved"
                        ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                        : "bg-red-500/10 text-red-400 border-red-500/20"
                    }`}
                  >
                    {booking.status}
                  </span>
                </td>
                <td className="px-4 py-4 text-sm">
                  <div className="flex gap-2">
                    <button
                      type="button"
                      disabled={booking.status !== "pending"}
                      onClick={() => onAccept(booking._id, booking.userEmail)}
                      className="flex items-center gap-1 py-1.5 px-3 bg-[#a3e635] hover:bg-[#a3e635] disabled:bg-zinc-950 text-black disabled:text-zinc-650 text-xs font-bold rounded-xl transition-all duration-150 cursor-pointer disabled:cursor-not-allowed"
                    >
                      <FaCheckCircle />
                      <span>Accept</span>
                    </button>
                    <button
                      type="button"
                      disabled={booking.status !== "pending"}
                      onClick={() => onReject(booking._id)}
                      className="flex items-center gap-1 py-1.5 px-3 bg-red-500/10 hover:bg-red-500 disabled:bg-zinc-950 text-red-400 hover:text-white disabled:text-zinc-650 border border-red-500/20 hover:border-red-500 disabled:border-transparent text-xs font-bold rounded-xl transition-all duration-150 cursor-pointer disabled:cursor-not-allowed"
                    >
                      <FaTimesCircle />
                      <span>Reject</span>
                    </button>
                  </div>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>

      <ModernPagination
        pageCount={Math.ceil(bookings.length / ITEMS_PER_PAGE)}
        onPageChange={({ selected }) => setCurrentPage(selected)}
        forcePage={currentPage}
        layoutId="bookings-table-pagination"
      />
    </div>
  );
};

export default BookingsTable;
