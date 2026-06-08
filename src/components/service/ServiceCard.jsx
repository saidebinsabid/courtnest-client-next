"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { FiArrowUpRight } from "react-icons/fi";

/**
 * Image-backed service card — title bottom-left, lime "view" arrow bottom-right.
 * `unoptimized` so admin-entered URLs from any host work without host whitelisting.
 */
const ServiceCard = ({ service, href = "/services" }) => {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
      className="group relative overflow-hidden rounded-2xl aspect-[4/5] border border-white/10"
    >
      <Image
        src={service.image}
        alt={service.title}
        fill
        unoptimized
        sizes="(max-width: 768px) 100vw, 25vw"
        className="object-cover transition-transform duration-700 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

      {service.category && (
        <span className="absolute top-4 left-4 rounded-full bg-black/50 backdrop-blur-sm border border-white/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-white/90">
          {service.category}
        </span>
      )}

      <div className="absolute inset-x-0 bottom-0 p-5 flex items-end justify-between gap-3">
        <div>
          <h3 className="text-white font-extrabold text-lg leading-tight uppercase tracking-tight">
            {service.title}
          </h3>
          {service.price != null && (
            <p className="mt-1 text-sm text-[#a3e635] font-semibold">
              From ${service.price}
            </p>
          )}
        </div>
        <Link
          href={href}
          aria-label={`View ${service.title}`}
          className="shrink-0 w-11 h-11 rounded-full bg-[#a3e635] text-black flex items-center justify-center transition-transform duration-300 group-hover:rotate-45 group-hover:scale-110"
        >
          <FiArrowUpRight className="text-xl" />
        </Link>
      </div>
    </motion.div>
  );
};

export default ServiceCard;
