import Container from "@/components/ui/Container/Container";
import Section from "@/components/ui/Section/Section";
import SectionHeading from "@/components/ui/SectionHeading/SectionHeading";
import { about, strengths, values } from "../../../../content/company";
import styles from "./About.module.css";

export default function About() {
  return (
    <Section context="light" id="nosotros" aria-labelledby="nosotros-titulo">
      <Container grid className={styles.layout}>
        <SectionHeading
          id="nosotros-titulo"
          label="04 / Quiénes somos"
          title={
            <>
              <span className={styles.line}>Construimos soluciones.</span>{" "}
              <span className={styles.line}>Impulsamos posibilidades.</span>
            </>
          }
          className={styles.heading}
        />

        <div className={styles.text} data-reveal>
          {about.map((paragraph, index) => (
            <p key={index} className={index === 0 ? styles.lead : undefined}>
              {paragraph}
            </p>
          ))}
        </div>

        <div className={styles.strengths} data-reveal>
          <h3 className={styles.label}>Cómo trabajamos</h3>
          <ul className={styles.list}>
            {strengths.map((strength) => (
              <li key={strength}>{strength}</li>
            ))}
          </ul>
        </div>

        <div className={styles.values} data-reveal>
          <h3 className={styles.label}>Valores</h3>
          <dl className={styles.valueList}>
            {values.map(({ name, description }, index) => (
              <div key={name} className={styles.value}>
                <dt className={styles.valueName}>
                  <span className={styles.index}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {name}
                </dt>
                <dd className={styles.valueDescription}>{description}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Container>
    </Section>
  );
}
