"use client";

import React from "react";
import { motion } from "framer-motion";

const Loading = () => {
  const logoText = "COURTNEST";

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#09090b]/90 backdrop-blur-md">
      {/* Animation Container */}
      <div className="relative flex flex-col items-center justify-center h-48 w-48">
        
        {/* Bouncing Tennis Ball */}
        <motion.div
          className="w-12 h-12 z-10 drop-shadow-[0_0_18px_rgba(163,230,53,0.75)]"
          animate={{
            y: [0, -80, 0],
            scaleY: [1, 0.7, 1.1, 1], // Squash on impact, stretch on rise
            scaleX: [1, 1.2, 0.9, 1]
          }}
          transition={{
            y: {
              duration: 0.6,
              ease: "easeInOut",
              repeat: Infinity,
            },
            scaleY: {
              duration: 0.6,
              ease: "easeInOut",
              repeat: Infinity,
            },
            scaleX: {
              duration: 0.6,
              ease: "easeInOut",
              repeat: Infinity,
            }
          }}
        >
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <defs>
              {/* Spherical shading: highlight top-left, shadow bottom-right */}
              <radialGradient id="tballFill" cx="36%" cy="30%" r="72%">
                <stop offset="0%" stopColor="#e6fbab" />
                <stop offset="42%" stopColor="#a3e635" />
                <stop offset="100%" stopColor="#71a916" />
              </radialGradient>
            </defs>
            {/* Ball body with a thin rim so the edge reads as a sphere */}
            <circle
              cx="50"
              cy="50"
              r="47"
              fill="url(#tballFill)"
              stroke="rgba(0,0,0,0.18)"
              strokeWidth="1.5"
            />
            {/* Two curved seams (the tennis-ball "border" lines) bulging inward */}
            <path
              d="M15 13 Q45 50 15 87"
              fill="none"
              stroke="#fcfdf7"
              strokeWidth="3.4"
              strokeLinecap="round"
            />
            <path
              d="M85 13 Q55 50 85 87"
              fill="none"
              stroke="#fcfdf7"
              strokeWidth="3.4"
              strokeLinecap="round"
            />
            {/* Soft glossy highlight */}
            <ellipse cx="36" cy="30" rx="13" ry="9" fill="rgba(255,255,255,0.35)" />
          </svg>
        </motion.div>

        {/* Shadow that shrinks as ball rises */}
        <motion.div
          className="w-10 h-2 bg-black/60 rounded-full blur-[2px] mt-2"
          animate={{
            scale: [1, 0.2, 1],
            opacity: [0.8, 0.2, 0.8]
          }}
          transition={{
            duration: 0.6,
            ease: "easeInOut",
            repeat: Infinity,
          }}
        />

        {/* Bouncing surface line (court floor representation) */}
        <div className="w-20 h-[2px] bg-zinc-800 rounded-full mt-1" />
      </div>

      {/* Pulsing Loading Text */}
      <div className="flex gap-1.5 mt-4">
        {logoText.split("").map((char, index) => (
          <motion.span
            key={index}
            className={`text-2xl font-black tracking-widest font-sans uppercase ${
              index >= 5 ? "text-[#a3e635] drop-shadow-[0_0_10px_rgba(163,230,53,0.4)]" : "text-white"
            }`}
            animate={{
              opacity: [0.2, 1, 0.2],
              y: [0, -5, 0]
            }}
            transition={{
              duration: 1.2,
              repeat: Infinity,
              delay: index * 0.1,
              ease: "easeInOut"
            }}
          >
            {char}
          </motion.span>
        ))}
      </div>
      
      {/* Loading subtext */}
      <motion.p 
        className="text-xs text-zinc-500 uppercase tracking-widest mt-3 font-medium"
        animate={{ opacity: [0.4, 0.8, 0.4] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
      >
        Please wait a moment
      </motion.p>
    </div>
  );
};

export default Loading;
