// Proyectos de la sección Destacados (docs/04-architecture.md, sección 11).
// Solo proyectos y datos confirmados. Provider se incorporará cuando
// exista material aprobado.

export type ProjectImage = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
};

export type Project = {
  id: string;
  name: string;
  type: string;
  description: string;
  // Color de marca del cliente, tomado de sus capturas: da el brillo de
  // su tarjeta en Destacados.
  color: string;
  features: string[];
  images: {
    // Captura protagonista de escritorio.
    main: ProjectImage;
    // Captura secundaria de escritorio.
    secondary: ProjectImage;
    // Captura móvil.
    mobile: ProjectImage;
  };
};

const desktop = { width: 2880, height: 1800 };
const mobile = { width: 780, height: 1688 };

export const projects: Project[] = [
  {
    id: "wis-barbers",
    name: "Wis Barbers",
    type: "Plataforma web y gestión de reservas",
    description:
      "Solución digital que integra la presencia comercial del negocio con herramientas de agendamiento y gestión de reservas.",
    // Botón «Agendá tu turno».
    color: "#8b6239",
    features: [
      "Presencia comercial",
      "Sistema de reservas",
      "Gestión de citas",
      "Experiencia adaptable a dispositivos móviles",
    ],
    images: {
      main: {
        src: "/assets/images/wis-barbers/desktop-feature.webp",
        alt: "Wis Barbers en escritorio: calendario de reservas con los días disponibles y los horarios del día seleccionado.",
        caption: "Reservas — escritorio",
        ...desktop,
      },
      secondary: {
        src: "/assets/images/wis-barbers/desktop-hero.webp",
        alt: "Wis Barbers en escritorio: portada con el mensaje principal y el acceso para agendar un turno.",
        caption: "Portada — escritorio",
        ...desktop,
      },
      mobile: {
        src: "/assets/images/wis-barbers/mobile-feature.webp",
        alt: "Wis Barbers en móvil: selección de día y horario para reservar.",
        caption: "Reservas — móvil",
        ...mobile,
      },
    },
  },
  {
    id: "peninsula-constructora",
    name: "Peninsula Constructora",
    type: "Plataforma web corporativa",
    description:
      "Plataforma digital orientada a fortalecer la presencia institucional de una empresa del sector de la construcción.",
    // Cabecera roja del sitio.
    color: "#b51e23",
    features: [
      "Presentación institucional",
      "Presentación de servicios",
      "Portfolio de obras",
      "Experiencia adaptable a dispositivos móviles",
    ],
    images: {
      main: {
        src: "/assets/images/peninsula-constructora/desktop-projects.webp",
        alt: "Peninsula Constructora en escritorio: portfolio de obras con filtros por tipo de trabajo.",
        caption: "Portfolio de obras — escritorio",
        ...desktop,
      },
      secondary: {
        src: "/assets/images/peninsula-constructora/desktop-hero.webp",
        alt: "Peninsula Constructora en escritorio: portada con el mensaje principal sobre trabajos en altura.",
        caption: "Portada — escritorio",
        ...desktop,
      },
      mobile: {
        src: "/assets/images/peninsula-constructora/mobile-hero.webp",
        alt: "Peninsula Constructora en móvil: portada con el mensaje principal y sus ventajas.",
        caption: "Portada — móvil",
        ...mobile,
      },
    },
  },
];
