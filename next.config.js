/** @type {import('next').NextConfig} */
const nextConfig = {
  // strictMode monta los componentes dos veces en desarrollo para detectar efectos secundarios.
  // leaflet no soporta doble inicializacion en el mismo contenedor, por eso se desactiva.
  reactStrictMode: false,
  // permite importar css de leaflet desde node_modules
  transpilePackages: ["leaflet", "react-leaflet"],
};

module.exports = nextConfig;
