import type { CSSProperties } from "react";
import lab from "../../lab.module.css";
import styles from "./micro.module.css";

// Señales sobre conexiones: solo CSS y SVG, sin JavaScript. Cada señal es
// un tramo de trazo que recorre la ruta con stroke-dashoffset.
const routes = [
  "M60 60H220V140H380",
  "M60 140H380",
  "M60 220H220V140",
  "M380 140H520V60",
  "M380 140H520V220",
];

const nodes = [
  [60, 60],
  [60, 140],
  [60, 220],
  [380, 140],
  [520, 60],
  [520, 220],
];

export default function SignalPaths() {
  return (
    <article className={lab.demo}>
      <h3 className={lab.demoTitle}>Señales sobre conexiones SVG</h3>
      <svg
        viewBox="0 0 580 280"
        className={styles.signals}
        role="img"
        aria-label="Tres orígenes envían señales a un nodo central, que las distribuye a dos destinos."
      >
        {routes.map((d, index) => (
          <g key={d}>
            <path className={styles.route} d={d} pathLength={1} />
            <path
              className={styles.pulse}
              d={d}
              pathLength={1}
              style={{ "--i": index } as CSSProperties}
            />
          </g>
        ))}
        {nodes.map(([x, y]) => (
          <rect
            key={`${x}-${y}`}
            className={x === 380 ? styles.hub : styles.terminal}
            x={x - 10}
            y={y - 10}
            width="20"
            height="20"
          />
        ))}
      </svg>
      <p className={styles.note}>
        Se pausa con el control global y fuera de pantalla.
      </p>
    </article>
  );
}
