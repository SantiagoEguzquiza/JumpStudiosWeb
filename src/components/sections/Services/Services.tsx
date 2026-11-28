import Container from "@/components/ui/Container/Container";
import Section from "@/components/ui/Section/Section";
import SectionHeading from "@/components/ui/SectionHeading/SectionHeading";
import { services } from "../../../../content/services";
import ServiceBlueprint from "./ServiceBlueprint";
import ServiceDiagram from "./ServiceDiagram";
import styles from "./Services.module.css";

export default function Services() {
  return (
    <Section context="light" id="servicios" aria-labelledby="servicios-titulo">
      <Container grid className={styles.layout}>
        <SectionHeading
          id="servicios-titulo"
          label="01 / Nuestras soluciones"
          title="Tecnología que resuelve."
          intro="Diseñamos soluciones alrededor de las necesidades de tu negocio."
          className={styles.heading}
        />

        {/* data-reveal: punto de enganche para los revelados al hacer scroll. */}
        {services.map(({ id, title, tier, capabilities }, index) => (
          <article
            key={id}
            className={`${styles.service} ${styles[id]}`}
            // Software a medida se destaca sobre una superficie Midnight:
            // reutiliza el contexto oscuro dentro de la sección clara.
            data-context={id === "software" ? "dark" : undefined}
            data-reveal
            aria-labelledby={`servicio-${id}`}
          >
            <p className={styles.meta}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <span>{tier}</span>
            </p>
            <h3 id={`servicio-${id}`} className={styles.title}>
              {title}
            </h3>
            <ul className={styles.capabilities}>
              {capabilities.map((capability) => (
                <li key={capability}>{capability}</li>
              ))}
            </ul>
            {/* Software a medida: plano interactivo como pieza destacada. */}
            {id === "software" ? (
              <div className={styles.blueprint}>
                <ServiceBlueprint />
              </div>
            ) : (
              <div className={styles.diagram}>
                <ServiceDiagram id={id} />
              </div>
            )}
          </article>
        ))}
      </Container>
    </Section>
  );
}
