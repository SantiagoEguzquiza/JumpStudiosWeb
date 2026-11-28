import type { ReactElement } from "react";
import type { Service } from "../../../../content/services";
import styles from "./ServiceDiagram.module.css";

// Diagramas técnicos de cada servicio. Son ilustrativos: el texto de la
// sección ya describe las capacidades, por eso se ocultan a los lectores
// de pantalla. Usan las variables del contexto en el que se muestran.

// Software a medida: sistemas conectados a través de una capa de integración.
function Integration() {
  return (
    <svg className={styles.svg} viewBox="0 0 400 200" aria-hidden="true">
      {[20, 80, 140].map((y) => (
        <g key={y}>
          <rect className={styles.box} x="10" y={y} width="100" height="40" />
          <path
            className={styles.detail}
            d={`M24 ${y + 14}h48M24 ${y + 26}h28`}
          />
          <path className={styles.line} d={`M110 ${y + 20}H200`} />
        </g>
      ))}
      {[45, 115].map((y) => (
        <g key={y}>
          <rect className={styles.box} x="290" y={y} width="100" height="40" />
          <path
            className={styles.detail}
            d={`M304 ${y + 14}h48M304 ${y + 26}h28`}
          />
          <path className={styles.line} d={`M200 ${y + 20}H290`} />
        </g>
      ))}
      <path className={styles.bus} d="M200 24V176" />
      {[40, 65, 100, 135, 160].map((y) => (
        <circle key={y} className={styles.node} cx="200" cy={y} r="4" />
      ))}
    </svg>
  );
}

// Desarrollo web: estructura de una interfaz con sus cotas.
function Interface() {
  return (
    <svg className={styles.svg} viewBox="0 0 400 240" aria-hidden="true">
      <rect className={styles.frame} x="20" y="20" width="344" height="200" />
      <path className={styles.line} d="M20 40H364" />
      <rect className={styles.box} x="36" y="52" width="312" height="14" />
      <rect className={styles.fill} x="36" y="78" width="184" height="62" />
      <rect className={styles.box} x="232" y="78" width="116" height="62" />
      {[36, 144, 252].map((x) => (
        <rect
          key={x}
          className={styles.box}
          x={x}
          y="152"
          width="96"
          height="52"
        />
      ))}
      <path className={styles.measure} d="M20 8H364M20 4v8M364 4v8" />
      <path className={styles.measure} d="M380 20V220M376 20h8M376 220h8" />
      <path className={styles.measure} d="M380 78v62M376 78h8M376 140h8" />
    </svg>
  );
}

// Aplicaciones móviles: un dispositivo sincronizado con dos servicios.
function Devices() {
  return (
    <svg className={styles.svg} viewBox="0 0 240 140" aria-hidden="true">
      <rect
        className={styles.frame}
        x="20"
        y="20"
        width="56"
        height="100"
        rx="8"
      />
      <path className={styles.detail} d="M40 30h16M32 104h32" />
      <path className={styles.link} d="M76 70H120" />
      <path className={styles.line} d="M120 70V50H164M120 70V90H164" />
      <circle className={styles.node} cx="120" cy="70" r="4" />
      <rect className={styles.box} x="164" y="36" width="56" height="28" />
      <rect className={styles.box} x="164" y="76" width="56" height="28" />
    </svg>
  );
}

// Consultoría: fases de análisis y planificación sobre un eje temporal.
function Planning() {
  return (
    <svg className={styles.svg} viewBox="0 0 240 140" aria-hidden="true">
      <path className={styles.measure} d="M20 120H220" />
      {[20, 60, 100, 140, 180, 220].map((x) => (
        <path key={x} className={styles.measure} d={`M${x} 116v8`} />
      ))}
      <rect className={styles.box} x="20" y="24" width="70" height="14" />
      <rect className={styles.box} x="70" y="52" width="80" height="14" />
      <rect className={styles.fill} x="130" y="80" width="90" height="14" />
      <path className={styles.line} d="M84 38V52M144 66V80" />
      <path className={styles.node} d="M220 106l6 6-6 6-6-6z" />
    </svg>
  );
}

const diagrams = {
  software: Integration,
  web: Interface,
  mobile: Devices,
  consulting: Planning,
} satisfies Record<Service["id"], () => ReactElement>;

export default function ServiceDiagram({ id }: { id: Service["id"] }) {
  const Diagram = diagrams[id];
  return <Diagram />;
}
