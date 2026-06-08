"use client";

import React from "react";
import { useForm } from "react-hook-form";
import Swal from "sweetalert2";
import { GiCrossMark } from "react-icons/gi";
import { useAddCouponMutation } from "@/redux/api/couponsApi";

const AddCouponModal = ({ isOpen, closeModal }) => {
  const { register, handleSubmit, reset } = useForm();
  const [addCoupon] = useAddCouponMutation();

  const onSubmit = async (data) => {
    try {
      const payload = {
        ...data,
        created_at: new Date(),
        startDate: new Date(data.startDate),
        endDate: new Date(data.endDate),
        value: parseFloat(data.value),
        minAmount: parseFloat(data.minAmount),
      };

      await addCoupon(payload).unwrap();
      Swal.fire("Success", "Coupon added successfully", "success");
      reset();
      closeModal();
    } catch (err) {
      Swal.fire("Error", err?.data?.message || "Failed to add coupon", "error");
    }
  };

  if (!isOpen) return null;

  return (
    <div className="modal modal-open">
      <div className="modal-box max-w-2xl rounded-2xl shadow-2xl border border-zinc-800 bg-[#0c0c0e] relative text-zinc-100 p-8">
        <button
          onClick={closeModal}
          className="btn btn-sm btn-circle absolute right-4 top-4 hover:bg-zinc-800 text-zinc-400 hover:text-white border-none cursor-pointer"
        >
          <GiCrossMark />
        </button>

        <h3 className="text-2xl font-bold text-center text-white mb-6">Add New Coupon</h3>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <div className="form-control">
            <label className="label font-medium text-zinc-300">Coupon Code</label>
            <input
              {...register("code", { required: true })}
              placeholder="e.g. SUMMER10"
              className="input input-bordered w-full bg-zinc-950 border-zinc-800 text-zinc-100 placeholder:text-zinc-650 focus:border-[#a3e635] focus:outline-none"
            />
          </div>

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
              Add Coupon
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddCouponModal;
