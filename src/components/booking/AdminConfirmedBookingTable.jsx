"use client";

import React, { useState } from "react";
import ModernPagination from "@/components/ui/ModernPagination";
import { motion } from "framer-motion";

const ITEMS_PER_PAGE = 10;

const AdminConfirmedBookingTable = ({ bookings }) => {
  const [currentPage, setCurrentPage] = useState(0);
  const offset = currentPage * ITEMS_PER_PAGE;
  const currentBookings = bookings.slice(offset, offset + ITEMS_PER_PAGE);

  return (
    <div className="w-full text-zinc-100">
      <div className="overflow-x-auto shadow-xl rounded-2xl border border-zinc-800/60">
        <table className="table w-full bg-zinc-900/80 border-collapse">
          <thead className="bg-zinc-950/80 text-zinc-300 border-b border-zinc-800/60">
            <tr>
              <th className="px-4 py-4 text-left font-semibold text-sm">#</th>
              <th className="px-4 py-4 text-left font-semibold text-sm">User</th>
              <th className="px-4 py-4 text-left font-semibold text-sm">Email</th>
              <th className="px-4 py-4 text-left font-semibold text-sm">Court</th>
              <th className="px-4 py-4 text-left font-semibold text-sm">Date</th>
              <th className="px-4 py-4 text-left font-semibold text-sm">Slots</th>
              <th className="px-4 py-4 text-left font-semibold text-sm">Paid</th>
              <th className="px-4 py-4 text-left font-semibold text-sm">Amount</th>
              <th className="px-4 py-4 text-left font-semibold text-sm">Method</th>
              <th className="px-4 py-4 text-left font-semibold text-sm">TXN ID</th>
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
                <td className="px-4 py-4 font-semibold text-sm text-white">{booking.userName}</td>
                <td className="px-4 py-4 text-zinc-300 text-sm">{booking.userEmail}</td>
                <td className="px-4 py-4 text-zinc-300 text-sm">{booking.courtName}</td>
                <td className="px-4 py-4 text-zinc-300 text-sm">{booking.date}</td>
                <td className="px-4 py-4 text-xs">
                  {booking.slots?.map((slot, i) => (
                    <span key={i} className="block text-zinc-400">
                      {slot}
                    </span>
                  ))}
                </td>
                <td className="px-4 py-4 text-sm">
                  {booking.paid ? (
                    <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2.5 py-1 text-xs rounded-full font-bold">Yes</span>
                  ) : (
                    <span className="bg-red-500/10 text-red-400 border border-red-500/20 px-2.5 py-1 text-xs rounded-full font-bold">No</span>
                  )}
                </td>
                <td className="px-4 py-4 text-white font-semibold text-sm">${booking.paymentAmount}</td>
                <td className="px-4 py-4 text-zinc-300 text-sm">{booking.paymentMethod || "N/A"}</td>
                <td className="px-4 py-4 text-zinc-400 text-xs font-mono break-all">{booking.transactionId}</td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>

      <ModernPagination
        pageCount={Math.ceil(bookings.length / ITEMS_PER_PAGE)}
        onPageChange={({ selected }) => setCurrentPage(selected)}
        forcePage={currentPage}
        layoutId="admin-confirmed-bookings-table-pagination"
      />
    </div>
  );
};

export default AdminConfirmedBookingTable;
