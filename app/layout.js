import "./globals.css";
import ThemeRegistry from "../components/ThemeRegistry";

export const metadata = {
  title: "Crónicas de Aeteria",
  description: "Enciclopedia de un mundo de fantasía y juego de rol",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>
        <ThemeRegistry>
          {children}
        </ThemeRegistry>
      </body>
    </html>
  );
}
