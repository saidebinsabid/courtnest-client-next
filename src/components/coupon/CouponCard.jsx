"use client";

import React from "react";
import { FaTrash, FaEdit } from "react-icons/fa";
import Swal from "sweetalert2";
import { useDeleteCouponMutation } from "@/redux/api/couponsApi";

const CouponCard = ({ coupon, setEditingCoupon }) => {
  const [deleteCoupon] = useDeleteCouponMutation();

  const {
    _id,
    code,
    value,
    minAmount,
    startDate,
    endDate,
    description,
  } = coupon;

  const handleDelete = async () => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this coupon!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#ef4444",
      cancelButtonColor: "#27272a",
      confirmButtonText: "Yes, delete it!",
      background: "#0e0e11",
      color: "#f4f4f5",
    });

    if (result.isConfirmed) {
      try {
        await deleteCoupon(_id).unwrap();
        Swal.fire({
          icon: "success",
          title: "Deleted!",
          text: "Coupon has been deleted.",
          background: "#0e0e11",
          color: "#f4f4f5",
        });
      } catch (err) {
        console.error("Delete Error:", err);
        Swal.fire({
          icon: "error",
          title: "Error",
          text: "Server error occurred.",
          background: "#0e0e11",
          color: "#f4f4f5",
        });
      }
    }
  };

  function formatDate(dateStr) {
    if (!dateStr) return "N/A";
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  }

  return (
    <div
      className="rounded-2xl p-6 bg-zinc-900/80 border border-zinc-800/80 shadow-lg min-h-[260px] flex flex-col justify-between text-zinc-100 backdrop-blur-md"
    >
      <div className="flex justify-between items-center mb-4 pb-2 border-b border-zinc-800/40">
        <h2 className="text-2xl font-bold tracking-widest text-[#a3e635]">{code}</h2>
        <span className="bg-[#a3e635]/10 text-[#a3e635] px-3 py-1 text-xs rounded-full uppercase font-bold border border-[#a3e635]/20">
          Active
        </span>
      </div>

      <div className="space-y-3 my-2 flex-grow flex flex-col justify-center">
        <p className="text-zinc-300 text-sm text-center">
          Save <span className="text-xl font-bold text-white">{value}%</span> on bookings
          over <span className="font-semibold text-white">${minAmount || 0}</span>
        </p>

        {description && (
          <p className="text-xs leading-relaxed text-zinc-400 line-clamp-2 text-center italic">
            &ldquo;{description}&rdquo;
          </p>
        )}
      </div>

      <div className="pt-4 border-t border-zinc-800/40 space-y-4">
        <p className="text-xs font-medium text-zinc-500 text-center">
          Valid: <span className="text-zinc-300">{formatDate(startDate)}</span> to{" "}
          <span className="text-zinc-300">{formatDate(endDate)}</span>
        </p>

        <div className="flex justify-between gap-4">
          <button
            className="flex-1 flex items-center justify-center gap-1.5 py-2 px-3 bg-[#a3e635] hover:bg-[#a3e635] text-black text-xs font-bold rounded-xl transition-all duration-150 cursor-pointer"
            onClick={() => setEditingCoupon(coupon)}
          >
            <FaEdit /> <span>Update</span>
          </button>
          <button
            className="flex-1 flex items-center justify-center gap-1.5 py-2 px-3 bg-red-500/10 hover:bg-red-500 text-red-400 hover:text-white border border-red-500/20 hover:border-red-500 text-xs font-bold rounded-xl transition-all duration-150 cursor-pointer"
            onClick={handleDelete}
          >
            <FaTrash /> <span>Delete</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default CouponCard;
