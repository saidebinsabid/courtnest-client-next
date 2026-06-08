"use client";

import React from "react";
import Swal from "sweetalert2";
import PendingBookingTable from "@/components/booking/PendingBookingTable";
import Loading from "@/components/ui/Loading";
import {
  useGetBookingsQuery,
  useDeleteBookingMutation,
} from "@/redux/api/bookingsApi";

const PendingBookings = () => {
  const { data = [], isLoading } = useGetBookingsQuery();
  const [deleteBooking] = useDeleteBookingMutation();

  const bookings = data.filter(
    (booking) => booking.status === "pending" || booking.status === "rejected"
  );

  const handleCancel = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You are about to cancel this booking!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, cancel it!",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await deleteBooking(id).unwrap();
          Swal.fire("Cancelled!", "Booking has been cancelled.", "success");
        } catch {
          Swal.fire("Error!", "Failed to cancel booking.", "error");
        }
      }
    });
  };

  if (isLoading) return <Loading />;

  return (
    <div className="w-11/12 mx-auto py-10 text-zinc-100">
      <h2 className="text-2xl font-bold mb-6 text-white">My Pending & Rejected Bookings</h2>

      {bookings.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 bg-zinc-900/40 border border-zinc-850 rounded-2xl">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-16 w-16 mb-4 text-[#a3e635]"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6 0a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p className="text-lg font-medium text-white">You have no pending bookings right now.</p>
          <p className="text-sm text-[#a3e635]/80 mt-1">Once you book a court, it will show up here.</p>
        </div>
      ) : (
        <PendingBookingTable bookings={bookings} onCancel={handleCancel} />
      )}
    </div>
  );
};

export default PendingBookings;
