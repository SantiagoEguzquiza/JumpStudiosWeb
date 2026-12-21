"use client";

import { useState, type CSSProperties } from "react";
import Image from "next/image";
import Container from "@/components/ui/Container/Container";
import Section from "@/components/ui/Section/Section";
import SectionHeading from "@/components/ui/SectionHeading/SectionHeading";
import styles from "./Process.module.css";

// Casos de «Cómo trabajamos»: cada uno compara una foto del proceso
// manual (antes) con la solución digital (después). Sin animaciones.
const cases = [
  {
    id: "pedidos",
    label: "De planillas dispersas a un solo sistema",
    question: "¿Todavía buscás cada pedido entre mensajes y planillas?",
    before:
      "Pedidos anotados a mano en una libreta, consultas de clientes en el celular y notas en papel.",
    after:
      "Una tablet muestra todos los pedidos en un solo sistema, con producto, cliente y estado de envío.",
  },
  {
    id: "turnos",
    label: "De tareas repetitivas a procesos automáticos",
    question: "¿Seguís enviando cada recordatorio de turno a mano?",
    before:
      "Turnos de peluquería anotados en una libreta mientras se escribe un recordatorio por mensaje desde el celular.",
    after:
      "Una tablet muestra los recordatorios de turno enviados de forma automática.",
  },
  {
    id: "taller",
    label: "De una idea a un producto digital",
    question: "¿Tenés una idea y no sabés cómo llevarla a la práctica?",
    before:
      "Boceto a lápiz en una libreta de una app para reservar talleres de cerámica.",
    after:
      "Un celular muestra la app terminada para reservar un taller de cerámica eligiendo fecha y horario.",
  },
];

export default function Process() {
  const [selected, setSelected] = useState(0);
  // Porcentaje del ancho que ocupa la foto «antes».
  const [position, setPosition] = useState(50);
  const current = cases[selected];
  const src = (moment: "antes" | "despues") =>
    `/assets/images/process/${current.id}-${moment}.webp`;

  return (
    <Section id="como-trabajamos" aria-labelledby="como-trabajamos-titulo">
      <Container grid className={styles.layout}>
        <div className={styles.content}>
          <SectionHeading
            id="como-trabajamos-titulo"
            title={
              <>
                <span className={styles.line}>Vos conocés tu negocio.</span>
                <span className={styles.line}>Nosotros sabemos</span>
                <span className={`${styles.line} ${styles.accent}`}>
                  cómo potenciarlo.
                </span>
              </>
            }
          />
          <p className={styles.question} aria-live="polite">
            {current.question}
          </p>
          <ul className={styles.options}>
            {cases.map(({ id, label }, index) => (
              <li key={id}>
                <button
                  type="button"
                  className={styles.option}
                  aria-pressed={index === selected}
                  aria-controls="como-trabajamos-comparador"
                  onClick={() => {
                    setSelected(index);
                    setPosition(50);
                  }}
                >
                  <span>{label}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div
          id="como-trabajamos-comparador"
          className={styles.compare}
          style={{ "--position": `${position}%` } as CSSProperties}
        >
          <div className={styles.layer}>
            <Image
              key={src("antes")}
              src={src("antes")}
              alt={`Antes: ${current.before}`}
              fill
              sizes="(min-width: 1024px) 55vw, 100vw"
              className={styles.image}
            />
            <span
              className={`${styles.badge} ${styles.badgeBefore}`}
              aria-hidden="true"
            >
              Antes
            </span>
          </div>
          <div className={`${styles.layer} ${styles.after}`}>
            <Image
              key={src("despues")}
              src={src("despues")}
              alt={`Después: ${current.after}`}
              fill
              sizes="(min-width: 1024px) 55vw, 100vw"
              className={styles.image}
            />
            <span
              className={`${styles.badge} ${styles.badgeAfter}`}
              aria-hidden="true"
            >
              Después
            </span>
          </div>
          <input
            type="range"
            min={0}
            max={100}
            step={1}
            value={position}
            onChange={(event) => setPosition(Number(event.target.value))}
            className={styles.range}
            aria-label="Comparar antes y después"
            aria-valuetext={`${position} % antes, ${100 - position} % después`}
          />
          <div className={styles.divider} aria-hidden="true">
            <span className={styles.handle}>
              <svg viewBox="0 0 24 24" focusable="false">
                <path d="M10 7l-5 5 5 5M14 7l5 5-5 5" />
              </svg>
            </span>
          </div>
        </div>
      </Container>
    </Section>
  );
}
