import Container from "@/components/ui/Container/Container";
import Section from "@/components/ui/Section/Section";
import SectionHeading from "@/components/ui/SectionHeading/SectionHeading";
import ProcessFlow from "./ProcessFlow";
import styles from "./Process.module.css";

// Diagrama B2, trasladado desde el Hero (docs/06-motion.md, sección 12.10).
export default function Process() {
  return (
    <Section
      context="dark"
      id="como-trabajamos"
      aria-labelledby="como-trabajamos-titulo"
    >
      <Container grid className={styles.layout}>
        <SectionHeading
          id="como-trabajamos-titulo"
          title="Cómo trabajamos"
          className={styles.heading}
        />
        <ProcessFlow className={styles.diagram} />
      </Container>
    </Section>
  );
}
