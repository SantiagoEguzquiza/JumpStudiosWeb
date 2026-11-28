"use client";

import { useEffect, useRef } from "react";
import { labState } from "../../_components/lab-motion";
import lab from "../../lab.module.css";
import styles from "./micro.module.css";

// Botón magnético: se desplaza la capa visual interior, nunca el botón.
// La zona de clic permanece fija aunque el aspecto siga al puntero.
const MAX_OFFSET = 8;

export default function MagneticButton() {
  const zoneRef = useRef<HTMLDivElement>(null);
  const faceRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const zone = zoneRef.current;
    const face = faceRef.current;
    if (!zone || !face) return;

    const fine = window.matchMedia("(pointer: fine)");
    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };
    let frame = 0;

    const tick = () => {
      current.x += (target.x - current.x) * 0.2;
      current.y += (target.y - current.y) * 0.2;
      face.style.transform = `translate(${current.x.toFixed(2)}px, ${current.y.toFixed(2)}px)`;
      const moving =
        Math.abs(target.x - current.x) > 0.05 ||
        Math.abs(target.y - current.y) > 0.05;
      frame = moving ? requestAnimationFrame(tick) : 0;
    };
    const start = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };

    const onMove = (event: PointerEvent) => {
      if (!fine.matches || labState().reduced) return;
      const rect = zone.getBoundingClientRect();
      const dx = event.clientX - (rect.left + rect.width / 2);
      const dy = event.clientY - (rect.top + rect.height / 2);
      target.x = Math.max(-MAX_OFFSET, Math.min(MAX_OFFSET, dx * 0.15));
      target.y = Math.max(-MAX_OFFSET, Math.min(MAX_OFFSET, dy * 0.3));
      start();
    };
    const onLeave = () => {
      target.x = 0;
      target.y = 0;
      start();
    };

    zone.addEventListener("pointermove", onMove);
    zone.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      zone.removeEventListener("pointermove", onMove);
      zone.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <article className={lab.demo}>
      <h3 className={lab.demoTitle}>Botón magnético</h3>
      <div ref={zoneRef} className={styles.magnetZone}>
        <button type="button" className={styles.magnet}>
          <span ref={faceRef} className={styles.magnetFace}>
            Iniciar proyecto
            <span aria-hidden="true" className={styles.arrow}>
              →
            </span>
          </span>
        </button>
      </div>
      <p className={styles.note}>
        La línea discontinua marca la zona de atracción; el área de clic del
        botón no se mueve.
      </p>
    </article>
  );
}
