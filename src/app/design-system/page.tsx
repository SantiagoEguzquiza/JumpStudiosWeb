// Vista temporal de comprobación del sistema de diseño. No forma parte de la
// landing: solo responde en desarrollo y en producción devuelve 404.
// Eliminar la carpeta src/app/design-system antes de publicar la web.
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import Button from "@/components/ui/Button/Button";
import Container from "@/components/ui/Container/Container";
import Section from "@/components/ui/Section/Section";
import SectionHeading from "@/components/ui/SectionHeading/SectionHeading";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Sistema de diseño — comprobación",
  robots: { index: false, follow: false },
};

const palette = [
  { name: "Jump Midnight", hex: "#18222B", token: "--jump-midnight" },
  { name: "Jump Green", hex: "#02BF60", token: "--jump-green" },
  { name: "Jump White", hex: "#FFFFFF", token: "--jump-white" },
  { name: "Jump Black", hex: "#000000", token: "--jump-black" },
];

const semanticColors = [
  "--color-bg",
  "--color-surface",
  "--color-text",
  "--color-text-muted",
  "--color-accent",
  "--color-accent-border",
  "--color-border",
  "--color-grid",
  "--color-focus",
];

const typeScale = [
  {
    token: "--font-size-h1",
    sample: "Ingeniería de software. Visión de negocio.",
    className: styles.h1,
  },
  {
    token: "--font-size-h2",
    sample: "Desarrollo web y software a medida",
    className: styles.h2,
  },
  {
    token: "--font-size-h3",
    sample: "Servicios de software",
    className: styles.h3,
  },
  {
    token: "--font-size-intro",
    sample: "Texto introductorio de muestra para validar la escala.",
    className: styles.intro,
  },
  {
    token: "--font-size-body",
    sample:
      "Párrafo de muestra en Lato 400. Sirve para comprobar el interlineado, la longitud de línea y el contraste del texto principal en cada contexto.",
    className: undefined,
  },
  {
    token: "--font-size-label",
    sample: "01 / Etiqueta técnica",
    className: styles.label,
  },
];

const spaces = [4, 8, 12, 16, 24, 32, 48, 64, 96, 128];

const radii = ["--radius-none", "--radius-sm", "--radius-md"];

function ContextDemo({ context }: { context: "dark" | "light" }) {
  const name = context === "dark" ? "oscuro" : "claro";
  const id = `contexto-${context}`;
  // Variante blanca sobre fondo oscuro y negra sobre fondo claro.
  const logoVariant = context === "dark" ? "blanco" : "negro";

  return (
    <Section context={context} aria-labelledby={id}>
      <Container grid className={styles.rows}>
        <SectionHeading
          id={id}
          label={`data-context="${context}"`}
          title={`Contexto ${name}`}
          intro="Los componentes son los mismos en ambos contextos; solo cambian las variables semánticas."
          className={styles.full}
        />

        <div className={`${styles.block} ${styles.full}`}>
          <h3 className={styles.blockTitle}>Logotipo</h3>
          <div className={styles.logos}>
            <Image
              src={`/assets/logos/jump-logo-${logoVariant}.svg`}
              alt="Jump Studios"
              width={1372}
              height={508}
              className={styles.logo}
            />
            <Image
              src="/assets/logos/jump-isologo-verde.svg"
              alt="Isologo de Jump Studios"
              width={950}
              height={950}
              className={styles.isologo}
            />
          </div>
        </div>

        <div className={`${styles.block} ${styles.wide}`}>
          <h3 className={styles.blockTitle}>Tipografía</h3>
          <ul className={styles.list}>
            {typeScale.map(({ token, sample, className }) => (
              <li key={token} className={styles.typeRow}>
                <code className={styles.token}>{token}</code>
                <p className={className}>{sample}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className={`${styles.block} ${styles.narrow}`}>
          <h3 className={styles.blockTitle}>Botones y enlaces</h3>
          <div className={styles.buttons}>
            <Button href="#contexto-dark">Enlace principal</Button>
            <Button href="#contexto-light" variant="secondary">
              Enlace secundario
            </Button>
            <Button>Acción principal</Button>
            <Button variant="secondary">Acción secundaria</Button>
            <Button disabled>Deshabilitado</Button>
            <Button variant="secondary" disabled>
              Deshabilitado
            </Button>
            <Button href="#contexto-dark" disabled>
              Enlace deshabilitado
            </Button>
          </div>
          <p className={styles.note}>
            Un <a href="#paleta">enlace en línea</a> dentro de un párrafo.
            Recorrer con Tab para comprobar el foco; pasar el puntero y pulsar
            para hover y active.
          </p>
        </div>

        <div className={`${styles.block} ${styles.full}`}>
          <h3 className={styles.blockTitle}>Variables semánticas</h3>
          <ul className={styles.swatches}>
            {semanticColors.map((token) => (
              <li key={token}>
                <span
                  className={styles.swatch}
                  style={{ backgroundColor: `var(${token})` }}
                />
                <code className={styles.token}>{token}</code>
              </li>
            ))}
          </ul>
        </div>

        <div className={`${styles.block} ${styles.full}`}>
          <h3 className={styles.blockTitle}>Grilla</h3>
          <p className={styles.note}>
            4 columnas en móvil, 8 en tablet y 12 en escritorio.
          </p>
          <ol className={styles.columns}>
            {Array.from({ length: 12 }, (_, i) => (
              <li key={i} className={styles.column}>
                {String(i + 1).padStart(2, "0")}
              </li>
            ))}
          </ol>
        </div>

        <div className={`${styles.block} ${styles.half}`}>
          <h3 className={styles.blockTitle}>Espaciado</h3>
          <ul className={styles.list}>
            {spaces.map((space) => (
              <li key={space} className={styles.spaceRow}>
                <code className={styles.token}>--space-{space}</code>
                <span
                  className={styles.spaceBar}
                  style={{ width: `var(--space-${space})` }}
                />
              </li>
            ))}
          </ul>
        </div>

        <div className={`${styles.block} ${styles.half}`}>
          <h3 className={styles.blockTitle}>Bordes y radios</h3>
          <ul className={styles.radii}>
            {radii.map((token) => (
              <li
                key={token}
                className={styles.radius}
                style={{ borderRadius: `var(${token})` }}
              >
                <code className={styles.token}>{token}</code>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </Section>
  );
}

export default function DesignSystemPage() {
  if (process.env.NODE_ENV === "production") {
    notFound();
  }

  return (
    <main>
      <Section context="dark" aria-labelledby="sistema-de-diseno">
        <Container grid className={styles.rows}>
          <header className={`${styles.full} ${styles.lead}`}>
            <p className={styles.label}>Vista temporal · solo desarrollo</p>
            <h1 id="sistema-de-diseno" className={styles.h1}>
              Sistema de diseño
            </h1>
            <p className={styles.intro}>
              Comprobación de docs/05-design-system.md y docs/06-motion.md. No
              representa la landing definitiva.
            </p>
          </header>

          <div id="paleta" className={`${styles.block} ${styles.wide}`}>
            <h2 className={styles.blockTitle}>Paleta oficial</h2>
            <ul className={styles.palette}>
              {palette.map(({ name, hex, token }) => (
                <li key={token}>
                  <span
                    className={styles.paletteSwatch}
                    style={{ backgroundColor: `var(${token})` }}
                  />
                  <span>{name}</span>
                  <code className={styles.token}>{hex}</code>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </Section>

      <ContextDemo context="dark" />
      <ContextDemo context="light" />
    </main>
  );
}
