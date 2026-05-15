// page.js es un server component: no necesita "use client"
// el dynamic con ssr: false vive en MapaWrapper (client component)
import MapaWrapper from "../components/MapaWrapper";

export default function Home() {
  return (
    /*
      el contenedor raiz ocupa 100% del viewport (100dvh = dynamic viewport height).
      dvh es mas preciso que vh en moviles donde la barra del navegador cambia de tamano.
    */
    <main className="relative w-full" style={{ height: "100dvh" }}>
      {/* el mapa ocupa todo el contenedor */}
      <div className="absolute inset-0">
        <MapaWrapper />
      </div>

      {/* barra de titulo flotante sobre el mapa, en la esquina superior */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 z-[1000] pointer-events-none">
        <div className="bg-white bg-opacity-90 backdrop-blur-sm shadow-lg rounded-xl px-5 py-3 text-center">
          <h1 className="text-lg font-bold text-blue-800 leading-tight">
            Mapa de Hospitales
          </h1>
          <p className="text-xs text-gray-500 mt-0.5">
            Argentina y Sudamerica &mdash; Fuente: OpenStreetMap
          </p>
        </div>
      </div>

      {/* leyenda de colores en la esquina inferior izquierda */}
      <div className="absolute bottom-8 left-4 z-[1000] pointer-events-none">
        <div className="bg-white bg-opacity-90 backdrop-blur-sm shadow rounded-lg px-4 py-2 text-xs text-gray-700">
          <p className="font-semibold mb-1">Camas disponibles</p>
          <div className="flex items-center gap-1 mb-0.5">
            <span className="w-2.5 h-2.5 rounded-full bg-green-500 inline-block" />
            <span>mas de 100</span>
          </div>
          <div className="flex items-center gap-1 mb-0.5">
            <span className="w-2.5 h-2.5 rounded-full bg-yellow-400 inline-block" />
            <span>entre 50 y 100</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500 inline-block" />
            <span>menos de 50</span>
          </div>
        </div>
      </div>
    </main>
  );
}
