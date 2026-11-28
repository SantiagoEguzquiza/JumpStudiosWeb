// Laboratorio de motion design (Sprint 2.5.2). Vista temporal: solo
// responde en desarrollo y en producción devuelve 404. Ningún experimento
// es un diseño definitivo (docs/06-motion.md, sección 10).
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import LabToolbar from "./_components/LabToolbar";
import Mountable from "./_components/Mountable";
import Blueprint from "./_experiments/Blueprint";
import BlueprintOptimized from "./_experiments/BlueprintOptimized";
import HeroFlowLab from "./_experiments/HeroFlowLab";
import InputOutput from "./_experiments/InputOutput";
import SystemAssembly from "./_experiments/SystemAssembly";
import ImageReveal from "./_experiments/micro/ImageReveal";
import MagneticButton from "./_experiments/micro/MagneticButton";
import SignalPaths from "./_experiments/micro/SignalPaths";
import SurfaceTransition from "./_experiments/micro/SurfaceTransition";
import TextReveal from "./_experiments/micro/TextReveal";
import styles from "./lab.module.css";

// En producción la ruta devuelve 404 y no publica metadatos propios.
export const metadata: Metadata =
  process.env.NODE_ENV === "production"
    ? {}
    : {
        title: "Motion lab — experimentos",
        robots: { index: false, follow: false },
      };

function Experiment({
  id,
  index,
  title,
  concept,
  tech,
  children,
}: {
  id: string;
  index: string;
  title: string;
  concept: string;
  tech: string[];
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className={styles.experiment}
      aria-labelledby={`${id}-titulo`}
      data-experiment
    >
      <header className={styles.heading}>
        <p className={styles.index}>{index}</p>
        <h2 id={`${id}-titulo`} className={styles.title}>
          {title}
        </h2>
        <p className={styles.concept}>{concept}</p>
        <ul className={styles.tech} aria-label="Tecnología">
          {tech.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </header>
      <Mountable>{children}</Mountable>
    </section>
  );
}

export default function MotionLabPage() {
  if (process.env.NODE_ENV === "production") {
    notFound();
  }

  return (
    <main id="motion-lab" className={styles.lab} data-context="dark">
      <header className={styles.intro}>
        <p className={styles.index}>Laboratorio · solo desarrollo</p>
        <h1 className={styles.labTitle}>Motion lab</h1>
        <p className={styles.concept}>
          Prototipos para comparar antes de rediseñar la landing. Ninguno es
          definitivo.
        </p>
        <nav aria-label="Experimentos">
          <ul className={styles.nav}>
            <li>
              <a href="#system-assembly">A · System Assembly</a>
            </li>
            <li>
              <a href="#input-output">B · From Input to Output</a>
            </li>
            <li>
              <a href="#hero-flow">B2 · Hero</a>
            </li>
            <li>
              <a href="#blueprint">C · Interactive Blueprint</a>
            </li>
            <li>
              <a href="#blueprint-optimized">C2 · Optimizado</a>
            </li>
            <li>
              <a href="#micro">Microinteracciones</a>
            </li>
          </ul>
        </nav>
        <LabToolbar />
      </header>

      <Experiment
        id="system-assembly"
        index="Experimento A"
        title="System Assembly"
        concept="Las capas de interfaz, lógica y datos se ensamblan a medida que se desplaza la página. El scroll no se bloquea: la escena queda fija mientras el recorrido avanza."
        tech={[
          "CSS 3D",
          "SVG",
          "@property",
          "animation-timeline: view()",
          "Alternativa: scroll + requestAnimationFrame",
        ]}
      >
        <SystemAssembly />
      </Experiment>

      <Experiment
        id="input-output"
        index="Experimento B"
        title="From Input to Output"
        concept="Una necesidad sin forma se estructura, se conecta y toma forma de solución. El texto avanza sincronizado con la misma línea de tiempo."
        tech={["SVG", "Web Animations API", "IntersectionObserver"]}
      >
        <InputOutput />
      </Experiment>

      <Experiment
        id="hero-flow"
        index="Experimento B2"
        title="From Input to Output · Hero"
        concept="Variante para el Hero: necesidad, análisis y estructuración, desarrollo e integración y solución funcional. Compara la reproducción automática con la progresión por scroll."
        tech={[
          "SVG",
          "Web Animations API",
          "clip-path",
          "IntersectionObserver",
          "visibilitychange",
        ]}
      >
        <HeroFlowLab />
      </Experiment>

      <Experiment
        id="blueprint"
        index="Experimento C"
        title="Interactive Blueprint"
        concept="Un plano técnico en capas que se inclina con el puntero y se separa en profundidad. Las etiquetas giran en sentido contrario para seguir legibles."
        tech={[
          "CSS 3D",
          "@property",
          "Pointer Events",
          "requestAnimationFrame",
        ]}
      >
        <Blueprint />
      </Experiment>

      <Experiment
        id="blueprint-optimized"
        index="Experimento C2"
        title="Interactive Blueprint · optimizado"
        concept="El mismo plano con optimizaciones que se activan por separado para compararlas con la versión original."
        tech={[
          "CSS 3D",
          "@property",
          "Pointer Events",
          "requestAnimationFrame",
          "contain",
        ]}
      >
        <BlueprintOptimized />
      </Experiment>

      <Experiment
        id="micro"
        index="Microinteracciones"
        title="Efectos independientes"
        concept="Cada efecto se evalúa por separado y puede reutilizarse en distintas secciones."
        tech={["CSS", "SVG", "Web Animations API", "Pointer Events"]}
      >
        <div className={styles.micro}>
          <TextReveal />
          <MagneticButton />
          <ImageReveal />
          <SurfaceTransition />
          <SignalPaths />
        </div>
      </Experiment>
    </main>
  );
}
