"use client";

import React from "react";
import { useRouter } from "next/navigation";
import Swal from "sweetalert2";
import Loading from "@/components/ui/Loading";
import ApprovedBookingTable from "@/components/booking/ApprovedBookingTable";
import { MdOutlineEventBusy } from "react-icons/md";
import {
  useGetMemberApprovedQuery,
  useDeleteBookingMutation,
} from "@/redux/api/bookingsApi";

const ApprovedBookings = () => {
  const router = useRouter();

  const { data: bookings = [], isLoading } = useGetMemberApprovedQuery();
  const [deleteBooking] = useDeleteBookingMutation();

  const handleCancel = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, cancel it!",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await deleteBooking(id).unwrap();
          Swal.fire("Cancelled", "Booking cancelled successfully", "success");
        } catch {
          Swal.fire("Error!", "Failed to cancel booking.", "error");
        }
      }
    });
  };

  const handlePay = (booking) => {
    router.push(`/dashboard/member/payment/${booking._id}`);
  };

  if (isLoading) return <Loading />;

  return (
    <div className="w-11/12 mx-auto py-10 text-zinc-100">
      <h2 className="text-3xl font-bold text-white mb-6">
        My Approved <span className="text-[#a3e635] font-poppins">Courts</span> For Payment
      </h2>

      {bookings.length > 0 ? (
        <ApprovedBookingTable
          bookings={bookings}
          onPay={handlePay}
          onCancel={handleCancel}
        />
      ) : (
        <div className="flex flex-col items-center justify-center py-20 bg-zinc-900/40 border border-zinc-850 rounded-2xl text-center">
          <MdOutlineEventBusy className="text-6xl text-[#a3e635] mb-4" />
          <p className="text-lg text-zinc-400 font-semibold">
            No Approved bookings found.
          </p>
        </div>
      )}
    </div>
  );
};

export default ApprovedBookings;
