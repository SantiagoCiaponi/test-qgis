import "./globals.css";

export const metadata = {
  title: "Mapa de Hospitales - Sudamerica",
  description: "Visualizacion de hospitales en Argentina y Sudamerica con OpenStreetMap",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
