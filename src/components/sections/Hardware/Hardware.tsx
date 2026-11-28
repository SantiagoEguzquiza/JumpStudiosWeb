import Container from "@/components/ui/Container/Container";
import Section from "@/components/ui/Section/Section";
import SectionHeading from "@/components/ui/SectionHeading/SectionHeading";
import { hardwareCapabilities } from "../../../../content/hardware";
// Mismos trazos que los diagramas de Servicios.
import diagram from "../Services/ServiceDiagram.module.css";
import styles from "./Hardware.module.css";

// Placa con un controlador conectado a un sensor, un actuador y una pieza
// impresa en 3D (líneas de capa). Ilustrativo: se oculta a lectores de
// pantalla.
function Components() {
  return (
    <svg className={diagram.svg} viewBox="0 0 240 160" aria-hidden="true">
      <rect
        className={diagram.measure}
        x="10"
        y="10"
        width="220"
        height="140"
      />
      {[
        [20, 20],
        [220, 20],
        [20, 140],
        [220, 140],
      ].map(([cx, cy]) => (
        <circle
          key={`${cx}-${cy}`}
          className={diagram.measure}
          cx={cx}
          cy={cy}
          r="3"
        />
      ))}

      <path
        className={diagram.line}
        d="M96 68H70V48H56M96 92H70V112H58M144 80H180"
      />

      <rect className={diagram.box} x="96" y="56" width="48" height="48" />
      <path
        className={diagram.detail}
        d="M104 56v-6M114 56v-6M126 56v-6M136 56v-6M104 104v6M114 104v6M126 104v6M136 104v6"
      />

      <circle className={diagram.box} cx="44" cy="48" r="12" />
      <circle className={diagram.fill} cx="44" cy="48" r="4" />

      <circle className={diagram.box} cx="44" cy="112" r="14" />
      <path className={diagram.detail} d="M34 112h20M44 102v20" />

      <rect className={diagram.box} x="180" y="40" width="40" height="80" />
      <path
        className={diagram.detail}
        d="M180 52h40M180 64h40M180 76h40M180 88h40M180 100h40M180 112h40"
      />

      {[
        [70, 48],
        [70, 112],
        [162, 80],
      ].map(([cx, cy]) => (
        <circle
          key={`${cx}-${cy}`}
          className={diagram.node}
          cx={cx}
          cy={cy}
          r="3"
        />
      ))}
    </svg>
  );
}

export default function Hardware() {
  return (
    <Section context="light" id="hardware" aria-labelledby="hardware-titulo">
      <Container grid className={styles.layout}>
        <SectionHeading
          id="hardware-titulo"
          label="03 / Más allá del software"
          title="Del código al mundo físico."
          intro="Complementamos nuestras capacidades de desarrollo con soluciones de informática, hardware y prototipado tecnológico."
          className={styles.heading}
        />

        <div className={styles.details} data-reveal>
          <ol className={styles.capabilities}>
            {hardwareCapabilities.map((capability, index) => (
              <li key={capability}>
                <span className={styles.index}>
                  {String(index + 1).padStart(2, "0")}
                </span>
                {capability}
              </li>
            ))}
          </ol>
          <p className={styles.note}>
            El alcance depende de la naturaleza y la viabilidad técnica de cada
            proyecto.
          </p>
        </div>

        <div className={styles.diagram} data-reveal>
          <Components />
        </div>
      </Container>
    </Section>
  );
}
