"use client";

import React, { useState } from "react";
import { FaStar, FaRegStar } from "react-icons/fa";
import Swal from "sweetalert2";
import Loading from "@/components/ui/Loading";
import MemberRoute from "@/routes/MemberRoute";
import { useGetMyReviewsQuery, useAddReviewMutation } from "@/redux/api/reviewsApi";

const statusStyle = {
  approved: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  pending: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  rejected: "bg-red-500/10 text-red-400 border-red-500/20",
};

const MemberReviewsPage = () => {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [title, setTitle] = useState("");
  const [comment, setComment] = useState("");
  const [saving, setSaving] = useState(false);

  const { data: reviews = [], isLoading } = useGetMyReviewsQuery();
  const [addReview] = useAddReviewMutation();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!rating) return Swal.fire("Hold on", "Please pick a star rating.", "warning");
    if (comment.trim().length < 3) return Swal.fire("Hold on", "Please write a short review.", "warning");

    setSaving(true);
    try {
      await addReview({ rating, comment, title }).unwrap();
      setRating(0); setTitle(""); setComment("");
      Swal.fire({
        icon: "success",
        title: "Thanks!",
        text: "Your review was submitted and is awaiting admin approval.",
        timer: 2200,
        showConfirmButton: false,
      });
    } catch (err) {
      Swal.fire("Error", err?.data?.message || "Could not submit.", "error");
    } finally {
      setSaving(false);
    }
  };

  if (isLoading) return <Loading />;

  return (
    <MemberRoute>
      <div className="w-full max-w-5xl mx-auto space-y-8 py-6 text-zinc-100">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white">My Reviews</h1>
          <p className="text-zinc-400 text-sm mt-1">
            Share your experience — approved reviews may appear on the homepage.
          </p>
        </div>

        {/* Submit form */}
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl bg-[#121214] border border-white/10 p-6 sm:p-8 space-y-5"
        >
          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-2">Your Rating</label>
            <div className="flex items-center gap-1.5 text-2xl">
              {Array.from({ length: 5 }).map((_, i) => {
                const v = i + 1;
                const active = (hover || rating) >= v;
                return (
                  <button
                    type="button"
                    key={v}
                    onClick={() => setRating(v)}
                    onMouseEnter={() => setHover(v)}
                    onMouseLeave={() => setHover(0)}
                    className="text-[#a3e635] cursor-pointer transition-transform hover:scale-110"
                    aria-label={`${v} star`}
                  >
                    {active ? <FaStar /> : <FaRegStar className="text-zinc-600" />}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-1.5">Title (optional)</label>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              maxLength={60}
              placeholder="e.g. Tennis Member"
              className="input input-bordered"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-1.5">Your Review</label>
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              rows={4}
              maxLength={600}
              placeholder="Tell others about your experience…"
              className="textarea textarea-bordered"
            />
          </div>

          <button type="submit" disabled={saving} className="btn btn-primary">
            {saving ? "Submitting…" : "Submit Review"}
          </button>
        </form>

        {/* My submitted reviews */}
        <div>
          <h2 className="text-lg font-bold text-white mb-4">Submitted ({reviews.length})</h2>
          {reviews.length === 0 ? (
            <p className="text-zinc-500 text-sm">You haven&apos;t written a review yet.</p>
          ) : (
            <div className="space-y-4">
              {reviews.map((r) => (
                <div key={r._id} className="rounded-2xl bg-[#121214] border border-white/10 p-5">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-0.5 text-[#a3e635]">
                      {Array.from({ length: 5 }).map((_, i) =>
                        i < r.rating ? <FaStar key={i} /> : <FaRegStar key={i} className="text-zinc-600" />
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      {r.showOnHome && (
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#a3e635]">On homepage</span>
                      )}
                      <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border ${statusStyle[r.status] || statusStyle.pending}`}>
                        {r.status}
                      </span>
                    </div>
                  </div>
                  {r.title && <p className="mt-2 text-sm font-semibold text-zinc-300">{r.title}</p>}
                  <p className="mt-1 text-sm text-zinc-400 leading-relaxed">{r.comment}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </MemberRoute>
  );
};

export default MemberReviewsPage;
