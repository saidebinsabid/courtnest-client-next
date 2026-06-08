"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import ServiceCard from "@/components/service/ServiceCard";
import { SkeletonCard } from "@/components/ui/Skeleton";
import { useGetHomeServicesQuery } from "@/redux/api/servicesApi";

const ServicesSection = () => {
  const { data: services = [], isLoading } = useGetHomeServicesQuery();

  // Nothing flagged for the homepage yet — keep the section out of the way.
  if (!isLoading && services.length === 0) return null;

  return (
    <section className="py-20">
      <div className="w-11/12 max-w-7xl mx-auto">
        {/* Header: title left, blurb right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 lg:items-end mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <span className="inline-flex items-center rounded-full border border-[#a3e635]/25 bg-[#a3e635]/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-widest text-[#a3e635]">
              Our Services
            </span>
            <h2 className="mt-4 font-poppins text-3xl sm:text-4xl lg:text-5xl font-extrabold uppercase tracking-tight text-zinc-900 leading-[1.05]">
              Built around how you <span className="text-gradient-lime">actually play</span>
            </h2>
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 text-sm sm:text-base text-zinc-600 leading-relaxed"
          >
            Whether you just want a court for an hour or you are chasing a real
            jump in your game, everything we offer is here — booking, coaching
            and group sessions, all in one place.
          </motion.p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {isLoading
            ? Array.from({ length: 3 }).map((_, i) => (
                <SkeletonCard key={i} className="aspect-[4/5]" />
              ))
            : services.map((service) => (
                <ServiceCard key={service._id} service={service} />
              ))}
        </div>

        {/* CTA */}
        <div className="mt-10 flex justify-center">
          <Link href="/services" className="btn btn-primary btn-lg">
            View All Services
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
