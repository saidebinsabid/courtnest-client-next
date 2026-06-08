"use client";

import React from "react";
import { GiCrossMark } from "react-icons/gi";

const DescriptionModal = ({ isOpen, onClose, description }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md px-4">
      <div className="bg-[#0c0c0e] border border-zinc-800 rounded-xl shadow-lg max-w-2xl w-full p-6 relative overflow-y-auto max-h-[90vh] text-zinc-100">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-zinc-400 hover:text-white transition-colors text-xl"
        >
          <GiCrossMark />
        </button>
        <h2 className="text-xl font-bold text-[#a3e635] mb-4">Description</h2>
        <p className="text-zinc-300 whitespace-pre-line text-sm leading-relaxed">{description}</p>
      </div>
    </div>
  );
};

export default DescriptionModal;
