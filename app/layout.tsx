import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Torrenegra & Co | Media + Event",
  description: "Internal strategy brief for Torrenegra & Co's media and event model.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
