import Button from "@/components/ui/Button/Button";
import Container from "@/components/ui/Container/Container";
import Section from "@/components/ui/Section/Section";
import SectionHeading from "@/components/ui/SectionHeading/SectionHeading";
import { services } from "../../../../content/services";
import ServiceBlueprint from "./ServiceBlueprint";
import ServiceDiagram from "./ServiceDiagram";
import styles from "./Services.module.css";

// Software a medida es el bloque destacado, con el plano interactivo; el
// resto de servicios va debajo en una grilla compacta
// (docs/07-art-direction.md, sección 6.3).
export default function Services() {
  const [featured, ...rest] = services;

  return (
    <Section
      id="servicios"
      aria-labelledby="servicios-titulo"
      className={styles.section}
    >
      <Container>
        <SectionHeading
          id="servicios-titulo"
          title="Tecnología que resuelve."
          className={styles.heading}
        />

        {/* data-reveal: punto de enganche para los revelados al hacer scroll. */}
        <article
          className={styles.featured}
          data-reveal
          aria-labelledby={`servicio-${featured.id}`}
        >
          <div className={styles.copy}>
            <h3 id={`servicio-${featured.id}`} className={styles.featuredTitle}>
              {featured.title}{" "}
              <span className={styles.tagline}>{featured.tagline}</span>
            </h3>
            <p className={styles.description}>{featured.description}</p>
            <ul className={styles.checklist}>
              {featured.capabilities.map((capability) => (
                <li key={capability}>
                  <svg
                    className={styles.check}
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <path d="m7.5 12.5 3 3 6-6.5" />
                  </svg>
                  {capability}
                </li>
              ))}
            </ul>
            <div className={styles.actions}>
              <Button href="#contacto" size="md">
                Hablemos del proyecto
                <svg
                  className={styles.arrow}
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </Button>
              <Button href="#destacados" variant="secondary" size="md">
                Ver casos de uso
              </Button>
            </div>
          </div>
          <div className={styles.blueprint}>
            <ServiceBlueprint />
          </div>
        </article>

        <div className={styles.others}>
          {rest.map(({ id, title, capabilities }) => (
            <article
              key={id}
              className={styles.service}
              data-reveal
              aria-labelledby={`servicio-${id}`}
            >
              <h3 id={`servicio-${id}`} className={styles.title}>
                {title}
              </h3>
              <ul className={styles.capabilities}>
                {capabilities.map((capability) => (
                  <li key={capability}>{capability}</li>
                ))}
              </ul>
              {id !== "software" && (
                <div className={styles.diagram}>
                  <ServiceDiagram id={id} />
                </div>
              )}
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
}
