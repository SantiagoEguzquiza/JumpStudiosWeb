// Fuentes locales (WOFF2, subconjunto latin de Google Fonts, licencia SIL OFL
// en public/assets/fonts). next/font/local las optimiza sin acceso a la red.
// Exponen --font-lato y --font-plex-mono, que consume tokens.css.
import localFont from "next/font/local";

export const lato = localFont({
  src: [
    {
      path: "../../public/assets/fonts/lato/Lato-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/assets/fonts/lato/Lato-Bold.woff2",
      weight: "700",
      style: "normal",
    },
    {
      path: "../../public/assets/fonts/lato/Lato-Black.woff2",
      weight: "900",
      style: "normal",
    },
  ],
  display: "swap",
  variable: "--font-lato",
});

// Solo etiquetas técnicas, numeraciones y diagramas; nunca párrafos.
export const plexMono = localFont({
  src: "../../public/assets/fonts/ibm-plex-mono/IBMPlexMono-Regular.woff2",
  weight: "400",
  style: "normal",
  display: "swap",
  variable: "--font-plex-mono",
});
