"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import ModernPagination from "@/components/ui/ModernPagination";

const ITEMS_PER_PAGE = 10;

const ApprovedBookingTable = ({ bookings, onCancel, onPay }) => {
  const [currentPage, setCurrentPage] = useState(0);
  const offset = currentPage * ITEMS_PER_PAGE;
  const currentBookings = bookings.slice(offset, offset + ITEMS_PER_PAGE);

  return (
    <div className="w-full text-zinc-100">
      <div className="overflow-x-auto overflow-y-hidden shadow-xl rounded-2xl border border-zinc-800/60">
        <table className="table w-full bg-zinc-900/80 border-collapse">
          <thead className="bg-zinc-950/80 text-zinc-300 border-b border-zinc-800/60">
            <tr>
              <th className="px-6 py-4 text-left font-semibold text-sm">#</th>
              <th className="px-6 py-4 text-left font-semibold text-sm">Court</th>
              <th className="px-6 py-4 text-left font-semibold text-sm">Date</th>
              <th className="px-6 py-4 text-left font-semibold text-sm">Slots</th>
              <th className="px-6 py-4 text-left font-semibold text-sm">Total</th>
              <th className="px-6 py-4 text-left font-semibold text-sm">Status</th>
              <th className="px-6 py-4 text-left font-semibold text-sm">Action</th>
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
                <td className="px-6 py-4 text-zinc-400 text-sm">{offset + idx + 1}</td>
                <td className="px-6 py-4 font-semibold text-sm text-white">{booking.courtName}</td>
                <td className="px-6 py-4 text-zinc-300 text-sm">{booking.date}</td>
                <td className="px-6 py-4 text-sm">
                  {booking.slots?.map((slot, i) => (
                    <span key={i} className="inline-block text-[10px] bg-zinc-950 text-zinc-400 px-2 py-0.5 rounded-lg border border-zinc-800/40 mt-0.5 mr-1">
                      {slot}
                    </span>
                  ))}
                </td>
                <td className="px-6 py-4 font-bold text-white text-sm">${booking.totalPrice}</td>
                <td className="px-6 py-4 text-sm">
                  <span className="px-3 py-1 rounded-full text-xs font-bold uppercase bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    {booking.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onPay(booking)}
                      className="btn btn-primary btn-sm whitespace-nowrap"
                    >
                      Pay ${booking.totalPrice}
                    </button>
                    <button
                      type="button"
                      onClick={() => onCancel(booking._id)}
                      className="btn btn-error btn-sm"
                    >
                      Cancel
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
        layoutId="approved-bookings-table-pagination"
      />
    </div>
  );
};

export default ApprovedBookingTable;
