"use client";

import type { CSSProperties } from "react";
import { useEffect, useRef } from "react";
import lab from "../../lab.module.css";
import { playOnce, replay } from "./replay";
import styles from "./micro.module.css";

// Revelado por líneas con máscara. El texto se renderiza visible: solo se
// oculta cuando JavaScript inicia la animación.
const lines = ["Ingeniería de software.", "Visión de negocio."];

export default function TextReveal() {
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => (ref.current ? playOnce(ref.current) : undefined), []);

  return (
    <article className={lab.demo}>
      <h3 className={lab.demoTitle}>Revelado tipográfico con máscara</h3>
      <p ref={ref} className={styles.reveal} data-state="shown">
        {lines.map((line, index) => (
          <span key={line} className={styles.mask}>
            <span
              className={`${styles.line} ${index === 1 ? styles.accent : ""}`}
              style={{ "--i": index } as CSSProperties}
            >
              {line}
            </span>
          </span>
        ))}
      </p>
      <button
        type="button"
        className={lab.control}
        onClick={() => ref.current && replay(ref.current)}
      >
        Repetir
      </button>
    </article>
  );
}
