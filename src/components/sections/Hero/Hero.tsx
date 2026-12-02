import Button from "@/components/ui/Button/Button";
import MagneticButton from "@/components/ui/Button/MagneticButton";
import Container from "@/components/ui/Container/Container";
import Section from "@/components/ui/Section/Section";
import HeroStage from "./HeroStage";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <Section
      context="dark"
      id="inicio"
      aria-labelledby="hero-titulo"
      className={styles.hero}
    >
      {/* La ilustración encabeza el Hero. Va primero también en el DOM:
          el orden visual coincide con el del marcado, y como está oculta a
          lectores de pantalla y no tiene elementos enfocables, la lectura
          y la tabulación empiezan en el título. */}
      <HeroStage />

      <Container className={styles.content}>
        <h1 id="hero-titulo" className={styles.title}>
          <span className={styles.line}>Ingeniería de software.</span>{" "}
          <span className={`${styles.line} ${styles.accent}`}>
            Visión de negocio.
          </span>
        </h1>
        {/* Descripción y acciones: en escritorio quedan entre las manos. */}
        <div className={styles.lower}>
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
      </Container>
    </Section>
  );
}
