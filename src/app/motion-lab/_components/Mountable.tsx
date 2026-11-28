"use client";

import type { ReactNode } from "react";
import { useState } from "react";
import styles from "../lab.module.css";

// Permite desmontar un experimento para comprobar que libera listeners,
// observers, bucles y animaciones.
export default function Mountable({ children }: { children: ReactNode }) {
  const [mounted, setMounted] = useState(true);

  return (
    <>
      <div className={styles.mount}>
        <button
          type="button"
          className={styles.control}
          aria-pressed={!mounted}
          data-mount-toggle
          onClick={() => setMounted(!mounted)}
        >
          {mounted ? "Desmontar" : "Montar"}
        </button>
      </div>
      {mounted && children}
    </>
  );
}
