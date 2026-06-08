"use client";

import React, { useState } from "react";
import ModernPagination from "@/components/ui/ModernPagination";
import { motion } from "framer-motion";

const ITEMS_PER_PAGE = 10;

const PaymentHistoryTable = ({ payments }) => {
  const [currentPage, setCurrentPage] = useState(0);
  const offset = currentPage * ITEMS_PER_PAGE;
  const currentPayments = payments.slice(offset, offset + ITEMS_PER_PAGE);

  return (
    <div className="w-full text-zinc-100">
      <div className="overflow-x-auto overflow-y-hidden shadow-xl rounded-2xl border border-zinc-800/60">
        <table className="table w-full bg-zinc-900/80 border-collapse">
          <thead className="bg-zinc-950/80 text-zinc-300 border-b border-zinc-800/60">
            <tr>
              <th className="px-6 py-4 text-left font-semibold text-sm">#</th>
              <th className="px-6 py-4 text-left font-semibold text-sm">Transaction ID</th>
              <th className="px-6 py-4 text-left font-semibold text-sm">Amount</th>
              <th className="px-6 py-4 text-left font-semibold text-sm">Method</th>
              <th className="px-6 py-4 text-left font-semibold text-sm">Paid At</th>
              <th className="px-6 py-4 text-left font-semibold text-sm">Court</th>
              <th className="px-6 py-4 text-left font-semibold text-sm">Slots</th>
            </tr>
          </thead>
          <tbody>
            {currentPayments.map((item, idx) => (
              <motion.tr
                key={item._id}
                className={`border-b border-zinc-800/40 ${
                  idx % 2 === 0 ? "bg-zinc-950/25" : "bg-transparent"
                } hover:bg-zinc-800/20`}
                whileHover={{ scale: 1.002 }}
                transition={{ duration: 0.2 }}
              >
                <td className="px-6 py-4 text-zinc-400 text-sm">{offset + idx + 1}</td>
                <td className="px-6 py-4 text-sm font-medium">
                  <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-3 py-1 rounded-full text-xs font-bold font-mono">
                    {item.transactionId}
                  </span>
                </td>
                <td className="px-6 py-4 font-bold text-white text-sm">${item.paymentAmount}</td>
                <td className="px-6 py-4 text-zinc-300 text-sm">{item.paymentMethod}</td>
                <td className="px-6 py-4 text-zinc-300 text-sm">{new Date(item.paidAt).toLocaleString()}</td>
                <td className="px-6 py-4 font-semibold text-sm text-white">{item.courtName}</td>
                <td className="px-6 py-4 text-sm">
                  {item.slots?.map((slot, i) => (
                    <span key={i} className="inline-block text-[10px] bg-zinc-950 text-zinc-400 px-2 py-0.5 rounded-lg border border-zinc-800/40 mt-0.5 mr-1">
                      {slot}
                    </span>
                  ))}
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>

      <ModernPagination
        pageCount={Math.ceil(payments.length / ITEMS_PER_PAGE)}
        onPageChange={({ selected }) => setCurrentPage(selected)}
        forcePage={currentPage}
        layoutId="payment-history-table-pagination"
      />
    </div>
  );
};

export default PaymentHistoryTable;
