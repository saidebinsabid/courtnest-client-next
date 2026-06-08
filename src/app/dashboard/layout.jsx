"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import {
  FaUser,
  FaClock,
  FaBullhorn,
  FaCheckCircle,
  FaHistory,
  FaUserShield,
  FaUsersCog,
  FaUsers,
  FaThLarge,
  FaTags,
  FaClipboardCheck,
  FaConciergeBell,
  FaStar,
  FaSignOutAlt,
} from "react-icons/fa";
import Logo from "@/components/ui/Logo";
import useUserRole from "@/hooks/useUserRole";
import Loading from "@/components/ui/Loading";
import useAuth from "@/hooks/useAuth";

const DashboardLayout = ({ children }) => {
  const pathname = usePathname();
  const router = useRouter();
  const { role, roleLoading } = useUserRole();
  const { user, logoutUser } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActiveLink = (href) => {
    return pathname === href;
  };

  const linkClass = (href) => {
    return isActiveLink(href)
      ? "flex items-center gap-3 px-4 py-3 text-sm font-semibold text-lime-400 bg-lime-400/10 border-l-4 border-lime-400 rounded-r-xl transition-all duration-300 shadow-[inset_1px_0_10px_rgba(163,230,53,0.05)]"
      : "flex items-center gap-3 px-4 py-3 text-sm font-medium text-zinc-400 hover:text-white hover:bg-white/5 rounded-xl transition-all duration-200";
  };

  const userLinks = (
    <div className="space-y-4">
      {/* Profile & Messages */}
      <div className="bg-zinc-900/40 border border-zinc-800/50 rounded-2xl p-2 space-y-1">
        <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest px-3 pt-1 pb-2 block">
          My Account
        </span>
        <li className="list-none">
          <Link href="/dashboard/user/profile" className={linkClass("/dashboard/user/profile")}>
            <FaUser className="text-lg shrink-0" />
            <span>My Profile</span>
          </Link>
        </li>
        <li className="list-none">
          <Link href="/dashboard/user/update-announcement" className={linkClass("/dashboard/user/update-announcement")}>
            <FaBullhorn className="text-lg shrink-0" />
            <span>Announcements</span>
          </Link>
        </li>
      </div>

      {/* Booking History */}
      <div className="bg-zinc-900/40 border border-zinc-800/50 rounded-2xl p-2 space-y-1">
        <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest px-3 pt-1 pb-2 block">
          Booking History
        </span>
        <li className="list-none">
          <Link href="/dashboard/user/pending-booking" className={linkClass("/dashboard/user/pending-booking")}>
            <FaClock className="text-lg shrink-0" />
            <span>Pending Bookings</span>
          </Link>
        </li>
      </div>
    </div>
  );

  const memberLinks = (
    <div className="space-y-4">
      {/* Profile & Messages */}
      <div className="bg-zinc-900/40 border border-zinc-800/50 rounded-2xl p-2 space-y-1">
        <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest px-3 pt-1 pb-2 block">
          My Account
        </span>
        <li className="list-none">
          <Link href="/dashboard/member/profile" className={linkClass("/dashboard/member/profile")}>
            <FaUser className="text-lg shrink-0" />
            <span>My Profile</span>
          </Link>
        </li>
        <li className="list-none">
          <Link href="/dashboard/member/all-announcement" className={linkClass("/dashboard/member/all-announcement")}>
            <FaBullhorn className="text-lg shrink-0" />
            <span>Announcements</span>
          </Link>
        </li>
      </div>

      {/* Bookings Section */}
      <div className="bg-zinc-900/40 border border-zinc-800/50 rounded-2xl p-2 space-y-1">
        <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest px-3 pt-1 pb-2 block">
          Bookings & Payments
        </span>
        <li className="list-none">
          <Link href="/dashboard/member/pending-booking" className={linkClass("/dashboard/member/pending-booking")}>
            <FaClock className="text-lg shrink-0" />
            <span>Pending Bookings</span>
          </Link>
        </li>
        <li className="list-none">
          <Link href="/dashboard/member/approved-booking" className={linkClass("/dashboard/member/approved-booking")}>
            <FaCheckCircle className="text-lg shrink-0" />
            <span>Approved Bookings</span>
          </Link>
        </li>
        <li className="list-none">
          <Link href="/dashboard/member/confirmed-booking" className={linkClass("/dashboard/member/confirmed-booking")}>
            <FaClipboardCheck className="text-lg shrink-0" />
            <span>Confirmed Bookings</span>
          </Link>
        </li>
        <li className="list-none">
          <Link href="/dashboard/member/payment-history" className={linkClass("/dashboard/member/payment-history")}>
            <FaHistory className="text-lg shrink-0" />
            <span>Payment History</span>
          </Link>
        </li>
        <li className="list-none">
          <Link href="/dashboard/member/reviews" className={linkClass("/dashboard/member/reviews")}>
            <FaStar className="text-lg shrink-0" />
            <span>My Reviews</span>
          </Link>
        </li>
      </div>
    </div>
  );

  const adminLinks = (
    <div className="space-y-4">
      {/* Profile & Messages Section */}
      <div className="bg-zinc-900/40 border border-zinc-800/50 rounded-2xl p-2.5 space-y-1">
        <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest px-3 pt-1 pb-2 block">
          Profile & General
        </span>
        <li className="list-none">
          <Link href="/dashboard/admin/profile" className={linkClass("/dashboard/admin/profile")}>
            <FaUserShield className="text-lg shrink-0" />
            <span>Admin Profile</span>
          </Link>
        </li>
        <li className="list-none">
          <Link href="/dashboard/admin/manage-announcement" className={linkClass("/dashboard/admin/manage-announcement")}>
            <FaBullhorn className="text-lg shrink-0" />
            <span>Make Announcement</span>
          </Link>
        </li>
      </div>

      {/* User Management Section */}
      <div className="bg-zinc-900/40 border border-zinc-800/50 rounded-2xl p-2.5 space-y-1">
        <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest px-3 pt-1 pb-2 block">
          User Control
        </span>
        <li className="list-none">
          <Link href="/dashboard/manage-user" className={linkClass("/dashboard/manage-user")}>
            <FaUsersCog className="text-lg shrink-0" />
            <span>Manage Members</span>
          </Link>
        </li>
        <li className="list-none">
          <Link href="/dashboard/all-user" className={linkClass("/dashboard/all-user")}>
            <FaUsers className="text-lg shrink-0" />
            <span>All Users</span>
          </Link>
        </li>
      </div>

      {/* Booking & Courts Section */}
      <div className="bg-zinc-900/40 border border-zinc-800/50 rounded-2xl p-2.5 space-y-1">
        <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest px-3 pt-1 pb-2 block">
          Court Operations
        </span>
        <li className="list-none">
          <Link href="/dashboard/manage-court" className={linkClass("/dashboard/manage-court")}>
            <FaThLarge className="text-lg shrink-0" />
            <span>Manage Courts</span>
          </Link>
        </li>
        <li className="list-none">
          <Link href="/dashboard/admin/manage-service" className={linkClass("/dashboard/admin/manage-service")}>
            <FaConciergeBell className="text-lg shrink-0" />
            <span>Manage Services</span>
          </Link>
        </li>
        <li className="list-none">
          <Link href="/dashboard/admin/manage-reviews" className={linkClass("/dashboard/admin/manage-reviews")}>
            <FaStar className="text-lg shrink-0" />
            <span>Manage Reviews</span>
          </Link>
        </li>
        <li className="list-none">
          <Link href="/dashboard/manage-booking" className={linkClass("/dashboard/manage-booking")}>
            <FaClipboardCheck className="text-lg shrink-0" />
            <span>Manage Bookings</span>
          </Link>
        </li>
        <li className="list-none">
          <Link href="/dashboard/admin/confirmed-booking" className={linkClass("/dashboard/admin/confirmed-booking")}>
            <FaClipboardCheck className="text-lg shrink-0" />
            <span>Confirmed Bookings</span>
          </Link>
        </li>
        <li className="list-none">
          <Link href="/dashboard/admin/manage-coupon" className={linkClass("/dashboard/admin/manage-coupon")}>
            <FaTags className="text-lg shrink-0" />
            <span>Manage Coupons</span>
          </Link>
        </li>
      </div>
    </div>
  );

  const handleLogout = async () => {
    try {
      await logoutUser();
      router.push("/");
    } catch (err) {
      console.error("Logout failed:", err);
    }
  };

  if (roleLoading) {
    return <Loading />;
  }

  return (
    <div className="lg:flex min-h-screen text-zinc-100 bg-gradient-to-br from-black via-[#0c0c0e] to-[#1c1c1f]">
      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
        />
      )}

      {/* Main column */}
      <div className="flex flex-col min-h-screen flex-1 order-2">
        {/* Topbar (Mobile only) */}
        <div className="bg-zinc-900/90 backdrop-blur-md border-b border-zinc-800/80 w-full lg:hidden shadow-md py-4 px-6 flex justify-between items-center">
          <button
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            className="h-10 w-10 flex items-center justify-center rounded-lg hover:bg-white/5 text-white hover:text-lime-400 cursor-pointer"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="h-6 w-6 stroke-current">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          <div className="text-white font-bold text-lg">Dashboard</div>
        </div>

        {/* Page content */}
        <div className="flex-grow flex flex-col p-6 lg:p-10">
          {children}
        </div>
      </div>

      {/* Sidebar */}
      <div
        onClick={() => setMobileOpen(false)}
        className={`fixed lg:sticky top-0 left-0 z-50 lg:z-auto order-1 h-screen lg:h-screen transform transition-transform duration-300 lg:translate-x-0 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex flex-col justify-between bg-[#0c0c0e]/95 border-r border-zinc-800/80 h-full w-72 p-6 text-white overflow-y-auto custom-scrollbar">
          <div className="space-y-6">
            {/* Logo */}
            <Logo />

            <div className="space-y-2">
              {role === "user" && userLinks}
              {role === "member" && memberLinks}
              {role === "admin" && adminLinks}
            </div>
          </div>

          {/* User Info & Logout at Bottom */}
          {user && (
            <div className="pt-6 mt-6 border-t border-zinc-800/50 flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <Image
                  src={user.photoURL || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde"}
                  alt={user.displayName || "User"}
                  width={40}
                  height={40}
                  unoptimized
                  className="w-10 h-10 rounded-full border border-lime-400/50 object-cover"
                />
                <div className="flex-grow overflow-hidden">
                  <h4 className="text-sm font-semibold truncate text-zinc-200">
                    {user.displayName || "User"}
                  </h4>
                  <p className="text-xs text-zinc-500 truncate">{user.email}</p>
                </div>
              </div>
              <button
                onClick={handleLogout}
                className="flex items-center justify-center gap-2 w-full py-2.5 px-4 text-xs font-semibold text-red-400 bg-red-500/10 hover:bg-red-500/25 border border-red-500/20 rounded-xl transition-all duration-200 cursor-pointer"
              >
                <FaSignOutAlt />
                <span>Sign Out</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout;
