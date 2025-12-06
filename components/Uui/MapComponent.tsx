"use client";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "leaflet-defaulticon-compatibility/dist/leaflet-defaulticon-compatibility.css";

// Load react-leaflet ONLY on client
const MapContainer = dynamic(
  () => import("react-leaflet").then((mod) => mod.MapContainer),
  { ssr: false }
);
const TileLayer = dynamic(
  () => import("react-leaflet").then((mod) => mod.TileLayer),
  { ssr: false }
);
const Marker = dynamic(
  () => import("react-leaflet").then((mod) => mod.Marker),
  { ssr: false }
);
const Popup = dynamic(() => import("react-leaflet").then((mod) => mod.Popup), {
  ssr: false,
});

const createIcon = (path: string, size: number = 32) =>
  L.icon({
    iconUrl: path,
    iconSize: [size, size],       // controls actual size
    iconAnchor: [size / 2, size], // bottom center anchor
    popupAnchor: [0, -size / 2],  // popup above icon
  });

export default function MapComponent({
  destinations,
}: {
  destinations: any[];
}) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null; // prevents "window is not defined"

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen bg-background md:lg:my-4 my-1"
    >
      {/* MAP */}
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full h-[550px] px-4"
      >
        <MapContainer
          center={[30.530755822299987, 79.51655322145587]}
          zoom={13}
          scrollWheelZoom={true}
          className="w-full h-full rounded-2xl shadow-xl"
        >
          <TileLayer
            attribution="&copy; OpenStreetMap contributors"
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {destinations.map((d, i) => (
            <Marker
              key={d.id}
              position={[d.lat, d.lng]}
              icon={createIcon(d.icon, 40)}
            >
              <Popup className="!p-0 !rounded-xl overflow-hidden shadow-xl">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="w-56"
                >
                  <Image
                    src={d.image}
                    width={300}
                    height={200}
                    alt={d.name}
                    className="rounded-t-xl h-32 w-full object-cover"
                  />
                  <div className="p-3">
                    {" "}
                    <h3 className="font-semibold text-lg">{d.name}</h3>
                    <p className="text-sm text-muted-foreground mb-3">
                      {" "}
                      {d.description}{" "}
                    </p>
                    {/* <Link
                      href={`/destinations/${d.id}`}
                      className="block w-full text-center bg-primary !text-white py-2 rounded-md"
                    >
                      View Details{" "}
                    </Link> */}
                  </div>
                </motion.div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </motion.div>
    </motion.div>
  );
}
