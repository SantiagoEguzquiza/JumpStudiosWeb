"use client";

import { useState } from "react";
import lab from "../lab.module.css";
import HeroFlow, { type HeroFlowMode } from "./HeroFlow";

// Permite comparar la reproducción automática con la progresión por scroll.
const modes: { id: HeroFlowMode; label: string }[] = [
  { id: "auto", label: "Automático" },
  { id: "scroll", label: "Scroll" },
];

export default function HeroFlowLab() {
  const [mode, setMode] = useState<HeroFlowMode>("auto");

  return (
    <>
      <div className={lab.controls} role="group" aria-label="Modalidad">
        {modes.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            className={lab.control}
            aria-pressed={mode === id}
            data-mode-toggle={id}
            onClick={() => setMode(id)}
          >
            {label}
          </button>
        ))}
      </div>
      <HeroFlow key={mode} mode={mode} />
    </>
  );
}
