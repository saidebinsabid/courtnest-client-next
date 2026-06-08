"use client";

import React, { useEffect } from "react";
import { useForm, useWatch } from "react-hook-form";
import Swal from "sweetalert2";
import useAuth from "@/hooks/useAuth";
import { GiCrossMark } from "react-icons/gi";
import ImageInput from "@/components/ui/ImageInput";
import { useAddAnnouncementMutation } from "@/redux/api/announcementsApi";

const AddAnnouncementModal = ({ isOpen, closeModal }) => {
  const { user } = useAuth();
  const [addAnnouncement] = useAddAnnouncementMutation();

  const { register, handleSubmit, reset, setValue, control } = useForm();
  // useWatch (a hook) instead of watch() during render keeps this component
  // compatible with the React Compiler.
  const photoUrl = useWatch({ control, name: "photoUrl" });

  useEffect(() => {
    if (isOpen) {
      setValue("createdBy", `${user?.displayName} (${user?.email})`);
    }
  }, [isOpen, user, setValue]);

  const onSubmit = async (data) => {
    try {
      await addAnnouncement({ ...data, created_at: new Date() }).unwrap();
      Swal.fire("Success", "Announcement added successfully", "success");
      reset();
      closeModal();
    } catch (err) {
      Swal.fire("Error", "Failed to add announcement", "error");
    }
  };

  if (!isOpen) return null;

  return (
    <div className="modal modal-open">
      <div className="modal-box max-w-2xl bg-[#0c0c0e] border border-zinc-800 rounded-2xl relative text-zinc-100 p-8">
        {/* Close Button */}
        <button
          onClick={closeModal}
          className="btn btn-sm btn-circle absolute right-4 top-4 hover:bg-zinc-800 text-zinc-400 hover:text-white border-none cursor-pointer"
        >
          <GiCrossMark />
        </button>

        <h3 className="font-bold text-2xl mb-6 text-center text-white">
          Add New Announcement
        </h3>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          {/* Title */}
          <div className="form-control">
            <label className="label font-medium text-zinc-300">Title</label>
            <input
              {...register("title", { required: true })}
              placeholder="Enter title"
              className="input input-bordered w-full bg-zinc-950 border-zinc-800 text-zinc-100 placeholder:text-zinc-650 focus:border-[#a3e635] focus:outline-none"
            />
          </div>

          {/* Description */}
          <div className="form-control">
            <label className="label font-medium text-zinc-300">Description</label>
            <textarea
              {...register("description", { required: true })}
              placeholder="Write a description"
              className="textarea textarea-bordered w-full bg-zinc-950 border-zinc-800 text-zinc-100 placeholder:text-zinc-650 focus:border-[#a3e635] focus:outline-none"
              rows={3}
            />
          </div>

          {/* Category */}
          <div className="form-control">
            <label className="label font-medium text-zinc-300">Category</label>
            <select
              {...register("category", { required: true })}
              className="select select-bordered w-full bg-zinc-950 border-zinc-800 text-zinc-100 focus:border-[#a3e635] focus:outline-none"
            >
              <option value="" className="bg-zinc-950">Select Category</option>
              <option className="bg-zinc-950">General</option>
              <option className="bg-zinc-950">Event</option>
              <option className="bg-zinc-950">Alert</option>
              <option className="bg-zinc-950">Maintenance</option>
              <option className="bg-zinc-950">Update</option>
            </select>
          </div>

          {/* Priority */}
          <div className="form-control">
            <label className="label font-medium text-zinc-300">Priority</label>
            <select
              {...register("priority", { required: true })}
              className="select select-bordered w-full bg-zinc-950 border-zinc-800 text-zinc-100 focus:border-[#a3e635] focus:outline-none"
            >
              <option value="" className="bg-zinc-950">Select Priority</option>
              <option className="bg-zinc-950">Normal</option>
              <option className="bg-zinc-950">High</option>
              <option className="bg-zinc-950">Urgent</option>
            </select>
          </div>

          {/* Start Date */}
          <div className="form-control">
            <label className="label font-medium text-zinc-300">Start Date</label>
            <input
              type="date"
              {...register("startDate", { required: true })}
              className="input input-bordered w-full bg-zinc-950 border-zinc-800 text-zinc-100 focus:border-[#a3e635] focus:outline-none"
            />
          </div>

          {/* End Date */}
          <div className="form-control">
            <label className="label font-medium text-zinc-300">End Date</label>
            <input
              type="date"
              {...register("endDate", { required: true })}
              className="input input-bordered w-full bg-zinc-950 border-zinc-800 text-zinc-100 focus:border-[#a3e635] focus:outline-none"
            />
          </div>

          {/* Photo — URL or upload */}
          <div className="form-control">
            <input type="hidden" {...register("photoUrl", { required: true })} />
            <ImageInput
              label="Announcement Image (URL or upload)"
              value={photoUrl}
              onChange={(url) => setValue("photoUrl", url, { shouldValidate: true })}
            />
          </div>

          {/* Show on homepage */}
          <label className="flex items-center gap-3 cursor-pointer select-none">
            <input type="checkbox" {...register("showOnHome")} className="checkbox" />
            <span className="text-sm text-zinc-300">Show this announcement on the homepage</span>
          </label>

          {/* Created By (readonly) */}
          <div className="form-control">
            <label className="label font-medium text-zinc-300">Created By</label>
            <input
              type="text"
              {...register("createdBy")}
              readOnly
              className="input input-bordered w-full bg-zinc-950/40 border-zinc-800 text-zinc-400 focus:outline-none cursor-not-allowed"
            />
          </div>

          {/* Action Buttons */}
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
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddAnnouncementModal;
