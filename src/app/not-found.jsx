"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import notFoundImg from "@/assets/404-left.jpg";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};
const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

export default function NotFound() {
  return (
    <main className="min-h-screen grid lg:grid-cols-2 bg-[#141414]">
      {/* Left: content */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="order-2 lg:order-1 flex flex-col items-start justify-center px-8 sm:px-14 lg:px-20 py-16 lg:py-0"
      >
        <motion.span
          variants={item}
          className="text-[11px] font-bold uppercase tracking-[0.35em] text-zinc-500"
        >
          Page Not Found
        </motion.span>

        <motion.h1
          variants={item}
          className="mt-5 flex items-center gap-4 font-poppins font-extrabold uppercase leading-none text-white text-6xl sm:text-7xl"
        >
          Error
          <span className="bg-[#a3e635] text-zinc-900 px-3 py-1 rounded-sm">404</span>
        </motion.h1>

        <motion.p
          variants={item}
          className="mt-6 max-w-md text-sm sm:text-base text-zinc-400 leading-relaxed"
        >
          Oops! The page you&apos;re looking for doesn&apos;t exist or has been moved.
          Let&apos;s get you back on track.
        </motion.p>

        <motion.div variants={item} className="mt-8">
          <Link href="/" className="btn btn-primary btn-lg uppercase tracking-wide">
            Back to Home
          </Link>
        </motion.div>
      </motion.div>

      {/* Right: image only (no overlays, icons or text) */}
      <motion.div
        initial={{ opacity: 0, scale: 1.05 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="order-1 lg:order-2 relative min-h-[38vh] lg:min-h-screen"
      >
        <Image
          src={notFoundImg}
          alt="Court not found"
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover"
        />
      </motion.div>
    </main>
  );
}
