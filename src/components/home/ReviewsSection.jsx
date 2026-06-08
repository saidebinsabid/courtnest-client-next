"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import reviewLeft from "@/assets/client-review-left.jpg";
import { useGetHomeReviewsQuery } from "@/redux/api/reviewsApi";

const Heading = ({ className = "" }) => (
  <div className={`text-center ${className}`}>
    <span className="text-[11px] font-bold uppercase tracking-[0.35em] text-zinc-400">
      Testimonial
    </span>
    <h2 className="mt-3 font-poppins text-4xl sm:text-5xl lg:text-6xl font-extrabold uppercase tracking-tight text-white leading-[1.04]">
      Why CourtNest
      <br />
      Members
      <br />
      <span className="inline-block bg-[#a3e635] text-zinc-900 px-3 mt-2">Love Us</span>
    </h2>
  </div>
);

const Quote = ({ review, align = "right" }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-60px" }}
    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    className={`max-w-sm ${align === "right" ? "lg:ml-auto lg:text-right" : ""}`}
  >
    <p className="text-sm text-zinc-300 leading-relaxed">“{review.comment}”</p>
    <div
      className={`mt-4 flex items-center gap-3 ${
        align === "right" ? "lg:flex-row-reverse lg:text-right" : ""
      }`}
    >
      {review.photoURL ? (
        <Image
          src={review.photoURL}
          alt={review.name}
          width={44}
          height={44}
          unoptimized
          className="h-11 w-11 rounded-full object-cover border-2 border-[#a3e635]/60"
        />
      ) : (
        <span className="h-11 w-11 rounded-full bg-[#a3e635] text-zinc-900 font-extrabold flex items-center justify-center">
          {review.name?.charAt(0)?.toUpperCase() || "M"}
        </span>
      )}
      <div className="min-w-0">
        <p className="font-bold text-white uppercase tracking-tight text-sm truncate">
          {review.name}
        </p>
        <p className="text-xs text-zinc-500 truncate">{review.title || "CourtNest Member"}</p>
      </div>
    </div>
  </motion.div>
);

const ReviewsSection = () => {
  const { data: reviews = [] } = useGetHomeReviewsQuery();

  if (reviews.length === 0) return null;
  const [r0, r1] = reviews;

  return (
    <section className="relative overflow-hidden bg-[#161616] text-white">
      <div className="lg:grid lg:grid-cols-2 lg:min-h-[640px]">
        {/* LEFT: image */}
        <div className="relative h-[340px] lg:h-auto">
          <Image
            src={reviewLeft}
            alt="CourtNest members"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-[#0c2a18]/35 to-black/40" />
        </div>

        {/* RIGHT: reviews (top & bottom on lg) */}
        <div className="relative flex flex-col lg:justify-between gap-12 px-6 sm:px-10 lg:px-14 py-14 lg:py-16">
          {/* Heading — in flow on mobile, absolutely centered on lg */}
          <Heading className="lg:hidden" />
          {r0 && <Quote review={r0} />}
          {r1 && <Quote review={r1} />}
        </div>
      </div>

      {/* Heading centered over the whole section (desktop) */}
      <div className="hidden lg:flex absolute inset-0 items-center justify-center pointer-events-none px-4">
        <Heading />
      </div>
    </section>
  );
};

export default ReviewsSection;
