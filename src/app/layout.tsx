import type { Metadata } from "next";
import { lato, plexMono } from "@/styles/fonts";
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: "Jump Studios",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={`${lato.variable} ${plexMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
