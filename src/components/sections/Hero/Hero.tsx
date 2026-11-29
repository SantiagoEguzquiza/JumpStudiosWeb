import Button from "@/components/ui/Button/Button";
import MagneticButton from "@/components/ui/Button/MagneticButton";
import Container from "@/components/ui/Container/Container";
import Section from "@/components/ui/Section/Section";
import HeroFlow from "./HeroFlow";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <Section
      context="dark"
      id="inicio"
      aria-labelledby="hero-titulo"
      className={styles.hero}
    >
      <Container grid className={styles.layout}>
        <div className={styles.content}>
          <p className={styles.label}>Estudio de desarrollo / UY</p>
          <h1 id="hero-titulo" className={styles.title}>
            <span className={styles.line}>Ingeniería de software.</span>{" "}
            <span className={`${styles.line} ${styles.accent}`}>
              Visión de negocio.
            </span>
          </h1>
          <p className={styles.description}>
            Desarrollamos soluciones digitales adaptadas a las necesidades
            reales de cada organización.
          </p>
          <div className={styles.actions}>
            <MagneticButton href="#contacto">Iniciar proyecto</MagneticButton>
            <Button href="#destacados" variant="secondary">
              Ver proyectos
            </Button>
          </div>
        </div>

        <HeroFlow className={styles.diagram} />
      </Container>
    </Section>
  );
}
