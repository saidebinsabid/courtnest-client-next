"use client";

import React from "react";
import Link from "next/link";
import logoPng from "@/assets/website_logo.png";

/**
 * The one CourtNest brand mark — masked animated logo + the "COURTNEST"
 * wordmark (lime "NEST"). Used everywhere so the logo and text never differ.
 *
 *   <Logo />                      // links to "/"
 *   <Logo href={null} />          // plain (no link)
 *   <Logo iconSize="w-9 h-9" textSize="text-xl" />
 */
const Logo = ({
  href = "/",
  className = "",
  iconSize = "w-10 h-10",
  textSize = "text-2xl",
  tone = "dark", // "dark" = white wordmark (dark bg); "light" = dark wordmark (light bg)
}) => {
  const courtClass = tone === "light" ? "text-zinc-900" : "text-white";
  const nestClass =
    tone === "light"
      ? "text-[#a3e635] group-hover:text-[#a3e635]"
      : "text-[#a3e635] group-hover:text-white";

  const inner = (
    <>
      <div className={`${iconSize} transition-transform duration-300 group-hover:rotate-12 flex items-center justify-center shrink-0`}>
        <div
          className="w-full h-full animate-logo-gradient"
          style={{
            background: "linear-gradient(135deg, #070707, #a3e635, #052e16, #070707)",
            maskImage: `url(${logoPng.src || logoPng})`,
            maskSize: "contain",
            maskRepeat: "no-repeat",
            maskPosition: "center",
            WebkitMaskImage: `url(${logoPng.src || logoPng})`,
            WebkitMaskSize: "contain",
            WebkitMaskRepeat: "no-repeat",
            WebkitMaskPosition: "center",
          }}
        />
      </div>
      <span className={`${textSize} font-extrabold tracking-tight uppercase ${courtClass}`}>
        court<span className={`transition-colors duration-300 ${nestClass}`}>nest</span>
      </span>
    </>
  );

  const base = `flex items-center gap-1.5 group relative ${className}`;

  if (href) {
    return (
      <Link href={href} className={base} aria-label="CourtNest home">
        {inner}
      </Link>
    );
  }
  return <div className={base}>{inner}</div>;
};

export default Logo;
