"use client";

import React from "react";
import dynamic from "next/dynamic";

// The Leaflet map only works in the browser, so it is loaded client-side only.
// `loading` renders during SSR and while the chunk downloads; the wrapper below
// reserves the map's height so there is no layout shift.
const LeafletMap = dynamic(() => import("./LeafletMap"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full bg-gray-200 animate-pulse flex items-center justify-center text-gray-500">
      Loading Map...
    </div>
  ),
});

const LocationSection = ({ fullWidth = false }) => {
  const position = [23.8311, 90.3658];

  // When fullWidth, the map spans the whole viewport width (edge to edge).
  const mapWrap = fullWidth ? "w-full" : "max-w-5xl mx-auto px-4";
  const mapHeight = fullWidth ? 460 : 400;

  return (
    <section className="py-20 relative text-black">
      <div className="max-w-5xl mx-auto px-4 text-center mb-6">
        <h2 className="text-2xl font-bold mb-2">📍 Our Location</h2>
        <p className="text-gray-700">Mirpur DOHS, Dhaka, Bangladesh</p>
      </div>

      <div className={mapWrap}>
        <div style={{ height: mapHeight, width: "100%" }}>
          <LeafletMap position={position} height={mapHeight} />
        </div>
      </div>

      <div className="text-center mt-6">
        <a
          href="https://www.google.com/maps/dir/?api=1&destination=23.8311,90.3658"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-primary hover:bg-black hover:text-white text-black font-semibold px-6 py-2 rounded-md transition-colors duration-300 inline-block"
        >
          Get Directions
        </a>
      </div>
    </section>
  );
};

export default LocationSection;
