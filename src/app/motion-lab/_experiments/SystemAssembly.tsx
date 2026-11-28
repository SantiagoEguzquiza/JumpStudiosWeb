"use client";

import type { CSSProperties } from "react";
import { useEffect, useRef, useState } from "react";
import { clamp01, labState } from "../_components/lab-motion";
import lab from "../lab.module.css";
import styles from "./SystemAssembly.module.css";

// Todo el movimiento se deriva de una sola variable, --p (0 a 1).
// Con animation-timeline la calcula el navegador a partir del scroll;
// sin soporte, un listener pasivo la escribe con requestAnimationFrame.
// El control manual la fija directamente. React no se renderiza por
// fotograma: solo cambia al alternar entre scroll y control manual.

type Point = [number, number];

// Puntos compartidos por las tres capas, unidos por los pilares.
const LINKS: Point[] = [
  [200, 200],
  [90, 310],
  [310, 90],
];

const steps = [
  {
    title: "Capas separadas",
    text: "Interfaz, lógica y datos existen, pero no se comunican.",
    at: 0.08,
  },
  {
    title: "Aproximación",
    text: "Las capas se alinean sobre un mismo eje.",
    at: 0.36,
  },
  {
    title: "Conexiones",
    text: "Se establecen los contratos entre capas.",
    at: 0.65,
  },
  {
    title: "Sistema integrado",
    text: "Las señales recorren la estructura completa.",
    at: 0.93,
  },
];

const layers = [
  { name: "Interfaz", z: 1, dx: "-34%", dy: "-12%", rz: "16deg" },
  { name: "Lógica", z: 0, dx: "26%", dy: "6%", rz: "-11deg" },
  { name: "Datos", z: -1, dx: "-10%", dy: "30%", rz: "7deg" },
];

const vars = (values: Record<string, string | number>) =>
  values as CSSProperties;

function InterfacePlane() {
  return (
    <svg viewBox="0 0 400 400" className={styles.drawing} aria-hidden="true">
      <rect className={styles.outline} x="40" y="40" width="320" height="60" />
      <rect className={styles.outline} x="40" y="112" width="80" height="248" />
      <rect className={styles.solid} x="136" y="112" width="224" height="120" />
      <rect
        className={styles.outline}
        x="136"
        y="248"
        width="108"
        height="112"
      />
      <rect
        className={styles.outline}
        x="252"
        y="248"
        width="108"
        height="112"
      />
      <path className={styles.detail} d="M56 70h96M152 160h120M152 184h80" />
    </svg>
  );
}

function LogicPlane() {
  const nodes: Point[] = [...LINKS, [80, 80], [320, 320]];
  const edges: [Point, Point][] = [
    [
      [80, 80],
      [200, 200],
    ],
    [
      [310, 90],
      [200, 200],
    ],
    [
      [90, 310],
      [200, 200],
    ],
    [
      [320, 320],
      [200, 200],
    ],
    [
      [80, 80],
      [310, 90],
    ],
    [
      [90, 310],
      [320, 320],
    ],
  ];
  return (
    <svg viewBox="0 0 400 400" className={styles.drawing} aria-hidden="true">
      {edges.map(([[x1, y1], [x2, y2]]) => (
        <path
          key={`${x1}-${y1}-${x2}-${y2}`}
          className={styles.edge}
          d={`M${x1} ${y1}H${x2}V${y2}`}
          pathLength={1}
        />
      ))}
      {nodes.map(([cx, cy]) => (
        <circle
          key={`${cx}-${cy}`}
          className={styles.node}
          cx={cx}
          cy={cy}
          r={cx === 200 ? 16 : 10}
        />
      ))}
    </svg>
  );
}

function DataPlane() {
  return (
    <svg viewBox="0 0 400 400" className={styles.drawing} aria-hidden="true">
      {LINKS.map(([cx, cy]) => (
        <g key={`${cx}-${cy}`}>
          <circle className={styles.outline} cx={cx} cy={cy} r="44" />
          <circle className={styles.detail} cx={cx} cy={cy} r="30" />
          <circle className={styles.detail} cx={cx} cy={cy} r="16" />
        </g>
      ))}
      <rect
        className={styles.outline}
        x="230"
        y="220"
        width="130"
        height="140"
      />
      <path
        className={styles.detail}
        d="M230 248h130M230 276h130M230 304h130M230 332h130M270 220v140"
      />
    </svg>
  );
}

const planes = [InterfacePlane, LogicPlane, DataPlane];

export default function SystemAssembly() {
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const sliderRef = useRef<HTMLInputElement>(null);
  const readoutRef = useRef<HTMLOutputElement>(null);
  const [manual, setManual] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const track = trackRef.current;
    const stage = stageRef.current;
    const slider = sliderRef.current;
    const readout = readoutRef.current;
    if (!track || !stage || !slider || !readout) return;

    const native = CSS.supports("animation-timeline: view()");
    let frame = 0;
    let visible = false;

    const update = () => {
      frame = 0;
      let progress: number;
      if (stage.dataset.mode === "manual") {
        progress = Number(slider.value);
      } else if (labState().reduced) {
        progress = 1;
      } else if (native) {
        progress = parseFloat(getComputedStyle(stage).getPropertyValue("--p"));
      } else {
        const rect = track.getBoundingClientRect();
        progress = clamp01(-rect.top / (rect.height - window.innerHeight));
        stage.style.setProperty("--p", String(progress));
      }
      slider.value = String(progress);
      readout.textContent = `${Math.round(progress * 100)} %`;
    };

    const request = () => {
      if (visible && !frame) frame = requestAnimationFrame(update);
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      request();
    });
    observer.observe(track);
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
    };
  }, []);

  const scrub = (value: string) => {
    const stage = stageRef.current;
    if (!stage || !readoutRef.current) return;
    stage.dataset.mode = "manual";
    stage.style.setProperty("--p", value);
    readoutRef.current.textContent = `${Math.round(Number(value) * 100)} %`;
    setManual(true);
  };

  const restart = () => {
    const stage = stageRef.current;
    if (!stage) return;
    stage.style.removeProperty("--p");
    stage.dataset.mode = "scroll";
    setManual(false);
    trackRef.current?.scrollIntoView({
      behavior: labState().reduced ? "auto" : "smooth",
    });
  };

  return (
    <>
      <div className={lab.controls}>
        <button type="button" className={lab.control} onClick={restart}>
          {manual ? "Volver al scroll" : "Reiniciar"}
        </button>
        <button
          type="button"
          className={lab.control}
          aria-pressed={paused}
          onClick={() => setPaused(!paused)}
        >
          {paused ? "Reanudar señales" : "Pausar señales"}
        </button>
        <label className={lab.range}>
          Progreso
          <input
            ref={sliderRef}
            type="range"
            min="0"
            max="1"
            step="0.001"
            defaultValue="0"
            onInput={(event) => scrub(event.currentTarget.value)}
          />
          <output ref={readoutRef} className={lab.readout}>
            0 %
          </output>
        </label>
      </div>

      <div ref={trackRef} className={styles.track}>
        <div
          ref={stageRef}
          className={styles.stage}
          data-mode={manual ? "manual" : "scroll"}
          data-paused={paused}
        >
          <ol className={styles.steps}>
            {steps.map(({ title, text, at }, index) => (
              <li key={title} style={vars({ "--at": at })}>
                <span className={styles.stepIndex}>
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className={styles.stepTitle}>{title}</span>
                <span className={styles.stepText}>{text}</span>
              </li>
            ))}
          </ol>

          <div
            className={styles.viewport}
            role="img"
            aria-label="Capas de interfaz, lógica y datos que se acercan, se conectan mediante pilares y forman un sistema integrado."
          >
            <div className={styles.scene}>
              {layers.map(({ name, z, dx, dy, rz }, index) => {
                const Plane = planes[index];
                return (
                  <div
                    key={name}
                    className={styles.plane}
                    style={vars({
                      "--z": z,
                      "--dx": dx,
                      "--dy": dy,
                      "--rz": rz,
                    })}
                  >
                    <span className={styles.planeLabel}>
                      {String(index + 1).padStart(2, "0")} {name}
                    </span>
                    <Plane />
                  </div>
                );
              })}

              {LINKS.map(([x, y], index) => (
                <div
                  key={`${x}-${y}`}
                  className={styles.pillar}
                  style={vars({
                    "--x": `${(x / 400) * 100}%`,
                    "--y": `${(y / 400) * 100}%`,
                    "--delay": `${index * -0.55}s`,
                  })}
                >
                  <span className={styles.beam} />
                  <span className={styles.signal} />
                  <span className={`${styles.signal} ${styles.reverse}`} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
