"use client";

import React, { useState } from "react";
import { toast } from "react-toastify";
import {
  FaCalendarAlt,
  FaDollarSign,
  FaBuilding,
  FaClock,
  FaUsers,
  FaCalendarTimes,
  FaTools,
  FaParking,
  FaChair,
  FaFirstAid,
  FaBath,
  FaTint,
  FaLightbulb,
  FaFutbol,
} from "react-icons/fa";
import { TbSoccerField } from "react-icons/tb";
import { GiGolfFlag } from "react-icons/gi";
import useAuth from "@/hooks/useAuth";
import { useAddBookingMutation } from "@/redux/api/bookingsApi";
import { motion } from "framer-motion";
import {
  MdSportsBasketball,
  MdSportsCricket,
  MdSportsHockey,
  MdSportsSoccer,
  MdSportsTennis,
} from "react-icons/md";
import { GiShuttlecock } from "react-icons/gi";

const dayNames = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

const BookingModalCourt = ({ isOpen, setIsOpen, court }) => {
  const { user } = useAuth();
  const [addBooking, { isLoading: isBooking }] = useAddBookingMutation();

  const [selectedSlots, setSelectedSlots] = useState([]);
  const [selectedDate, setSelectedDate] = useState("");

  const {
    name,
    type,
    price,
    slots = [],
    surface,
    environment,
    capacity,
    slotDuration,
    closedDays = [],
    status,
    amenities = [],
  } = court || {};

  const todayName = dayNames[new Date().getDay()];
  const isClosedToday = closedDays.includes(todayName);

  const handleSlotToggle = (slot) => {
    setSelectedSlots((prev) =>
      prev.includes(slot) ? prev.filter((s) => s !== slot) : [...prev, slot]
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedDate || selectedSlots.length === 0) {
      toast.error("Please select a date and at least one slot.");
      return;
    }

    const bookingData = {
      courtId: court._id,
      courtName: name,
      userEmail: user?.email,
      userName: user?.displayName || "Unknown",
      courtType: type,
      date: selectedDate,
      slots: selectedSlots,
      totalPrice: price * selectedSlots.length,
      status: "pending",
      created_at: new Date(),
    };

    try {
      await addBooking(bookingData).unwrap();
      toast.success("Booking request sent successfully!");
      setIsOpen(false);
    } catch (err) {
      toast.error(err?.data?.message || "Booking failed.");
    }
  };

  const getCourtIcon = (type) => {
    switch (type.toLowerCase()) {
      case "tennis":
        return <MdSportsTennis className="text-green-700" />;
      case "badminton":
        return <GiShuttlecock className="text-green-700" />;
      case "football":
      case "soccer":
        return <MdSportsSoccer className="text-primary" />;
      case "cricket":
        return <MdSportsCricket className="text-primary" />;
      case "hockey":
        return <MdSportsHockey className="text-primary" />;
      case "basketball":
        return <MdSportsBasketball className="text-primary" />;
      default:
        return <MdSportsTennis className="text-primary" />;
    }
  };

  const iconMap = {
    "Changing Room": <FaTools className="text-primary" />,
    Washroom: <FaBath className="text-primary" />,
    Parking: <FaParking className="text-primary" />,
    "Drinking Water": <FaTint className="text-primary" />,
    Lighting: <FaLightbulb className="text-primary" />,
    "Equipment Available (Racquets, Balls)": (
      <FaFutbol className="text-primary" />
    ),
    "Seating Area": <FaChair className="text-primary" />,
    "First Aid Kit": <FaFirstAid className="text-primary" />,
  };

  const listVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.05 },
    }),
  };

  if (!isOpen) return null;

  return (
    <>
      <div
        className="modal modal-open modal-middle text-zinc-100"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-box rounded-2xl shadow-2xl border border-zinc-800 bg-[#0c0c0e] max-h-[90vh] overflow-y-auto p-8">
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="btn btn-sm btn-circle absolute right-4 top-4 hover:bg-zinc-800 text-zinc-400 hover:text-white border-none cursor-pointer"
          >
            ✕
          </button>

          <h3 className="text-3xl font-semibold mb-4 text-center text-white">
            Book <span className="text-[#a3e635] font-poppins">Court</span>
          </h3>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="bg-zinc-900/60 border border-zinc-800 p-4 rounded-xl shadow-md">
              <p className="text-lg font-medium text-center flex items-center justify-center gap-2 text-white">
                <GiGolfFlag className="text-[#a3e635]" />
                <span className="font-semibold">{name}</span>
              </p>

              <div className="flex flex-wrap gap-4 mt-2 justify-center text-sm">
                <div className="flex items-center gap-1 text-zinc-300">
                  {getCourtIcon(type)}
                  <strong>{type}</strong>
                </div>
                <div className="flex items-center gap-1 text-zinc-300">
                  <TbSoccerField className="text-zinc-500" />
                  <strong>{surface}</strong>
                </div>
                <div className="flex items-center gap-1 text-zinc-300">
                  <FaBuilding className="text-indigo-400" />
                  <strong>{environment}</strong>
                </div>
                <div className="flex items-center gap-1 text-zinc-300">
                  <FaUsers className="text-blue-400" />
                  <strong>{capacity} Users</strong>
                </div>
                <div className="flex items-center gap-1 text-zinc-300">
                  <FaClock className="text-[#a3e635]" />
                  <strong>{slotDuration}</strong>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-zinc-300">
              <p className="flex items-center gap-1 font-semibold">
                <FaDollarSign className="text-[#a3e635]" />
                <span>
                  Price per slot: <span className="font-normal text-white">${price}</span>
                </span>
              </p>

              <div className="flex items-start gap-2">
                <FaCalendarTimes className="mt-1 text-red-400" />
                <div>
                  <span className="font-semibold">Closed Days: </span>
                  <div className="flex flex-wrap gap-2 mt-1">
                    {closedDays.length > 0 ? (
                      closedDays.map((day, idx) => (
                        <span
                          key={idx}
                          className="bg-red-500/10 text-red-400 border border-red-500/20 px-3 py-0.5 rounded-full text-xs"
                        >
                          {day}
                        </span>
                      ))
                    ) : (
                      <span className="text-zinc-500">None</span>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold mb-2 text-zinc-300">Amenities:</p>
              <ul className="list-none space-y-2 text-zinc-400">
                {amenities.map((item, idx) => (
                  <motion.li
                    key={idx}
                    custom={idx}
                    initial="hidden"
                    animate="visible"
                    variants={listVariants}
                    className="flex items-center gap-3 text-sm"
                  >
                    <span className="text-xl">{iconMap[item] || "🛠️"}</span>
                    {item}
                  </motion.li>
                ))}
              </ul>
            </div>

            <div className="form-control">
              <label className="label text-sm font-semibold text-zinc-350">
                <span className="flex items-center gap-1">
                  <FaCalendarAlt className="text-[#a3e635]" /> Select Date
                </span>
              </label>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="input input-bordered w-full bg-zinc-950 border-zinc-800 text-zinc-100 focus:border-[#a3e635] focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block mb-2 text-sm font-medium text-zinc-300">
                Available Slots
              </label>
              <div className="grid grid-cols-3 gap-2">
                {slots.map((slot, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => handleSlotToggle(slot)}
                    className={`px-3 py-1.5 rounded-full text-sm font-medium transition border cursor-pointer ${
                      selectedSlots.includes(slot)
                        ? "text-black bg-[#a3e635] border-[#a3e635] font-extrabold"
                        : "bg-zinc-950 hover:bg-zinc-800 border-zinc-800 text-zinc-300"
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>

            <div className="border-t border-zinc-800/80 pt-4 text-right">
              <p className="text-sm font-semibold mb-3">
                Total Price:{" "}
                <span className="text-[#a3e635] text-2xl font-bold">
                  ${price * selectedSlots.length}
                </span>
              </p>
              <button
                type="submit"
                className={`w-full py-3 px-4 font-bold text-black rounded-xl transition duration-150 cursor-pointer ${
                  isClosedToday || status !== "Available"
                    ? "bg-zinc-800 text-zinc-500 cursor-not-allowed border-none"
                    : "bg-[#a3e635] hover:bg-[#bef264]"
                }`}
                disabled={isBooking || isClosedToday || status !== "Available"}
              >
                {isClosedToday
                  ? `Closed on ${todayName}`
                  : isBooking
                  ? "Processing..."
                  : "Submit Booking"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default BookingModalCourt;
