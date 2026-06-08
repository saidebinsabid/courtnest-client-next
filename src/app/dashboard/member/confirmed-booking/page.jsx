"use client";

import React from "react";
import ConfirmedBookingTable from "@/components/booking/ConfirmedBookingTable";
import { MdOutlineEventBusy } from "react-icons/md";
import { useGetMemberConfirmedQuery } from "@/redux/api/bookingsApi";

const ConfirmedBooking = () => {
  const { data: confirmedBookings = [], isLoading } = useGetMemberConfirmedQuery();

  if (isLoading) return <div className="text-center py-10 text-zinc-400">Loading...</div>;

  return (
    <div className="w-11/12 mx-auto py-10 text-zinc-100">
      <h2 className="text-3xl font-bold text-white mb-6">
        My Confirmed <span className="text-[#a3e635] font-poppins">Courts</span> Bookings
      </h2>

      {confirmedBookings.length > 0 ? (
        <ConfirmedBookingTable bookings={confirmedBookings} />
      ) : (
        <div className="flex flex-col items-center justify-center py-20 bg-zinc-900/40 border border-zinc-850 rounded-2xl text-center">
          <MdOutlineEventBusy className="text-6xl text-[#a3e635] mb-4" />
          <p className="text-lg text-zinc-400 font-semibold">
            No confirmed bookings found.
          </p>
        </div>
      )}
    </div>
  );
};

export default ConfirmedBooking;
