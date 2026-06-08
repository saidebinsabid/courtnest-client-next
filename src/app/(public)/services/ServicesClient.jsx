"use client";

import React from "react";
import { motion } from "framer-motion";
import ServiceCard from "@/components/service/ServiceCard";
import Facilities from "@/components/home/Facilities";
import { SkeletonCard } from "@/components/ui/Skeleton";
import { useGetServicesQuery } from "@/redux/api/servicesApi";

export default function ServicesClient() {
  const { data: services = [], isLoading } = useGetServicesQuery();

  return (
    <>
    <section className="bg-[#faf8f5] py-20">
      <div className="w-11/12 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="inline-flex items-center rounded-full border border-[#a3e635]/25 bg-[#a3e635]/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-widest text-[#a3e635]">
            Our Services
          </span>
          <h1 className="mt-4 font-poppins text-4xl lg:text-5xl font-extrabold uppercase tracking-tight text-zinc-900 leading-[1.05]">
            Everything you need to <span className="text-gradient-lime">get on court</span>
          </h1>
          <p className="mt-4 text-sm sm:text-base text-zinc-600 leading-relaxed">
            Browse what we offer — from hourly court rentals to coaching and
            group training. Pick what fits and we will take it from there.
          </p>
        </motion.div>

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <SkeletonCard key={i} className="aspect-[4/5]" />
            ))}
          </div>
        ) : services.length === 0 ? (
          <p className="text-center text-zinc-500 py-20">
            No services available right now. Please check back soon.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <ServiceCard key={service._id} service={service} />
            ))}
          </div>
        )}
      </div>
    </section>

      <Facilities />
    </>
  );
}
