"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import bannerBgNet from "@/assets/banner-bg-net.jpg";
import banneHuman from "@/assets/banne-human.png";
import bannerBg from "@/assets/banner-bg.png";
import banner1 from "@/assets/banner1.webp";
import banner2 from "@/assets/banner2.webp";
import banner3 from "@/assets/banner3.webp";
import banner4 from "@/assets/banner4.webp";
import banner5 from "@/assets/banner5.webp";

const MotionImage = motion.create(Image);

const Hero = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const images = [banner1, banner2, banner3, banner4, banner5];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [images.length]);

  // Framer Motion animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: 50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { ease: "easeOut", duration: 0.8 },
    },
  };

  const humanVariants = {
    hidden: { opacity: 0, x: 80, scale: 0.98 },
    visible: {
      opacity: 1,
      x: 0,
      scale: 1,
      transition: { ease: "easeOut", duration: 0.9, delay: 0.15 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, x: 70, rotate: 3 },
    visible: {
      opacity: 1,
      x: 0,
      rotate: 3,
      transition: { ease: "easeOut", duration: 0.9, delay: 0.3 },
    },
  };

  return (
    <section className="relative min-h-[92vh] lg:min-h-[95vh] w-full flex items-start lg:items-center justify-center overflow-hidden bg-[#160501] font-poppins pt-24 sm:pt-28 pb-12 lg:py-0">
      
      {/* BACKGROUND GRADIENTS */}
      <div className="absolute inset-0 bg-[#160501]" />
      <div className="absolute inset-0 bg-gradient-to-tr from-[#140602] via-transparent to-[#e04f16]/30 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-br from-[#df4f15] via-[#ba3604]/80 to-[#140602]/95 pointer-events-none" />

      {/* BACKGROUND LAYER 1: NET PATTERN */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-[0.10] pointer-events-none mix-blend-screen"
        style={{ backgroundImage: `url(${bannerBgNet.src || bannerBgNet})` }}
      />

      {/* BACKGROUND LAYER 2: RACKET/GRAPHICS */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-[0.15] pointer-events-none mix-blend-color-dodge"
        style={{ backgroundImage: `url(${bannerBg.src || bannerBg})` }}
      />

      {/* BACKGROUND LAYER 4: GIANT COURTNEST TEXT AT THE BOTTOM (Enlarged) */}
      <div
        className="absolute bottom-[0.5vw] left-0 w-full text-[13vw] lg:text-[15vw] font-black text-white opacity-[0.12] select-none leading-none pointer-events-none text-center uppercase tracking-tight z-0"
      >
        CourtNest
      </div>

      {/* CENTER: HUMAN PLAYER IMAGE (Flushed to absolute bottom and centered) */}
      <div className="absolute bottom-0 left-1/2 lg:left-[58%] -translate-x-1/2 h-[48vh] sm:h-[58vh] lg:h-[82vh] z-10 pointer-events-none">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={humanVariants}
          className="h-full"
        >
          <Image
            className="h-full w-auto object-contain object-bottom pointer-events-none drop-shadow-[0_10px_35px_rgba(0,0,0,0.6)]"
            src={banneHuman}
            alt="CourtNest Athlete"
            priority
          />
        </motion.div>
      </div>

      {/* FOREGROUND CONTENT */}
      <div className="w-11/12 max-w-7xl mx-auto z-10 relative">
        {/* Adjusted mobile grid alignment to items-start to push text upwards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-4 items-start lg:items-center">
          
          {/* LEFT: TEXT CONTENT (Translated upwards on mobile/tablet) */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            className="lg:col-span-5 flex flex-col items-start text-left text-white max-w-xl lg:max-w-none translate-y-0 sm:-translate-y-6 lg:translate-y-3"
          >
            {/* Tag Badge */}
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center px-3.5 py-1 rounded-full text-[10px] sm:text-xs font-semibold tracking-wide text-white bg-white/10 backdrop-blur-md border border-white/15 mb-2 sm:mb-6"
            >
              Premium Court Rentals
            </motion.div>

            {/* Main Heading */}
            <motion.h2
              variants={itemVariants}
              className="text-3xl sm:text-[2.6rem] lg:text-[3.9rem] font-extrabold uppercase leading-[1.05] tracking-tight mb-2.5 sm:mb-5"
            >
              Premium <br className="hidden sm:inline" />
              Courts <br className="hidden lg:inline" />
              For Every <br className="hidden sm:inline" />
              Player
            </motion.h2>

            {/* Description */}
            <motion.p
              variants={itemVariants}
              className="text-xs sm:text-sm lg:text-base text-white/80 leading-relaxed mb-4 sm:mb-8 max-w-xs sm:max-w-md"
            >
              Book premium sports courts instantly—from pickleball and tennis to badminton and basketball. Rent top-tier facilities, connect with fellow players, and elevate your sports experience.
            </motion.p>

            {/* CTA Button */}
            <motion.div variants={itemVariants}>
              <Link
                href="/court"
                className="btn btn-primary px-6 py-2.5 sm:px-8 sm:py-3 h-auto text-xs sm:text-sm"
              >
                Book a Court
              </Link>
            </motion.div>
          </motion.div>

          {/* MIDDLE: EMPTY SPACE FOR ALIGNED ATHLETE */}
          <div className="hidden lg:block lg:col-span-4 pointer-events-none" />

          {/* RIGHT: FLOATING RATING/INFO CARD (Hidden on mobile/tablet) */}
          <div className="hidden lg:flex lg:col-span-3 justify-center lg:justify-end items-center z-20 h-full lg:-translate-y-12">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={cardVariants}
              whileHover={{ y: -6, rotate: 3, transition: { duration: 0.3 } }}
              className="bg-white rounded-2xl p-4 shadow-2xl w-full max-w-[245px] sm:max-w-[255px] text-black border border-gray-100 flex flex-col relative"
            >
              {/* Rating Section */}
              <div className="flex justify-between items-center mb-3">
                <span className="text-3xl font-extrabold tracking-tight">4.8</span>
                <div className="flex flex-col items-end">
                  <div className="flex items-center justify-center bg-[#a3e635]/20 text-[#71af11] p-1 rounded-lg text-xs font-bold">
                    ★
                  </div>
                  <span className="text-[9px] text-gray-500 font-semibold tracking-wide uppercase mt-0.5">
                    Member Rating
                  </span>
                </div>
              </div>

              {/* Image Slideshow Container */}
              <div className="relative rounded-xl overflow-hidden mb-3 aspect-[16/10] bg-gray-100 border border-gray-100 shadow-inner">
                <AnimatePresence mode="wait">
                  <MotionImage
                    key={currentImageIndex}
                    src={images[currentImageIndex]}
                    alt={`Sports Court Preview ${currentImageIndex + 1}`}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.6, ease: "easeInOut" }}
                    fill
                    sizes="250px"
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                </AnimatePresence>
              </div>

              {/* Review Description */}
              <p className="text-[11px] text-gray-600 mb-3 leading-relaxed font-medium">
                Our members enjoy pristine, professional-grade court surfaces, seamless online booking, and an active local pickleball community.
              </p>

              {/* Link */}
              <Link
                href="/about-us"
                className="flex items-center gap-1 text-[11px] font-bold text-black hover:text-[#a3e635] transition-colors"
              >
                How It Works <span className="text-[#a3e635]">➔</span>
              </Link>
            </motion.div>
          </div>

        </div>
      </div>

    </section>
  );
};

export default Hero;
