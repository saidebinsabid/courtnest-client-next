"use client";

import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import Swal from "sweetalert2";
import { GiCrossMark } from "react-icons/gi";
import { useUpdateCouponMutation } from "@/redux/api/couponsApi";

const UpdateCouponModal = ({ isOpen, closeModal, coupon }) => {
  const { register, handleSubmit, reset, setValue } = useForm({
    defaultValues: {
      code: "",
      value: "",
      minAmount: "",
      startDate: "",
      endDate: "",
      status: "active",
      description: "",
    },
  });
  const [updateCoupon] = useUpdateCouponMutation();

  useEffect(() => {
    if (coupon) {
      Object.entries(coupon).forEach(([key, value]) => {
        if (key === "startDate" || key === "endDate") {
          if (value) {
            const dateStr =
              value instanceof Date
                ? value.toISOString().split("T")[0]
                : value.toString().slice(0, 10);
            setValue(key, dateStr);
          }
        } else {
          setValue(key, value);
        }
      });
    } else {
      reset();
    }
  }, [coupon, setValue, reset]);

  if (!isOpen || !coupon) return null;

  const onSubmit = async (data) => {
    try {
      await updateCoupon({ id: coupon._id, ...data, updated_at: new Date() }).unwrap();
      Swal.fire("Success", "Coupon updated successfully", "success");
      closeModal();
    } catch (err) {
      console.error("Update coupon error:", err);
      Swal.fire("Error", "Failed to update coupon", "error");
    }
  };

  return (
    <div className="modal modal-open">
      <div className="modal-box max-w-2xl rounded-2xl shadow-2xl border border-zinc-800 bg-[#0c0c0e] relative text-zinc-100 p-8">
        <button
          onClick={closeModal}
          className="btn btn-sm btn-circle absolute right-4 top-4 hover:bg-zinc-800 text-zinc-400 hover:text-white border-none cursor-pointer"
        >
          <GiCrossMark />
        </button>

        <h3 className="text-2xl font-bold text-center text-white mb-6">Update Coupon</h3>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          {/* Coupon Code */}
          <div className="form-control">
            <label className="label font-medium text-zinc-300">Coupon Code</label>
            <input
              {...register("code", { required: true })}
              placeholder="e.g. SUMMER10"
              className="input input-bordered w-full bg-zinc-950 border-zinc-800 text-zinc-100 placeholder:text-zinc-650 focus:border-[#a3e635] focus:outline-none"
            />
          </div>

          {/* Discount Value */}
          <div className="form-control">
            <label className="label font-medium text-zinc-300">Discount Value ($)</label>
            <input
              type="number"
              {...register("value", { required: true })}
              placeholder="e.g. 20"
              className="input input-bordered w-full bg-zinc-950 border-zinc-800 text-zinc-100 placeholder:text-zinc-650 focus:border-[#a3e635] focus:outline-none"
            />
          </div>

          <div className="form-control">
            <label className="label font-medium text-zinc-300">
              Minimum Booking Amount (optional)
            </label>
            <input
              type="number"
              {...register("minAmount")}
              placeholder="e.g. 100"
              className="input input-bordered w-full bg-zinc-950 border-zinc-800 text-zinc-100 placeholder:text-zinc-650 focus:border-[#a3e635] focus:outline-none"
            />
          </div>

          <div className="form-control">
            <label className="label font-medium text-zinc-300">Start Date</label>
            <input
              type="date"
              {...register("startDate", { required: true })}
              className="input input-bordered w-full bg-zinc-950 border-zinc-800 text-zinc-100 focus:border-[#a3e635] focus:outline-none"
            />
          </div>

          <div className="form-control">
            <label className="label font-medium text-zinc-300">End Date</label>
            <input
              type="date"
              {...register("endDate", { required: true })}
              className="input input-bordered w-full bg-zinc-950 border-zinc-800 text-zinc-100 focus:border-[#a3e635] focus:outline-none"
            />
          </div>

          <div className="form-control">
            <label className="label font-medium text-zinc-300">Status</label>
            <select
              {...register("status", { required: true })}
              className="select select-bordered w-full bg-zinc-950 border-zinc-800 text-zinc-100 focus:border-[#a3e635] focus:outline-none"
            >
              <option value="active" className="bg-zinc-950">Active</option>
              <option value="inactive" className="bg-zinc-950">Inactive</option>
            </select>
          </div>

          {/* Description */}
          <div className="form-control">
            <label className="label font-medium text-zinc-300">Coupon Description</label>
            <textarea
              {...register("description")}
              placeholder="Write a short note about this coupon"
              className="textarea textarea-bordered w-full bg-zinc-950 border-zinc-800 text-zinc-100 placeholder:text-zinc-650 focus:border-[#a3e635] focus:outline-none"
              rows={3}
            />
          </div>

          <div className="modal-action justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={closeModal}
              className="btn btn-secondary btn-sm"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary btn-sm"
            >
              Update Coupon
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UpdateCouponModal;
