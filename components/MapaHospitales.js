"use client";

import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";

// importamos el css de leaflet para que los controles y marcadores se vean correctamente
import "leaflet/dist/leaflet.css";
import L from "leaflet";

// --- correccion de iconos de leaflet en next.js ---
// next.js (webpack) rompe la deteccion automatica de la ruta de los iconos de leaflet.
// se fuerza la ruta correcta apuntando al cdn de unpkg para los tres archivos del icono.
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

// coordenadas del centro del cono sur de sudamerica [latitud, longitud]
const CENTRO_SUDAMERICA = [-30.0, -60.0];

// nivel de zoom inicial: 4 muestra argentina y paises vecinos completos
const ZOOM_INICIAL = 4;

// url del servidor de tiles de openstreetmap.
// {z} = nivel de zoom, {x} e {y} = coordenadas del tile en la grilla de mercator.
// la url con subdominios a/b/c reparte la carga entre servidores espejo de osm.
const OSM_TILE_URL = "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png";

// texto de atribucion obligatorio segun la licencia de openstreetmap (odbl)
const OSM_ATTRIBUTION =
  '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';

export default function MapaHospitales() {
  // estado para almacenar el array de features del geojson una vez cargado
  const [hospitales, setHospitales] = useState([]);

  useEffect(() => {
    // se carga el geojson desde la carpeta public. next.js sirve esa carpeta como raiz estatica.
    // el fetch ocurre solo en el cliente (este componente ya tiene "use client" y esta dentro de dynamic sin ssr)
    fetch("/hospitales.geojson")
      .then((res) => res.json())
      .then((data) => setHospitales(data.features))
      .catch((err) => console.error("error cargando hospitales.geojson:", err));
  }, []);

  return (
    // MapContainer es el contenedor principal del mapa de leaflet.
    // center: coordenada [lat, lng] del centro inicial del mapa.
    // zoom: nivel de zoom inicial (1=mundo, 18=calle individual).
    // scrollWheelZoom: permite hacer zoom con la rueda del mouse.
    // style: el mapa ocupa el 100% del contenedor padre; la altura la define el padre en page.js.
    <MapContainer
      center={CENTRO_SUDAMERICA}
      zoom={ZOOM_INICIAL}
      scrollWheelZoom={true}
      style={{ height: "100%", width: "100%" }}
    >
      {/* TileLayer carga las imagenes del mapa base (calles, rutas, edificios) desde osm */}
      <TileLayer
        url={OSM_TILE_URL}
        attribution={OSM_ATTRIBUTION}
        // maxZoom: nivel maximo de zoom soportado por los tiles de osm
        maxZoom={19}
      />

      {/* se itera cada feature del geojson y se coloca un marcador en sus coordenadas */}
      {hospitales.map((hospital, index) => {
        const { nombre, provincia_pais, camas_disponibles, telefono } =
          hospital.properties;

        // geojson guarda las coordenadas como [longitud, latitud], pero leaflet las usa al reves: [latitud, longitud]
        const [lng, lat] = hospital.geometry.coordinates;

        return (
          <Marker key={index} position={[lat, lng]}>
            {/* Popup: ventana emergente que aparece al hacer clic en el marcador */}
            <Popup minWidth={220}>
              <div className="font-sans text-sm text-gray-800">
                {/* nombre del hospital */}
                <h3 className="font-bold text-base text-blue-700 mb-1 leading-tight">
                  {nombre}
                </h3>

                <hr className="border-blue-200 mb-2" />

                {/* ubicacion */}
                <p className="mb-1">
                  <span className="font-semibold">Ubicacion:</span>{" "}
                  {provincia_pais}
                </p>

                {/* camas disponibles con color segun disponibilidad */}
                <p className="mb-1">
                  <span className="font-semibold">Camas disponibles:</span>{" "}
                  <span
                    className={
                      camas_disponibles > 100
                        ? "text-green-600 font-bold"
                        : camas_disponibles > 50
                        ? "text-yellow-600 font-bold"
                        : "text-red-600 font-bold"
                    }
                  >
                    {camas_disponibles}
                  </span>
                </p>

                {/* telefono como enlace clickeable en dispositivos moviles */}
                <p>
                  <span className="font-semibold">Telefono:</span>{" "}
                  <a
                    href={`tel:${telefono}`}
                    className="text-blue-500 underline"
                  >
                    {telefono}
                  </a>
                </p>
              </div>
            </Popup>
          </Marker>
        );
      })}
    </MapContainer>
  );
}
