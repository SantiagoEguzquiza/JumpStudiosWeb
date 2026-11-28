"use client";

import { useEffect, useRef, useState } from "react";
import lab from "../../lab.module.css";
import { playOnce, replay } from "./replay";
import styles from "./micro.module.css";

// Revelado de imagen con clip-path sobre una composición geométrica propia
// (no se usan capturas de clientes).
const variants = [
  { id: "sweep", label: "Barrido" },
  { id: "aperture", label: "Apertura" },
] as const;

export default function ImageReveal() {
  const ref = useRef<HTMLElement>(null);
  const [variant, setVariant] = useState<"sweep" | "aperture">("sweep");

  useEffect(() => (ref.current ? playOnce(ref.current) : undefined), []);

  const choose = (id: "sweep" | "aperture") => {
    setVariant(id);
    if (ref.current) replay(ref.current);
  };

  return (
    <article className={lab.demo}>
      <h3 className={lab.demoTitle}>Revelado de imagen con clip-path</h3>
      <figure
        ref={ref}
        className={styles.figure}
        data-state="shown"
        data-variant={variant}
      >
        <svg
          viewBox="0 0 480 270"
          className={styles.art}
          role="img"
          aria-label="Composición geométrica de prueba: bloques de interfaz sobre una grilla."
        >
          <rect width="480" height="270" className={styles.artBg} />
          <path
            className={styles.artGrid}
            d={Array.from({ length: 11 }, (_, i) => `M${(i + 1) * 40} 0V270`)
              .concat(
                Array.from({ length: 6 }, (_, i) => `M0 ${(i + 1) * 40}H480`),
              )
              .join("")}
          />
          <rect
            x="40"
            y="40"
            width="400"
            height="24"
            className={styles.artLine}
          />
          <rect
            x="40"
            y="80"
            width="240"
            height="150"
            className={styles.artAccent}
          />
          <rect
            x="296"
            y="80"
            width="144"
            height="68"
            className={styles.artLine}
          />
          <rect
            x="296"
            y="162"
            width="144"
            height="68"
            className={styles.artLine}
          />
          <circle cx="160" cy="155" r="36" className={styles.artCircle} />
        </svg>
      </figure>
      <div className={styles.row}>
        {variants.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            className={lab.control}
            aria-pressed={variant === id}
            onClick={() => choose(id)}
          >
            {label}
          </button>
        ))}
      </div>
    </article>
  );
}
