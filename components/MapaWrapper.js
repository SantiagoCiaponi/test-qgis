"use client";

import dynamic from "next/dynamic";

/*
  este archivo es un client component ("use client").
  next.js 15 solo permite ssr: false dentro de client components.
  aqui se hace el dynamic import de leaflet para que nunca se ejecute en el servidor.
*/
const MapaHospitales = dynamic(
  () => import("./MapaHospitales"),
  {
    ssr: false,
    loading: () => (
      <div className="flex items-center justify-center h-full bg-gray-100">
        <p className="text-gray-500 text-lg animate-pulse">Cargando mapa...</p>
      </div>
    ),
  }
);

export default function MapaWrapper() {
  return <MapaHospitales />;
}
