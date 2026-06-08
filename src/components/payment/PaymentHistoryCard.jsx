"use client";

import React, { useState } from "react";
import Image from "next/image";
import ModernPagination from "@/components/ui/ModernPagination";
import { FaCreditCard, FaRegCalendarAlt } from "react-icons/fa";
import { MdContactless } from "react-icons/md";
import cardSim from "@/assets/card_sim.png";
import { motion } from "framer-motion";

const ITEMS_PER_PAGE = 6;

const PaymentHistoryCard = ({ payments }) => {
  const [currentPage, setCurrentPage] = useState(0);
  const offset = currentPage * ITEMS_PER_PAGE;
  const currentPayments = payments.slice(offset, offset + ITEMS_PER_PAGE);

  const money = (a) => `$${Number(a || 0).toFixed(2)}`;
  const shortTxn = (t) => (t ? `${t.slice(0, 10)}…${t.slice(-4)}` : "—");

  return (
    <>
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {currentPayments.map((item) => (
          <motion.div
            key={item._id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -6 }}
            transition={{ type: "spring", stiffness: 280, damping: 22 }}
            className="relative overflow-hidden rounded-2xl p-6 border border-white/10 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.7)] bg-gradient-to-br from-[#1d2a16] via-[#121214] to-[#0a0a0c]"
          >
            {/* Lime glow accent */}
            <div className="pointer-events-none absolute -top-20 -right-16 w-56 h-56 rounded-full bg-[#a3e635]/20 blur-3xl" />
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_120%_at_0%_0%,rgba(255,255,255,0.05),transparent_40%)]" />

            <div className="relative">
              {/* Top: chip + brand */}
              <div className="flex items-start justify-between">
                <Image src={cardSim} alt="" className="w-11 h-auto drop-shadow" />
                <div className="text-right">
                  <p className="text-[10px] uppercase tracking-widest text-zinc-400">Court</p>
                  <p className="font-bold text-white leading-tight max-w-[12rem] truncate">
                    {item.courtName}
                  </p>
                </div>
              </div>

              {/* Hero amount */}
              <div className="mt-6 flex items-end justify-between">
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-zinc-400">Amount Paid</p>
                  <p className="font-poppins text-3xl md:text-4xl font-extrabold text-white tracking-tight">
                    {money(item.paymentAmount)}
                  </p>
                </div>
                <MdContactless className="text-zinc-400 text-2xl mb-1" />
              </div>

              {/* Bottom: method + date */}
              <div className="mt-6 flex items-end justify-between gap-4">
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-zinc-400">Method</p>
                  <p className="flex items-center gap-1.5 text-sm font-semibold text-white capitalize">
                    <FaCreditCard className="text-[#a3e635]" /> {item.paymentMethod || "card"}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] uppercase tracking-widest text-zinc-400">Paid On</p>
                  <p className="flex items-center gap-1.5 text-sm font-semibold text-white">
                    <FaRegCalendarAlt className="text-[#a3e635]" />
                    {item.paidAt
                      ? new Date(item.paidAt).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })
                      : "—"}
                  </p>
                </div>
              </div>

              {/* Footer: txn id + slots count */}
              <div className="mt-5 pt-3 border-t border-white/10 flex items-center justify-between text-[11px] text-zinc-500">
                <span className="font-mono">{shortTxn(item.transactionId)}</span>
                <span>
                  {item.slots?.length || 0} slot{(item.slots?.length || 0) === 1 ? "" : "s"}
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <ModernPagination
        pageCount={Math.ceil(payments.length / ITEMS_PER_PAGE)}
        onPageChange={({ selected }) => setCurrentPage(selected)}
        forcePage={currentPage}
        layoutId="payment-history-card-pagination"
      />
    </>
  );
};

export default PaymentHistoryCard;
