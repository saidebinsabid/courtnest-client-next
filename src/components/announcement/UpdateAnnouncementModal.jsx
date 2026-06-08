"use client";

import React, { useState } from "react";
import Swal from "sweetalert2";
import { GiCrossMark } from "react-icons/gi";
import ImageInput from "@/components/ui/ImageInput";
import { useUpdateAnnouncementMutation } from "@/redux/api/announcementsApi";

// The parent keys this modal by announcement id, so it mounts fresh per record
// and the form can be initialised straight from the prop — no effect needed.
const UpdateAnnouncementModal = ({ isOpen, closeModal, announcement }) => {
  const [updateAnnouncement] = useUpdateAnnouncementMutation();
  const [formData, setFormData] = useState(() => ({
    title: announcement?.title || "",
    description: announcement?.description || "",
    category: announcement?.category || "General",
    priority: announcement?.priority || "Normal",
    startDate: (announcement?.startDate || "").slice(0, 10),
    endDate: (announcement?.endDate || "").slice(0, 10),
    photoUrl: announcement?.photoUrl || "",
    showOnHome: announcement?.showOnHome || false,
  }));

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await updateAnnouncement({
        id: announcement._id,
        ...formData,
        updated_at: new Date(),
      }).unwrap();
      Swal.fire("Success", "Announcement updated successfully", "success");
      closeModal();
    } catch (err) {
      Swal.fire("Error", "Update failed", "error");
    }
  };

  if (!isOpen) return null;

  return (
    <div className="modal modal-open">
      <div className="modal-box max-w-2xl bg-[#0c0c0e] border border-zinc-800 rounded-2xl relative text-zinc-100 p-8">
        <button
          onClick={closeModal}
          className="btn btn-sm btn-circle absolute right-4 top-4 hover:bg-zinc-800 text-zinc-400 hover:text-white border-none cursor-pointer"
        >
          <GiCrossMark />
        </button>

        <h3 className="font-bold text-2xl mb-6 text-center text-white">
          Update Announcement
        </h3>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="form-control">
            <label className="label font-medium text-zinc-300">Title</label>
            <input
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Enter title"
              className="input input-bordered w-full bg-zinc-950 border-zinc-800 text-zinc-100 placeholder:text-zinc-650 focus:border-[#a3e635] focus:outline-none"
            />
          </div>

          <div className="form-control">
            <label className="label font-medium text-zinc-300">Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Write a description"
              className="textarea textarea-bordered w-full bg-zinc-950 border-zinc-800 text-zinc-100 placeholder:text-zinc-650 focus:border-[#a3e635] focus:outline-none"
              rows={3}
            />
          </div>

          <div className="form-control">
            <label className="label font-medium text-zinc-300">Category</label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="select select-bordered w-full bg-zinc-950 border-zinc-800 text-zinc-100 focus:border-[#a3e635] focus:outline-none"
            >
              <option className="bg-zinc-950">General</option>
              <option className="bg-zinc-950">Event</option>
              <option className="bg-zinc-950">Alert</option>
              <option className="bg-zinc-950">Maintenance</option>
              <option className="bg-zinc-950">Update</option>
            </select>
          </div>

          <div className="form-control">
            <label className="label font-medium text-zinc-300">Priority</label>
            <select
              name="priority"
              value={formData.priority}
              onChange={handleChange}
              className="select select-bordered w-full bg-zinc-950 border-zinc-800 text-zinc-100 focus:border-[#a3e635] focus:outline-none"
            >
              <option className="bg-zinc-950">Normal</option>
              <option className="bg-zinc-950">High</option>
              <option className="bg-zinc-950">Urgent</option>
            </select>
          </div>

          <div className="form-control">
            <label className="label font-medium text-zinc-300">Start Date</label>
            <input
              type="date"
              name="startDate"
              value={formData.startDate}
              onChange={handleChange}
              className="input input-bordered w-full bg-zinc-950 border-zinc-800 text-zinc-100 focus:border-[#a3e635] focus:outline-none"
            />
          </div>

          <div className="form-control">
            <label className="label font-medium text-zinc-300">End Date</label>
            <input
              type="date"
              name="endDate"
              value={formData.endDate}
              onChange={handleChange}
              className="input input-bordered w-full bg-zinc-950 border-zinc-800 text-zinc-100 focus:border-[#a3e635] focus:outline-none"
            />
          </div>

          <div className="form-control">
            <ImageInput
              label="Announcement Image (URL or upload)"
              value={formData.photoUrl}
              onChange={(url) => setFormData((p) => ({ ...p, photoUrl: url }))}
            />
          </div>

          <label className="flex items-center gap-3 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={formData.showOnHome}
              onChange={(e) => setFormData((p) => ({ ...p, showOnHome: e.target.checked }))}
              className="checkbox"
            />
            <span className="text-sm text-zinc-300">Show this announcement on the homepage</span>
          </label>

          <div className="modal-action justify-end gap-3 pt-2">
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={closeModal}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary btn-sm"
            >
              Update
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UpdateAnnouncementModal;
