"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FaTimes } from "react-icons/fa";
import Swal from "sweetalert2";
import ImageInput from "@/components/ui/ImageInput";
import {
  useAddServiceMutation,
  useUpdateServiceMutation,
} from "@/redux/api/servicesApi";

const empty = {
  title: "",
  description: "",
  image: "",
  price: "",
  category: "General",
  showOnHome: false,
};

const ServiceFormModal = ({ isOpen, onClose, service }) => {
  const [addService] = useAddServiceMutation();
  const [updateService] = useUpdateServiceMutation();
  const isEdit = Boolean(service?._id);
  const [form, setForm] = useState(
    service ? { ...empty, ...service, price: service.price ?? "" } : empty
  );
  const [saving, setSaving] = useState(false);

  const set = (key) => (e) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title || !form.description || !form.image) {
      Swal.fire("Missing fields", "Title, description and image are required.", "warning");
      return;
    }
    setSaving(true);
    try {
      const payload = {
        title: form.title,
        description: form.description,
        image: form.image,
        price: form.price,
        category: form.category,
        showOnHome: form.showOnHome,
      };
      if (isEdit) {
        await updateService({ id: service._id, ...payload }).unwrap();
      } else {
        await addService(payload).unwrap();
      }
      Swal.fire({
        icon: "success",
        title: isEdit ? "Service updated" : "Service created",
        timer: 1500,
        showConfirmButton: false,
      });
      onClose();
    } catch (err) {
      Swal.fire("Error", err?.data?.message || "Something went wrong.", "error");
    } finally {
      setSaving(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/72 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 280, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg max-h-[90vh] overflow-y-auto custom-scrollbar rounded-2xl bg-[#121214] border border-white/10 p-7 text-zinc-100"
          >
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-2xl font-bold text-white">
                {isEdit ? "Update" : "Add"} <span className="text-[#a3e635]">Service</span>
              </h3>
              <button
                onClick={onClose}
                className="h-9 w-9 flex items-center justify-center rounded-full hover:bg-white/5 text-zinc-400 hover:text-white cursor-pointer"
              >
                <FaTimes />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-zinc-300 mb-1">Title</label>
                <input value={form.title} onChange={set("title")} className="input input-bordered" placeholder="e.g. Private Coaching Session" />
              </div>

              <div>
                <label className="block text-sm font-medium text-zinc-300 mb-1">Description</label>
                <textarea value={form.description} onChange={set("description")} rows={3} className="textarea textarea-bordered" placeholder="Short, clear description…" />
              </div>

              <ImageInput value={form.image} onChange={(url) => setForm((f) => ({ ...f, image: url }))} label="Service Image (URL or upload)" />

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-zinc-300 mb-1">Price ($)</label>
                  <input type="number" min="0" step="0.01" value={form.price} onChange={set("price")} className="input input-bordered" placeholder="Optional" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-zinc-300 mb-1">Category</label>
                  <input value={form.category} onChange={set("category")} className="input input-bordered" placeholder="e.g. Coaching" />
                </div>
              </div>

              <label className="flex items-center gap-3 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={form.showOnHome}
                  onChange={(e) => setForm((f) => ({ ...f, showOnHome: e.target.checked }))}
                  className="checkbox"
                />
                <span className="text-sm text-zinc-300">Show this service on the homepage</span>
              </label>

              <div className="flex justify-end gap-3 pt-2">
                <button type="button" onClick={onClose} className="btn btn-secondary btn-sm">Cancel</button>
                <button type="submit" disabled={saving} className="btn btn-primary btn-sm">
                  {saving ? "Saving…" : isEdit ? "Update Service" : "Create Service"}
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ServiceFormModal;
