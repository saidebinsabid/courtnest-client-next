"use client";

// App Router error boundary — catches runtime errors in route segments and
// shows a branded recovery screen instead of a blank page. `reset()` re-renders
// the failed segment so the user can retry without a full reload.
import React from "react";
import Link from "next/link";
import { FiAlertTriangle } from "react-icons/fi";

export default function Error({ error, reset }) {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-[#0a0a0c] text-center px-6 font-poppins">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#a3e635]/10 border border-[#a3e635]/25 mb-6">
        <FiAlertTriangle className="text-3xl text-[#a3e635]" />
      </div>

      <span className="text-[11px] font-bold uppercase tracking-[0.35em] text-zinc-500">
        Something went wrong
      </span>
      <h1 className="mt-3 text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-white">
        Unexpected error
      </h1>
      <p className="mt-4 max-w-md text-sm text-zinc-400 leading-relaxed">
        We hit a snag loading this page. You can try again, or head back home and
        keep playing.
      </p>

      {process.env.NODE_ENV === "development" && error?.message && (
        <pre className="mt-5 max-w-lg overflow-x-auto rounded-lg border border-zinc-800 bg-zinc-950 px-4 py-3 text-left text-xs text-red-400">
          {error.message}
        </pre>
      )}

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => reset()}
          className="rounded-full bg-[#a3e635] px-6 py-3 text-sm font-bold text-black transition hover:bg-[#bef264] cursor-pointer"
        >
          Try Again
        </button>
        <Link
          href="/"
          className="rounded-full border border-zinc-700 px-6 py-3 text-sm font-bold text-zinc-200 transition hover:border-[#a3e635] hover:text-[#a3e635]"
        >
          Go Home
        </Link>
      </div>
    </main>
  );
}
