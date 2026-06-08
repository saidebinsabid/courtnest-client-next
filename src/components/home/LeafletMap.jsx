"use client";

import React from "react";
import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

// Scroll-zoom is off until the map is clicked; it turns off again when the
// pointer leaves the map — so hovering + scrolling just scrolls the page.
function ScrollZoomControl() {
  const map = useMapEvents({
    click: () => map.scrollWheelZoom.enable(),
    mouseout: () => map.scrollWheelZoom.disable(),
  });
  return null;
}

const redIcon = new L.Icon({
  iconUrl:
    "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-red.png",
  shadowUrl: markerShadow.src || markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

// Pure Leaflet map — loaded only on the client (dynamic import, ssr:false) since
// react-leaflet touches `window` and cannot render on the server.
const LeafletMap = ({ position, height }) => {
  return (
    <div style={{ height, width: "100%" }}>
      <MapContainer
        className="leaflet-map z-0"
        center={position}
        zoom={13}
        scrollWheelZoom={false}
        style={{ height: "100%", width: "100%", zIndex: 0 }}
      >
        <ScrollZoomControl />
        <TileLayer
          attribution="&copy; OpenStreetMap contributors"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Marker position={position} icon={redIcon}>
          <Popup>We are here! You can Enjoy Your Game Time</Popup>
        </Marker>
      </MapContainer>
    </div>
  );
};

export default LeafletMap;
