"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import Logo from "@/components/ui/Logo";
import useAuth from "@/hooks/useAuth";
import {
  FaBars,
  FaTimes,
  FaUserCheck,
  FaTachometerAlt,
  FaSignOutAlt,
} from "react-icons/fa";
import { NAV_LINKS } from "./navItems";

const Navbar = () => {
  const pathname = usePathname();
  const router = useRouter();
  const isHome = pathname === "/";
  // Pages with a full-bleed banner the navbar should float over.
  const isContact = pathname === "/contact";
  const hasBanner = isHome || isContact;
  const [isSticky, setSticky] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { user, logoutUser, loading } = useAuth();

  const defaultAvatar =
    "https://img.freepik.com/free-vector/smiling-young-man-glasses_1308-174702.jpg";

  useEffect(() => {
    // Only banner pages need the scroll listener; without a banner the navbar is
    // always solid (handled by the `solid` derived value below).
    if (!hasBanner) return;
    // Float transparent at the top, solid once the user scrolls past 50px.
    const handleScroll = () => setSticky(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [hasBanner]);

  const handleLogout = async () => {
    try {
      await logoutUser();
      router.push("/");
    } catch (err) {
      console.error("Logout failed:", err);
    }
  };

  const isActive = (href) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  // Solid = scrolled, or a page without a banner → black glass bar.
  const solid = isSticky || !hasBanner;
  // The only light-background state is floating transparently over the light
  // contact banner; everywhere else (the black solid bar or the dark home hero)
  // the navbar sits on a dark surface, so text + logo go light.
  const onLightBanner = !solid && isContact;
  const lightOnDark = !onLightBanner;

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 font-poppins transition-[background-color,backdrop-filter,padding,box-shadow] duration-500 ease-out ${
        solid
          ? "py-3 bg-[#08080a]/95 backdrop-blur-xl border-b border-[#a3e635]/25 shadow-[0_8px_30px_-12px_rgba(0,0,0,0.55)]"
          : "py-5 bg-transparent"
      }`}
    >
      <div className="w-11/12 max-w-7xl mx-auto flex items-center justify-between">
        {/* LOGO */}
        <Logo tone={lightOnDark ? "dark" : "light"} />

        {/* DESKTOP NAV */}
        <ul
          className={`hidden lg:flex items-center gap-1 text-sm font-medium ${
            lightOnDark ? "text-white/90" : "text-zinc-700"
          }`}
        >
          {NAV_LINKS.map((item) => (
            <li key={item.label}>
              <Link
                href={item.href}
                className={`nav-sweep ${isActive(item.href) ? "is-active" : ""}`}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* RIGHT: AUTH / PROFILE */}
        <div className="hidden lg:flex items-center gap-4">
          {loading ? (
            <div className="w-9 h-9 rounded-full bg-white/10 animate-pulse" />
          ) : user ? (
            <div className="dropdown dropdown-end">
              <div tabIndex={0} role="button" className="transition-transform duration-200 hover:scale-105">
                <div className="w-9 h-9 rounded-full ring-2 ring-[#a3e635] overflow-hidden relative">
                  <Image
                    src={user?.photoURL ? user.photoURL : defaultAvatar}
                    alt={user?.displayName || "User"}
                    width={36}
                    height={36}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <ul className="dropdown-content mt-3 p-2 shadow-2xl bg-[#0f0f12]/95 backdrop-blur-xl border border-white/10 rounded-xl w-52 text-sm text-white/90">
                <li className="px-4 py-2 border-b border-white/10 text-xs text-[#a3e635] font-semibold flex items-center gap-2">
                  <FaUserCheck />
                  {user?.displayName || "User"}
                </li>
                <li>
                  <Link className="flex items-center gap-2 px-4 py-2.5 hover:bg-white/5 rounded-lg hover:text-[#a3e635] transition-colors mt-1" href="/dashboard">
                    <FaTachometerAlt /> Dashboard
                  </Link>
                </li>
                <li>
                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-2 px-4 py-2.5 hover:bg-white/5 rounded-lg hover:text-[#a3e635] transition-colors w-full text-left cursor-pointer"
                  >
                    <FaSignOutAlt /> Logout
                  </button>
                </li>
              </ul>
            </div>
          ) : (
            <Link href="/auth/login" className="btn btn-primary">
              Join Membership
            </Link>
          )}
        </div>

        {/* MOBILE BURGER */}
        <div className="lg:hidden flex items-center gap-4">
          {user && !loading && (
            <div className="w-8 h-8 rounded-full ring-2 ring-[#a3e635] overflow-hidden relative">
              <Image
                src={user?.photoURL ? user.photoURL : defaultAvatar}
                alt={user?.displayName || "User"}
                width={32}
                height={32}
                className="w-full h-full object-cover"
              />
            </div>
          )}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
            className={`text-xl transition-colors p-2 cursor-pointer hover:text-[#a3e635] ${
              lightOnDark ? "text-white" : "text-zinc-800"
            }`}
          >
            {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* MOBILE DRAWER */}
      <div
        className={`lg:hidden fixed top-[69px] left-0 w-full bg-[#08080a]/95 backdrop-blur-xl p-6 transition-all duration-300 ease-in-out z-40 ${
          isMobileMenuOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4 pointer-events-none"
        }`}
      >
        <ul className="flex flex-col gap-1 text-white font-medium text-sm">
          {NAV_LINKS.map((item) => (
            <li key={item.label}>
              <Link
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="nav-sweep w-full"
              >
                {item.label}
              </Link>
            </li>
          ))}

          {user ? (
            <>
              <li className="mt-2">
                <Link href="/dashboard" onClick={() => setIsMobileMenuOpen(false)} className="nav-sweep w-full is-active">
                  Dashboard
                </Link>
              </li>
              <li>
                <button
                  onClick={() => { handleLogout(); setIsMobileMenuOpen(false); }}
                  className="block w-full text-left py-2 px-3 text-red-400 cursor-pointer"
                >
                  Logout
                </button>
              </li>
            </>
          ) : (
            <li className="pt-3">
              <Link
                href="/auth/login"
                onClick={() => setIsMobileMenuOpen(false)}
                className="btn btn-primary btn-sm"
              >
                Join Membership
              </Link>
            </li>
          )}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
