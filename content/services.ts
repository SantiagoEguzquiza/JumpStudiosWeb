// Servicios de software (docs/08-structure.md, secciones 4.3 y 6).
// Capacidades seleccionadas de la información corporativa verificada.

export type Service = {
  id: "software" | "web" | "mobile" | "consulting";
  title: string;
  tier: "Servicio principal" | "Servicio complementario";
  // Solo el servicio destacado: continuación del título y descripción.
  tagline?: string;
  description?: string;
  capabilities: string[];
};

export const services: Service[] = [
  {
    id: "software",
    title: "Software a medida",
    tier: "Servicio principal",
    tagline: "para tu negocio",
    description:
      "Diseñamos, desarrollamos e integramos soluciones que se adaptan a tus procesos, potencian tu operación y crecen con vos.",
    capabilities: [
      "Sistemas de gestión empresarial",
      "Digitalización de procesos internos",
      "Automatización de tareas",
      "Integraciones entre sistemas",
    ],
  },
  {
    id: "web",
    title: "Desarrollo web",
    tier: "Servicio principal",
    capabilities: [
      "Sitios web corporativos",
      "Plataformas web personalizadas",
      "Sistemas de reservas y agendamiento",
      "Aplicaciones web",
    ],
  },
  {
    id: "mobile",
    title: "Aplicaciones móviles",
    tier: "Servicio complementario",
    capabilities: [
      "Aplicaciones para Android e iOS",
      "Integración con plataformas existentes",
      "Soluciones con funcionamiento sin conexión",
    ],
  },
  {
    id: "consulting",
    title: "Consultoría tecnológica",
    tier: "Servicio complementario",
    capabilities: [
      "Análisis de requerimientos",
      "Evaluación de viabilidad técnica",
      "Optimización de procesos",
    ],
  },
];
