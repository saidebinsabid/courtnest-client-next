"use client";

import React from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { FaPhoneAlt, FaEnvelope, FaChevronRight } from "react-icons/fa";
import contactBanner from "@/assets/contact-banner.png";
import contactForm from "@/assets/contact-form.jpg";
import contactBannerBg from "@/assets/contact-banner-bg.png";

const LocationSection = dynamic(() => import("@/components/home/LocationSection"), {
  ssr: false,
  loading: () => (
    <div className="h-[460px] w-full bg-gray-100 flex items-center justify-center text-gray-400">
      Loading Map…
    </div>
  ),
});

const fieldLabel = "block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1.5";
const fieldBase =
  "w-full px-4 py-2.5 rounded-lg border border-gray-300 bg-white text-gray-800 placeholder-gray-400 text-sm focus:border-[#a3e635] focus:ring-2 focus:ring-[#a3e635]/25 outline-none transition";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function ContactClient() {
  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  const onSubmit = () => {
    toast.success("Thanks! Your message is on its way — we'll be in touch shortly.");
    reset();
  };

  return (
    <div className="bg-[#faf8f5]">
      {/* Banner */}
      <section className="relative overflow-hidden bg-[#edeee6]">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-40 pointer-events-none"
          style={{ backgroundImage: `url(${contactBannerBg.src || contactBannerBg})` }}
        />
        <div className="relative w-11/12 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 items-end lg:items-stretch gap-8 pt-24 lg:pt-28">
          <motion.div
            initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-center pb-12 lg:pb-20"
          >
            <h1 className="font-poppins text-4xl sm:text-6xl lg:text-7xl font-extrabold uppercase tracking-tight text-zinc-900 leading-[0.95]">
              Contact<br />
              <span className="bg-[#a3e635] text-zinc-900 px-3 inline-block mt-2">Team</span>
            </h1>
            <nav className="mt-8 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-zinc-500">
              <Link href="/" className="hover:text-[#a3e635] transition-colors">Home</Link>
              <FaChevronRight className="text-[8px] text-[#a3e635]" />
              <span className="text-zinc-900">Contact Us</span>
            </nav>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex justify-center lg:justify-end self-end"
          >
            <Image src={contactBanner} alt="CourtNest players" priority
              className="w-auto h-[300px] sm:h-[400px] lg:h-[470px] object-contain object-bottom" />
          </motion.div>
        </div>
      </section>

      {/* Reach out form */}
      <section className="bg-white py-20 lg:py-24">
        <div className="w-11/12 max-w-6xl mx-auto">
          <motion.div variants={fadeUp} initial="hidden" whileInView="show"
            viewport={{ once: true, margin: "-80px" }} className="text-center mb-14">
            <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#a3e635]">Let&apos;s Talk</span>
            <h2 className="mt-3 font-poppins text-3xl sm:text-4xl lg:text-5xl font-extrabold uppercase tracking-tight text-zinc-900">
              Reach Out <span className="bg-[#a3e635] text-zinc-900 px-2">Anytime</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-stretch">
            <motion.div variants={fadeUp} initial="hidden" whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
              className="relative rounded-2xl overflow-hidden min-h-[320px] shadow-lg">
              <Image src={contactForm} alt="Get in touch" fill
                sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
            </motion.div>

            <motion.form variants={fadeUp} initial="hidden" whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
              onSubmit={handleSubmit(onSubmit)}
              className="bg-white rounded-2xl border border-gray-100 shadow-lg p-6 sm:p-8 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className={fieldLabel}>Full Name</label>
                  <input className={fieldBase} placeholder="e.g. John Doe"
                    {...register("name", { required: "Name is required" })} />
                  {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
                </div>
                <div>
                  <label className={fieldLabel}>Email</label>
                  <input type="email" className={fieldBase} placeholder="e.g. hello@email.com"
                    {...register("email", { required: "Email is required", pattern: { value: /^\S+@\S+$/i, message: "Enter a valid email" } })} />
                  {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className={fieldLabel}>Phone</label>
                  <input className={fieldBase} placeholder="e.g. +1 (97) 397 978" {...register("phone")} />
                </div>
                <div>
                  <label className={fieldLabel}>Subject</label>
                  <input className={fieldBase} placeholder="e.g. Membership" {...register("subject")} />
                </div>
              </div>

              <div>
                <label className={fieldLabel}>Message</label>
                <textarea rows={4} className={`${fieldBase} resize-none`}
                  placeholder="Write your message or questions here…"
                  {...register("message", { required: "Please write a message" })} />
                {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message.message}</p>}
              </div>

              <label className="flex items-start gap-2.5 cursor-pointer select-none">
                <input type="checkbox" className="mt-0.5 h-4 w-4 accent-[#a3e635] cursor-pointer"
                  {...register("terms", { required: true })} />
                <span className="text-xs text-zinc-600">
                  I have read and accepted the{" "}
                  <span className="text-[#a3e635] font-semibold">terms</span> and{" "}
                  <span className="text-[#a3e635] font-semibold">privacy</span>.
                </span>
              </label>
              {errors.terms && <p className="text-red-500 text-xs">Please accept the terms.</p>}

              <button type="submit" className="btn btn-primary">Send Message</button>
            </motion.form>
          </div>
        </div>
      </section>

      {/* Connect instantly */}
      <section className="bg-[#faf8f5] py-20 lg:py-24">
        <div className="w-11/12 max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }}>
            <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#a3e635]">Head Office</span>
            <h2 className="mt-3 font-poppins text-3xl sm:text-4xl lg:text-5xl font-extrabold uppercase tracking-tight text-zinc-900 leading-[1.05]">
              Connect With CourtNest{" "}
              <span className="bg-[#a3e635] text-zinc-900 px-2 inline-block">Instantly</span>
            </h2>
            <p className="mt-5 text-sm sm:text-base text-zinc-600 leading-relaxed max-w-md">
              Questions about a booking, membership, or coaching? Reach a real person
              during working hours — we usually reply the same day.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {[
              { icon: <FaPhoneAlt />, label: "Phone", value: "+1 (467) •••‑••••", href: "tel:+1467" },
              { icon: <FaEnvelope />, label: "Email", value: "info@courtnest.com", href: "mailto:info@courtnest.com" },
            ].map((c, i) => (
              <motion.a key={c.label} href={c.href} custom={i} variants={fadeUp}
                initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }}
                whileHover={{ y: -6 }}
                className="group rounded-2xl bg-[#0c0c0e] border border-white/10 p-6 flex flex-col gap-4 shadow-xl">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-extrabold uppercase tracking-widest text-white">{c.label}</span>
                  <span className="h-10 w-10 rounded-full bg-[#a3e635] text-black flex items-center justify-center transition-transform duration-300 group-hover:scale-110">{c.icon}</span>
                </div>
                <span className="text-zinc-300 text-sm group-hover:text-[#a3e635] transition-colors break-all">{c.value}</span>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* Full-width map */}
      <LocationSection fullWidth />
    </div>
  );
}
