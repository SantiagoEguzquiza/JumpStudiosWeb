import type { CSSProperties } from "react";
import styles from "./SystemDiagram.module.css";

// Vista isométrica explosionada de las capas de un sistema de software.
// Cada elemento se ubica con coordenadas (u, v) sobre su plano y se
// proyecta con iso(). Las etiquetas son HTML para conservar un tamaño
// legible en cualquier ancho.

type Point = [number, number];

const WIDTH = 500;
const HEIGHT = 640;
const CX = 160;
const HALF = 85; // Semilado de cada plano
const DEPTH = 8; // Grosor de cada plano
const LABEL_X = 340;
const COS30 = Math.cos(Math.PI / 6);

const INTERFACE = 100;
const LOGIC = 312;
const DATA = 524;

// Puntos compartidos entre capas: las conexiones verticales los unen.
const MAIN: Point = [20, -19];
const SIDE: Point = [49, 45];
const STORE: Point = [-50, 40];

const nodes: Point[] = [MAIN, SIDE, STORE, [-45, -50], [65, -55]];
const edges: [Point, Point][] = [
  [[-45, -50], MAIN],
  [MAIN, [65, -55]],
  [MAIN, SIDE],
  [MAIN, STORE],
  [STORE, SIDE],
  [[65, -55], SIDE],
];

const blocks = [
  { from: [-72, -72], to: [72, -56], filled: false },
  { from: [-72, -46], to: [-40, 72], filled: false },
  { from: [-30, -46], to: [72, 8], filled: true },
  { from: [-30, 18], to: [16, 72], filled: false },
  { from: [26, 18], to: [72, 72], filled: false },
] satisfies { from: Point; to: Point; filled: boolean }[];

const legend = [
  { name: "Interfaz", cy: INTERFACE },
  { name: "Lógica", cy: LOGIC },
  { name: "Datos", cy: DATA },
];

const round = (n: number) => Math.round(n * 10) / 10;

function iso([u, v]: Point, cy: number): Point {
  return [round(CX + (u - v) * COS30), round(cy + (u + v) / 2)];
}

function toPoints(points: Point[]) {
  return points.map(([x, y]) => `${x},${y}`).join(" ");
}

function rect([u0, v0]: Point, [u1, v1]: Point, cy: number) {
  const corners: Point[] = [
    [u0, v0],
    [u1, v0],
    [u1, v1],
    [u0, v1],
  ];
  return toPoints(corners.map((point) => iso(point, cy)));
}

function Slab({ cy }: { cy: number }) {
  const left = iso([-HALF, HALF], cy);
  const bottom = iso([HALF, HALF], cy);
  const right = iso([HALF, -HALF], cy);
  const down = ([x, y]: Point): Point => [x, y + DEPTH];

  return (
    <>
      <polygon
        className={styles.side}
        points={toPoints([left, bottom, down(bottom), down(left)])}
      />
      <polygon
        className={styles.side}
        points={toPoints([bottom, right, down(right), down(bottom)])}
      />
      <polygon
        className={styles.plane}
        points={rect([-HALF, -HALF], [HALF, HALF], cy)}
      />
      <line
        className={styles.leader}
        x1={right[0] + 8}
        y1={right[1]}
        x2={LABEL_X - 8}
        y2={right[1]}
      />
    </>
  );
}

// Círculo de radio r sobre el plano, proyectado como elipse.
function Disc({
  at,
  cy,
  r,
  className,
}: {
  at: Point;
  cy: number;
  r: number;
  className: string;
}) {
  const [x, y] = iso(at, cy);
  return (
    <ellipse
      className={className}
      cx={x}
      cy={y}
      rx={round(r * Math.SQRT2 * COS30)}
      ry={round(r * Math.SQRT1_2)}
    />
  );
}

function Cylinder({ at }: { at: Point }) {
  const [x, y] = iso(at, DATA);
  const rx = 17;
  const ry = 10;
  const h = 22;

  return (
    <>
      <path
        className={styles.solid}
        d={`M${x - rx} ${y - h}V${y}A${rx} ${ry} 0 0 0 ${x + rx} ${y}V${y - h}`}
      />
      <path
        className={styles.line}
        d={`M${x - rx} ${y - h / 2}A${rx} ${ry} 0 0 0 ${x + rx} ${y - h / 2}`}
      />
      <ellipse className={styles.solid} cx={x} cy={y - h} rx={rx} ry={ry} />
    </>
  );
}

// Conexión vertical desde un punto de la capa inferior hasta la superior.
// Se dibuja antes del plano superior, que oculta el tramo que queda debajo.
function Connector({
  at,
  from,
  to,
  lift = 0,
}: {
  at: Point;
  from: number;
  to: number;
  lift?: number;
}) {
  const [x, y1] = iso(at, from);
  const [, y2] = iso(at, to);
  return (
    <line className={styles.connector} x1={x} y1={y1 - lift} x2={x} y2={y2} />
  );
}

function Grid() {
  const lines: string[] = [];
  for (let x = 20; x < WIDTH; x += 20) lines.push(`M${x} 0V${HEIGHT}`);
  for (let y = 20; y < HEIGHT; y += 20) lines.push(`M0 ${y}H${WIDTH}`);
  return <path className={styles.grid} d={lines.join("")} />;
}

const layer = (index: number) => ({ "--layer": index }) as CSSProperties;

export default function SystemDiagram({ className }: { className?: string }) {
  return (
    <div
      className={[styles.diagram, className].filter(Boolean).join(" ")}
      role="img"
      aria-label="Diagrama de las capas de un sistema de software: interfaz, lógica y datos, conectadas entre sí."
    >
      <svg className={styles.svg} viewBox={`0 0 ${WIDTH} ${HEIGHT}`}>
        <Grid />

        <g className={styles.layer} style={layer(0)}>
          <Slab cy={DATA} />
          <Cylinder at={STORE} />
          <Cylinder at={MAIN} />
          <Cylinder at={SIDE} />
        </g>

        <g className={styles.layer} style={layer(1)}>
          <Connector at={STORE} from={DATA} to={LOGIC} lift={22} />
          <Connector at={MAIN} from={DATA} to={LOGIC} lift={22} />
          <Connector at={SIDE} from={DATA} to={LOGIC} lift={22} />
          <Slab cy={LOGIC} />
          {edges.map(([a, b]) => {
            const [x1, y1] = iso(a, LOGIC);
            const [x2, y2] = iso(b, LOGIC);
            return (
              <line
                key={`${a}-${b}`}
                className={styles.edge}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
              />
            );
          })}
          {nodes.map((at) => (
            <Disc
              key={`${at}`}
              at={at}
              cy={LOGIC}
              r={6}
              className={styles.node}
            />
          ))}
        </g>

        <g className={styles.layer} style={layer(2)}>
          <Connector at={MAIN} from={LOGIC} to={INTERFACE} />
          <Connector at={SIDE} from={LOGIC} to={INTERFACE} />
          <Slab cy={INTERFACE} />
          {blocks.map(({ from, to, filled }) => (
            <polygon
              key={`${from}`}
              className={filled ? styles.blockFilled : styles.block}
              points={rect(from, to, INTERFACE)}
            />
          ))}
          <Disc at={MAIN} cy={INTERFACE} r={5} className={styles.via} />
          <Disc at={SIDE} cy={INTERFACE} r={5} className={styles.via} />
        </g>
      </svg>

      <ol className={styles.legend}>
        {legend.map(({ name, cy }, index) => (
          <li
            key={name}
            className={styles.label}
            style={{
              top: `${(cy / HEIGHT) * 100}%`,
              left: `${(LABEL_X / WIDTH) * 100}%`,
            }}
          >
            <span className={styles.index}>
              {String(index + 1).padStart(2, "0")}
            </span>
            {name}
          </li>
        ))}
      </ol>
    </div>
  );
}
