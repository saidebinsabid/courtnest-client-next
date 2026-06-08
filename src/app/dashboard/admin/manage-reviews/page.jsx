"use client";

import React, { useState } from "react";
import Image from "next/image";
import { FaStar, FaRegStar, FaCheck, FaTimes, FaTrash, FaExclamationCircle } from "react-icons/fa";
import Swal from "sweetalert2";
import Loading from "@/components/ui/Loading";
import AdminRoute from "@/routes/AdminRoute";
import {
  useGetReviewsQuery,
  useUpdateReviewMutation,
  useDeleteReviewMutation,
} from "@/redux/api/reviewsApi";

const FILTERS = ["all", "pending", "approved", "rejected"];
const statusStyle = {
  approved: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  pending: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  rejected: "bg-red-500/10 text-red-400 border-red-500/20",
};

const ManageReviewsPage = () => {
  const [filter, setFilter] = useState("all");

  const { data: reviews = [], isLoading } = useGetReviewsQuery(filter);
  const [updateReview] = useUpdateReviewMutation();
  const [deleteReview] = useDeleteReviewMutation();

  const patch = async (id, body) => {
    try {
      await updateReview({ id, ...body }).unwrap();
    } catch {
      Swal.fire("Error", "Could not update.", "error");
    }
  };

  const handleDelete = async (r) => {
    const ok = await Swal.fire({
      title: "Delete review?",
      text: `From ${r.name}`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Delete",
      confirmButtonColor: "#ef4444",
    });
    if (!ok.isConfirmed) return;
    try {
      await deleteReview(r._id).unwrap();
      Swal.fire({ icon: "success", title: "Deleted", timer: 1200, showConfirmButton: false });
    } catch {
      Swal.fire("Error", "Could not delete.", "error");
    }
  };

  if (isLoading) return <Loading />;

  return (
    <AdminRoute>
      <div className="w-full max-w-7xl mx-auto space-y-6 py-6 text-zinc-100">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-white">Manage Reviews</h1>
            <p className="text-zinc-400 text-sm mt-1">
              Approve or reject member reviews and pick which show on the homepage.
            </p>
          </div>
          <div className="flex gap-2 flex-wrap">
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold capitalize border cursor-pointer transition ${
                  filter === f
                    ? "bg-[#a3e635] text-black border-[#a3e635]"
                    : "bg-zinc-900 text-zinc-300 border-zinc-800 hover:border-zinc-700"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {reviews.length === 0 ? (
          <div className="flex flex-col items-center justify-center text-center py-20 bg-zinc-900/40 border border-zinc-800 rounded-2xl">
            <FaExclamationCircle className="text-5xl text-[#a3e635]/85 mb-4" />
            <h3 className="text-xl font-semibold text-white">No reviews here</h3>
            <p className="text-zinc-500 text-sm mt-1">Nothing matches this filter yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {reviews.map((r) => (
              <div key={r._id} className="rounded-2xl bg-[#121214] border border-white/10 p-5 flex flex-col gap-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    {r.photoURL ? (
                      <Image src={r.photoURL} alt={r.name} width={40} height={40} unoptimized className="h-10 w-10 rounded-full object-cover border border-white/10" />
                    ) : (
                      <span className="h-10 w-10 rounded-full bg-[#a3e635] text-black font-bold flex items-center justify-center">
                        {r.name?.charAt(0)?.toUpperCase() || "M"}
                      </span>
                    )}
                    <div className="min-w-0">
                      <p className="font-semibold text-white truncate">{r.name}</p>
                      <p className="text-xs text-zinc-500 truncate">{r.title || r.email}</p>
                    </div>
                  </div>
                  <span className={`shrink-0 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border ${statusStyle[r.status] || statusStyle.pending}`}>
                    {r.status}
                  </span>
                </div>

                <div className="flex items-center gap-0.5 text-[#a3e635]">
                  {Array.from({ length: 5 }).map((_, i) =>
                    i < r.rating ? <FaStar key={i} /> : <FaRegStar key={i} className="text-zinc-600" />
                  )}
                </div>

                <p className="text-sm text-zinc-400 leading-relaxed line-clamp-4">{r.comment}</p>

                <div className="flex flex-wrap items-center gap-2 mt-auto pt-2 border-t border-white/5">
                  {r.status !== "approved" && (
                    <button onClick={() => patch(r._id, { status: "approved" })} className="btn btn-primary btn-sm">
                      <FaCheck /> Approve
                    </button>
                  )}
                  {r.status !== "rejected" && (
                    <button onClick={() => patch(r._id, { status: "rejected" })} className="btn btn-secondary btn-sm">
                      <FaTimes /> Reject
                    </button>
                  )}
                  {r.status === "approved" && (
                    <label className="flex items-center gap-2 cursor-pointer select-none ml-1">
                      <input
                        type="checkbox"
                        checked={!!r.showOnHome}
                        onChange={() => patch(r._id, { showOnHome: !r.showOnHome })}
                        className="checkbox checkbox-sm"
                      />
                      <span className="text-xs text-zinc-300">Show on homepage</span>
                    </label>
                  )}
                  <button onClick={() => handleDelete(r)} className="btn btn-error btn-sm ml-auto">
                    <FaTrash />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </AdminRoute>
  );
};

export default ManageReviewsPage;
