"use client";

import React from "react";
import Swal from "sweetalert2";
import BookingsTable from "@/components/booking/BookingsTable";
import Loading from "@/components/ui/Loading";
import { MdOutlineEventBusy } from "react-icons/md";
import {
  useGetAllBookingsQuery,
  useApproveBookingMutation,
  useRejectBookingMutation,
} from "@/redux/api/bookingsApi";

const ManageBookings = () => {
  const { data: bookings = [], isLoading } = useGetAllBookingsQuery();
  const [approveBooking] = useApproveBookingMutation();
  const [rejectBooking] = useRejectBookingMutation();

  const handleAccept = async (bookingId, userEmail) => {
    try {
      await approveBooking({ id: bookingId, email: userEmail }).unwrap();
      Swal.fire({
        icon: "success",
        title: "Approved!",
        text: "Booking has been approved successfully.",
        background: "#0e0e11",
        color: "#f4f4f5",
        confirmButtonColor: "#a3e635",
      });
    } catch {
      Swal.fire({ icon: "error", title: "Error!", text: "Failed to approve booking.", background: "#0e0e11", color: "#f4f4f5" });
    }
  };

  const handleReject = async (bookingId) => {
    try {
      await rejectBooking(bookingId).unwrap();
      Swal.fire({
        icon: "success",
        title: "Rejected!",
        text: "Booking has been rejected successfully.",
        background: "#0e0e11",
        color: "#f4f4f5",
        confirmButtonColor: "#a3e635",
      });
    } catch {
      Swal.fire({ icon: "error", title: "Error!", text: "Failed to reject booking.", background: "#0e0e11", color: "#f4f4f5" });
    }
  };

  if (isLoading) return <Loading />;

  const pendingBookings = bookings.filter((b) => b.status === "pending");

  return (
    <div className="w-full max-w-7xl mx-auto space-y-6 py-6 text-zinc-100">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white">Manage Bookings</h1>
        <p className="text-zinc-400 text-sm mt-1">Review and approve pending booking requests from club members.</p>
      </div>

      {pendingBookings.length === 0 ? (
        <div className="flex flex-col items-center justify-center text-center py-20 bg-zinc-900/40 border border-zinc-850 rounded-2xl">
          <MdOutlineEventBusy className="text-5xl text-[#a3e635]/85 mb-4" />
          <h2 className="text-xl font-semibold text-white">No pending requests</h2>
          <p className="text-zinc-500 text-sm mt-1">No pending court booking requests found at this time.</p>
        </div>
      ) : (
        <div className="pt-2">
          <BookingsTable
            bookings={pendingBookings}
            onAccept={handleAccept}
            onReject={handleReject}
          />
        </div>
      )}
    </div>
  );
};

export default ManageBookings;
