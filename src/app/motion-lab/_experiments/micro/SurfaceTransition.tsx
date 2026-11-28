"use client";

import { useRef } from "react";
import { labState } from "../../_components/lab-motion";
import lab from "../../lab.module.css";
import styles from "./micro.module.css";

// Transición Midnight ↔ White: la superficie nueva se abre en círculo
// desde la acción. Ambas capas tienen el mismo contenido; al terminar se
// intercambian los contextos en el DOM, sin re-renderizar React.
function Content() {
  return (
    <>
      <p className={styles.surfaceLabel}>Superficie</p>
      <p className={styles.surfaceTitle}>Del contexto oscuro al claro.</p>
    </>
  );
}

export default function SurfaceTransition() {
  const baseRef = useRef<HTMLDivElement>(null);
  const nextRef = useRef<HTMLDivElement>(null);
  const runningRef = useRef(false);

  const toggle = () => {
    const base = baseRef.current;
    const next = nextRef.current;
    if (!base || !next || runningRef.current) return;

    const swap = () => {
      const current = base.dataset.context;
      base.dataset.context = next.dataset.context;
      next.dataset.context = current;
    };

    if (labState().reduced) return swap();

    runningRef.current = true;
    const animation = next.animate(
      [
        { clipPath: "circle(0% at 50% 100%)" },
        { clipPath: "circle(120% at 50% 100%)" },
      ],
      {
        duration: 700,
        easing: "cubic-bezier(0.6, 0, 0.2, 1)",
        fill: "forwards",
      },
    );
    animation.finished
      .then(() => {
        swap();
        animation.cancel();
      })
      .catch(() => undefined)
      .finally(() => {
        runningRef.current = false;
      });
  };

  return (
    <article className={lab.demo}>
      <h3 className={lab.demoTitle}>Transición entre superficies</h3>
      <div className={styles.surfaces}>
        <div ref={baseRef} className={styles.surface} data-context="dark">
          <Content />
        </div>
        <div
          ref={nextRef}
          className={`${styles.surface} ${styles.incoming}`}
          data-context="light"
          aria-hidden="true"
        >
          <Content />
        </div>
      </div>
      <button type="button" className={lab.control} onClick={toggle}>
        Cambiar superficie
      </button>
    </article>
  );
}
