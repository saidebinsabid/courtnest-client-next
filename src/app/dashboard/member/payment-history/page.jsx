"use client";

import React, { useState } from "react";
import Loading from "@/components/ui/Loading";
import PaymentHistoryTable from "@/components/payment/PaymentHistoryTable";
import PaymentHistoryCard from "@/components/payment/PaymentHistoryCard";
import { TbHistoryOff } from "react-icons/tb";
import { FaThLarge, FaTable } from "react-icons/fa";
import { useGetMemberPaymentsQuery } from "@/redux/api/bookingsApi";

const PaymentHistory = () => {
  const [viewType, setViewType] = useState("table");

  const { data: payments = [], isLoading } = useGetMemberPaymentsQuery();

  if (isLoading) return <Loading />;

  return (
    <div className="w-11/12 mx-auto py-10 text-zinc-100">
      <div className="flex justify-between items-center mb-6 bg-zinc-900/60 border border-zinc-800/80 px-6 py-4 rounded-2xl shadow-md">
        <h2 className="text-3xl font-bold text-white">
          My <span className="text-[#a3e635] font-poppins">Payment</span> History
        </h2>
        <div className="flex gap-3 text-lg">
          <button
            type="button"
            className={`p-2.5 rounded-xl cursor-pointer transition-all duration-150 ${
              viewType === "grid" ? "bg-[#a3e635] text-black font-extrabold" : "bg-zinc-950 border border-zinc-800 text-zinc-300 hover:bg-zinc-800"
            }`}
            onClick={() => setViewType("grid")}
          >
            <FaThLarge />
          </button>
          <button
            type="button"
            className={`p-2.5 rounded-xl cursor-pointer transition-all duration-150 ${
              viewType === "table" ? "bg-[#a3e635] text-black font-extrabold" : "bg-zinc-950 border border-zinc-800 text-zinc-300 hover:bg-zinc-800"
            }`}
            onClick={() => setViewType("table")}
          >
            <FaTable />
          </button>
        </div>
      </div>

      {payments.length > 0 ? (
        viewType === "table" ? (
          <PaymentHistoryTable payments={payments} />
        ) : (
          <PaymentHistoryCard payments={payments} />
        )
      ) : (
        <div className="flex flex-col items-center justify-center py-20 bg-zinc-900/40 border border-zinc-850 rounded-2xl text-center">
          <TbHistoryOff className="text-6xl text-[#a3e635] mb-4" />
          <p className="text-lg text-zinc-400 font-semibold">
            No payment history found.
          </p>
        </div>
      )}
    </div>
  );
};

export default PaymentHistory;
