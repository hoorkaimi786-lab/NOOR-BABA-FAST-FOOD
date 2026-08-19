"use client";

import { useEffect, useRef } from "react";

export default function MapSection() {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<unknown>(null);

  useEffect(() => {
    if (!mapRef.current) return;

    let cancelled = false;

    const loadMap = async () => {
      const L = (await import("leaflet")).default;

      if (cancelled || !mapRef.current) return;

      if (mapInstanceRef.current) {
        (mapInstanceRef.current as { remove: () => void }).remove();
        mapInstanceRef.current = null;
      }

      const lat = 27.8267;
      const lng = 69.1833;

      const map = L.map(mapRef.current!, {
        center: [lat, lng],
        zoom: 14,
        zoomControl: true,
        scrollWheelZoom: false,
      });

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "© OpenStreetMap contributors",
      }).addTo(map);

      const icon = L.divIcon({
        html: `<div style="font-size:40px;text-shadow:0 2px 8px rgba(0,0,0,0.3)">📍</div>`,
        iconSize: [40, 40],
        iconAnchor: [20, 40],
        className: "",
      });

      L.marker([lat, lng], { icon })
        .addTo(map)
        .bindPopup(
          `<div style="text-align:center;padding:8px;font-family:Poppins,sans-serif">
            <b style="font-size:16px;color:#dc2626">🍔 NOOR BABA Fast Food</b><br/>
            <span style="font-size:13px;color:#666">7G-Road, Khatri Mohallah, Khipro</span><br/>
            <a href="tel:03002698388" style="color:#f59e0b;font-weight:bold;text-decoration:none">📞 0300-2698388</a>
          </div>`
        )
        .openPopup();

      mapInstanceRef.current = map;

      setTimeout(() => map.invalidateSize(), 200);
    };

    loadMap();

    return () => {
      cancelled = true;
      if (mapInstanceRef.current) {
        (mapInstanceRef.current as { remove: () => void }).remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  return (
    <section id="map" className="py-20 bg-gradient-to-b from-dark to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-secondary font-bold uppercase tracking-widest mb-2">
            Find Us
          </p>
          <h2
            className="text-4xl sm:text-5xl font-extrabold text-white"
            style={{ fontFamily: "'Poppins', sans-serif" }}
          >
            Our <span className="text-secondary">Location</span>
          </h2>
          <p className="text-gray-400 mt-4 max-w-xl mx-auto">
            7G-Road, Khatri Mohallah, Khipro, Sindh, Pakistan
          </p>
        </div>

        <div className="relative rounded-3xl overflow-hidden shadow-2xl border-2 border-secondary/30 animate-scale-in">
          <div
            ref={mapRef}
            className="w-full h-[300px] sm:h-[400px]"
            style={{ background: "#1a1a2e" }}
          />
          <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-3 justify-center">
            <a
              href="https://www.google.com/maps/search/27.8267,69.1833"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/95 backdrop-blur text-dark px-6 py-3 rounded-full font-bold text-sm shadow-lg hover:bg-secondary hover:text-dark transition-all hover:scale-105"
              style={{ fontFamily: "'Poppins', sans-serif" }}
            >
              📱 Open in Google Maps
            </a>
            <a
              href="tel:03002698388"
              className="bg-primary/95 backdrop-blur text-white px-6 py-3 rounded-full font-bold text-sm shadow-lg hover:bg-primary-dark transition-all hover:scale-105"
              style={{ fontFamily: "'Poppins', sans-serif" }}
            >
              📞 Call for Directions
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
