import type { CSSProperties } from "react";
import Button from "@/components/ui/Button/Button";
import MagneticButton from "@/components/ui/Button/MagneticButton";
import Container from "@/components/ui/Container/Container";
import Section from "@/components/ui/Section/Section";
import HeroStage from "./HeroStage";
import styles from "./Hero.module.css";

// Título del Hero en dos líneas; la segunda con el acento verde.
const TITLE = [
  { text: "Ingeniería de software.", accent: false },
  { text: "Visión de negocio.", accent: true },
];

// Palabras con un índice correlativo en todo el título (--i): la
// animación de entrada las escalona (docs/06-motion.md, sección 12.9).
const LINES = TITLE.map((line, index) => {
  const before = TITLE.slice(0, index).reduce(
    (count, { text }) => count + text.split(" ").length,
    0,
  );
  return {
    ...line,
    words: line.text.split(" ").map((word, offset) => ({
      word,
      index: before + offset,
    })),
  };
});

export default function Hero() {
  return (
    <Section id="inicio" aria-labelledby="hero-titulo" className={styles.hero}>
      {/* La ilustración encabeza el Hero. Va primero también en el DOM:
          el orden visual coincide con el del marcado, y como está oculta a
          lectores de pantalla y no tiene elementos enfocables, la lectura
          y la tabulación empiezan en el título. */}
      <HeroStage />

      <Container className={styles.content}>
        {/* El lector de pantalla lee el título completo (aria-label), no
            palabra por palabra. */}
        <h1
          id="hero-titulo"
          className={styles.title}
          aria-label={TITLE.map(({ text }) => text).join(" ")}
        >
          {LINES.map(({ text, accent, words }, line) => (
            <span
              key={text}
              className={`${styles.line} ${accent ? styles.accent : ""}`}
              aria-hidden="true"
            >
              {line > 0 && " "}
              {words.map(({ word, index }, offset) => (
                <span key={index}>
                  {offset > 0 && " "}
                  <span className={styles.w}>
                    <span
                      className={styles.wi}
                      style={{ "--i": index } as CSSProperties}
                    >
                      {word}
                    </span>
                  </span>
                </span>
              ))}
            </span>
          ))}
        </h1>
        {/* Descripción y acciones: en escritorio quedan entre las manos. */}
        <div className={styles.lower}>
          <p
            className={styles.description}
            style={{ "--j": 0 } as CSSProperties}
          >
            Desarrollamos soluciones digitales adaptadas a las necesidades
            reales de cada organización.
          </p>
          <div className={styles.actions} style={{ "--j": 1 } as CSSProperties}>
            <MagneticButton href="#contacto" size="md">
              Iniciar proyecto
            </MagneticButton>
            <Button href="#destacados" variant="secondary" size="md">
              Ver proyectos
            </Button>
          </div>
        </div>
      </Container>
    </Section>
  );
}
