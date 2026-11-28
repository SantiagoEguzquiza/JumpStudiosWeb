import Container from "@/components/ui/Container/Container";
import Section from "@/components/ui/Section/Section";
import { contactChannels } from "../../../../content/contact";
import styles from "./Contact.module.css";

// Líneas que convergen en un nodo: continuidad gráfica con el Hero.
function Convergence() {
  const grid: string[] = [];
  for (let i = 20; i < 240; i += 20) grid.push(`M${i} 0V240M0 ${i}H240`);

  return (
    <svg className={styles.svg} viewBox="0 0 240 240" aria-hidden="true">
      <path className={styles.grid} d={grid.join("")} />
      <path
        className={styles.trace}
        d="M0 60H100V120H140M0 120H140M0 180H100V120"
      />
      <path className={styles.link} d="M140 120H240" />
      {[
        [100, 60],
        [100, 180],
      ].map(([cx, cy]) => (
        <circle
          key={`${cx}-${cy}`}
          className={styles.joint}
          cx={cx}
          cy={cy}
          r="3"
        />
      ))}
      <circle className={styles.node} cx="140" cy="120" r="6" />
    </svg>
  );
}

export default function Contact() {
  return (
    <Section context="dark" id="contacto" aria-labelledby="contacto-titulo">
      <Container grid className={styles.layout}>
        <div className={styles.content} data-reveal>
          <p className={styles.label}>05 / Contacto</p>
          <h2 id="contacto-titulo" className={styles.title}>
            <span className={styles.line}>¿Qué podemos construir</span>{" "}
            <span className={`${styles.line} ${styles.accent}`}>juntos?</span>
          </h2>
          <p className={styles.description}>
            Contanos qué necesitás. Exploremos una solución tecnológica adaptada
            a tu negocio.
          </p>
        </div>

        <div className={styles.aside} data-reveal>
          <Convergence />

          {contactChannels.length > 0 && (
            <ul className={styles.channels}>
              {contactChannels.map(({ label, value, href }) => (
                <li key={href}>
                  <span className={styles.channelLabel}>{label}</span>
                  <a href={href}>{value}</a>
                </li>
              ))}
            </ul>
          )}

          {/* Aviso solo para revisión local: no se genera en producción. */}
          {contactChannels.length === 0 &&
            process.env.NODE_ENV !== "production" && (
              <p className={styles.pending}>
                Integración pendiente: no hay canales oficiales confirmados en
                content/contact.ts. Visible solo en desarrollo.
              </p>
            )}
        </div>
      </Container>
    </Section>
  );
}
