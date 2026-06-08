"use client";

import React from "react";
import Link from "next/link";
import { RiPhoneLine, RiMailLine } from "react-icons/ri";
import Logo from "@/components/ui/Logo";
import { NAV_LINKS } from "./navItems";

const linkClass = "text-sm text-zinc-400 hover:text-[#a3e635] transition-colors";
const headingClass = "text-sm font-bold tracking-wider uppercase text-white";

const Footer = () => {
  return (
    <footer className="w-full bg-[#08080a] text-zinc-300 font-poppins mt-auto border-t-2 border-[#a3e635]/35">
      <div className="w-11/12 max-w-7xl mx-auto py-16 grid grid-cols-2 md:grid-cols-12 gap-10 lg:gap-8">
        {/* Brand & contact */}
        <div className="col-span-2 md:col-span-4 space-y-6">
          <Logo tone="dark" />

          <p className="text-sm leading-relaxed text-zinc-400 max-w-sm">
            We are around during working hours, Monday to Friday (8:00 – 16:00). Drop us
            a line any time and a real person will get back to you.
          </p>

          <div className="space-y-3 pt-1 text-sm text-zinc-300">
            <div className="flex items-center gap-3">
              <RiPhoneLine className="text-[#a3e635] text-xl" />
              <a href="tel:+1333" className="hover:text-[#a3e635] transition-colors">
                +1 (333) •••‑••••
              </a>
            </div>
            <div className="flex items-center gap-3">
              <RiMailLine className="text-[#a3e635] text-xl" />
              <a href="mailto:info@courtnest.com" className="hover:text-[#a3e635] transition-colors">
                info@courtnest.com
              </a>
            </div>
          </div>
        </div>

        {/* Quick Links — mirrors the navbar */}
        <div className="col-span-1 md:col-span-4 space-y-4">
          <h4 className={headingClass}>Quick Links</h4>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5">
            {NAV_LINKS.map((item) => (
              <li key={item.label}>
                <Link href={item.href} className={linkClass}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Newsletter */}
        <div className="col-span-2 md:col-span-4 space-y-4">
          <h4 className={headingClass}>Subscribe to Newsletter</h4>
          <form className="flex flex-col gap-3.5 max-w-sm" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              placeholder="Enter your email"
              className="bg-zinc-900 border border-zinc-700 text-zinc-100 px-4 py-3 rounded-lg text-sm w-full focus:outline-none focus:ring-2 focus:ring-[#a3e635] placeholder-zinc-500"
            />
            <button type="submit" className="btn btn-primary btn-sm w-fit">
              Subscribe
            </button>
          </form>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="w-11/12 max-w-7xl mx-auto py-6 text-center text-xs text-zinc-500">
          © {new Date().getFullYear()} CourtNest — Premium Court Rentals. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
