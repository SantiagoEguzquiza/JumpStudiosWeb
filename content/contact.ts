// Canales oficiales de contacto (docs/08-structure.md, sección 4.7).
// Vacío hasta que el responsable del proyecto confirme y autorice cada
// canal. Contacto y Footer muestran solo los canales de esta lista.

export type ContactChannel = {
  label: string;
  value: string;
  href: string;
};

export const contactChannels: ContactChannel[] = [];
