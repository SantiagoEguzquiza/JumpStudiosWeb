import Image from "next/image";
import styles from "./HeroStage.module.css";

// Ilustración del Hero (docs/07-art-direction.md, sección 6.1). Tres capas
// recortadas de un lienzo de 1366 × 768 px y recolocadas en sus
// coordenadas originales. Decorativa: se oculta a lectores de pantalla.
// Cada capa es un contenedor (posición y salida con el scroll: translate y
// scale) con su imagen dentro (entrada: transform y opacidad), para que
// las dos animaciones no se pisen (docs/06-motion.md, sección 12.9).
// `sizes` sigue el ancho de cada capa: 140 % del escenario en móvil, la
// escala del lienzo en tableta y, desde 1024 px, el ancho de las manos
// (26vw hasta 1439 px; después clamp(260px, 30vw, 520px)) y del grupo
// central (hasta 42vw y 654 px).
export default function HeroStage() {
  return (
    <div className={styles.stage} aria-hidden="true">
      <div className={`${styles.layer} ${styles.center}`}>
        <Image
          src="/assets/images/hero/centro.png"
          alt=""
          width={654}
          height={409}
          sizes="(max-width: 767px) 67vw, (max-width: 1023px) 48vw, (max-width: 1557px) 42vw, 654px"
          priority
          className={styles.image}
        />
      </div>
      <div className={`${styles.layer} ${styles.left}`}>
        <Image
          src="/assets/images/hero/mano-izq.png"
          alt=""
          width={542}
          height={297}
          sizes="(max-width: 767px) 56vw, (max-width: 1023px) 40vw, (max-width: 1439px) 26vw, (max-width: 1733px) 30vw, 520px"
          priority
          className={styles.image}
        />
      </div>
      <div className={`${styles.layer} ${styles.right}`}>
        <Image
          src="/assets/images/hero/mano-der.png"
          alt=""
          width={396}
          height={264}
          sizes="(max-width: 767px) 41vw, (max-width: 1023px) 29vw, (max-width: 1439px) 19vw, (max-width: 1733px) 22vw, 380px"
          loading="eager"
          className={styles.image}
        />
      </div>
    </div>
  );
}
