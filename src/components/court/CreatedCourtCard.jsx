"use client";

import React from "react";
import Image from "next/image";
import { FaTrash, FaEdit } from "react-icons/fa";
import Swal from "sweetalert2";
import { useDeleteCourtMutation } from "@/redux/api/courtsApi";

// Hoisted to module scope so a new component type isn't created on every render.
const DetailItem = ({ label, value }) => (
  <div className="space-y-0.5">
    <p className="text-zinc-500 text-[10px] uppercase font-semibold tracking-wider">{label}</p>
    <p className="font-semibold text-zinc-100 text-xs">{value}</p>
  </div>
);

const CreatedCourtCard = ({ court, setEditingCourt }) => {
  const [deleteCourt] = useDeleteCourtMutation();

  const handleDelete = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#ef4444",
      cancelButtonColor: "#27272a",
      confirmButtonText: "Yes, delete it!",
      background: "#0e0e11",
      color: "#f4f4f5",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await deleteCourt(id).unwrap();
          Swal.fire({
            icon: "success",
            title: "Deleted!",
            text: "The court has been deleted.",
            background: "#0e0e11",
            color: "#f4f4f5",
          });
        } catch {
          Swal.fire("Error", "Could not delete the court.", "error");
        }
      }
    });
  };

  return (
    <div className="bg-zinc-900/80 rounded-2xl shadow-lg border border-zinc-800/80 overflow-hidden hover:shadow-lime-400/5 transition-all duration-300 flex flex-col justify-between h-full text-zinc-100 backdrop-blur-md">
      <div>
        <div className="relative h-48 w-full">
          <Image
            src={court.image}
            alt={court.type}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover rounded-t-2xl"
          />
          <div className="absolute top-3 left-3 px-3 py-1 text-[10px] font-bold bg-[#a3e635] text-black rounded-full uppercase tracking-wider shadow">
            {court.type}
          </div>
        </div>

        <div className="p-5 space-y-4">
          <div>
            <h3 className="text-lg font-bold text-white leading-tight">{court.name}</h3>
            <p className="text-xs text-zinc-400 mt-1 line-clamp-2">{court.description}</p>
          </div>

          <div className="grid grid-cols-3 gap-3 p-3 bg-zinc-950/50 rounded-xl border border-zinc-800/40">
            <DetailItem label="Surface" value={court.surface} />
            <DetailItem label="Environment" value={court.environment} />
            <DetailItem label="Price" value={`$${court.price}`} />
          </div>

          <div className="grid grid-cols-2 gap-3 text-sm">
            <DetailItem label="Capacity" value={`${court.capacity} players`} />
            <DetailItem label="Slot" value={court.slotDuration} />
          </div>

          {court.slots?.length > 0 && (
            <div className="space-y-1.5">
              <h4 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Available Slots</h4>
              <div className="flex flex-wrap gap-1.5">
                {court.slots.map((slot, i) => (
                  <span
                    key={i}
                    className="px-2 py-0.5 text-[10px] bg-[#a3e635]/10 text-[#a3e635] rounded-lg font-bold border border-[#a3e635]/20"
                  >
                    {slot}
                  </span>
                ))}
              </div>
            </div>
          )}

          {court.closedDays?.length > 0 && (
            <div className="space-y-1.5">
              <h4 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Closed Days</h4>
              <div className="flex flex-wrap gap-1.5">
                {court.closedDays.map((day, i) => (
                  <span key={i} className="px-2 py-0.5 text-[10px] bg-zinc-950 text-zinc-450 rounded-lg border border-zinc-800/40">
                    {day}
                  </span>
                ))}
              </div>
            </div>
          )}

          {court.amenities?.length > 0 && (
            <div className="space-y-1.5">
              <h4 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Amenities</h4>
              <div className="flex flex-wrap gap-1.5">
                {court.amenities.map((a, i) => (
                  <span
                    key={i}
                    className="px-2 py-0.5 text-[10px] bg-zinc-950 text-zinc-300 rounded-lg border border-zinc-800/40"
                  >
                    {a}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="p-5 border-t border-zinc-800/60 flex justify-between gap-4 mt-auto">
        <button
          onClick={() => setEditingCourt(court)}
          className="flex-1 flex items-center justify-center gap-1.5 py-2 px-3 bg-[#a3e635] hover:bg-[#a3e635] text-black text-xs font-bold rounded-xl transition-all duration-150 cursor-pointer"
        >
          <FaEdit /> <span>Update</span>
        </button>

        <button
          onClick={() => handleDelete(court._id)}
          className="flex-1 flex items-center justify-center gap-1.5 py-2 px-3 bg-red-500/10 hover:bg-red-500 text-red-400 hover:text-white border border-red-500/20 hover:border-red-500 text-xs font-bold rounded-xl transition-all duration-150 cursor-pointer"
        >
          <FaTrash /> <span>Delete</span>
        </button>
      </div>
    </div>
  );
};

export default CreatedCourtCard;
