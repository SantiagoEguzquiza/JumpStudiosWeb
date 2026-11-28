// Fuentes autoalojadas por next/font en la compilación (licencia SIL OFL).
// Exponen --font-lato y --font-plex-mono, que consume tokens.css.
import { IBM_Plex_Mono, Lato } from "next/font/google";

export const lato = Lato({
  subsets: ["latin"],
  weight: ["400", "700", "900"],
  display: "swap",
  variable: "--font-lato",
});

// Solo etiquetas técnicas, numeraciones y diagramas; nunca párrafos.
export const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
  variable: "--font-plex-mono",
});
