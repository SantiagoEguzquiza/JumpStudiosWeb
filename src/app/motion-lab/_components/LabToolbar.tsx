"use client";

import { useEffect, useRef } from "react";
import { LAB_EVENT } from "./lab-motion";
import styles from "../lab.module.css";

// Controles globales: simular movimiento reducido y pausar todo. También
// suspende las animaciones de los experimentos que no están en pantalla
// mediante un único IntersectionObserver.
export default function LabToolbar() {
  const supportRef = useRef<HTMLDListElement>(null);

  useEffect(() => {
    const sections =
      document.querySelectorAll<HTMLElement>("[data-experiment]");
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        (entry.target as HTMLElement).dataset.offscreen = String(
          !entry.isIntersecting,
        );
      }
    });
    sections.forEach((section) => observer.observe(section));

    // Soporte real del navegador, para interpretar cada experimento.
    const support = supportRef.current;
    if (support) {
      const checks: [string, boolean][] = [
        [
          "prefers-reduced-motion",
          matchMedia("(prefers-reduced-motion: reduce)").matches,
        ],
        ["animation-timeline", CSS.supports("animation-timeline: view()")],
        ["@property", "registerProperty" in CSS],
        ["Puntero fino", matchMedia("(pointer: fine)").matches],
      ];
      support.replaceChildren(
        ...checks.flatMap(([name, value]) => {
          const term = document.createElement("dt");
          const detail = document.createElement("dd");
          term.textContent = name;
          detail.textContent = value ? "sí" : "no";
          return [term, detail];
        }),
      );
    }

    return () => observer.disconnect();
  }, []);

  const toggle = (key: "reduced" | "paused", input: HTMLInputElement) => {
    const root = document.getElementById("motion-lab");
    if (!root) return;
    root.dataset[key] = String(input.checked);
    window.dispatchEvent(new Event(LAB_EVENT));
  };

  return (
    <div className={styles.toolbar}>
      <label className={styles.switch}>
        <input
          type="checkbox"
          onChange={(event) => toggle("reduced", event.currentTarget)}
        />
        Simular movimiento reducido
      </label>
      <label className={styles.switch}>
        <input
          type="checkbox"
          onChange={(event) => toggle("paused", event.currentTarget)}
        />
        Pausar animaciones
      </label>
      <dl ref={supportRef} className={styles.support} aria-label="Soporte" />
    </div>
  );
}
