import type { CSSProperties } from "react";
import Image from "next/image";
import Container from "@/components/ui/Container/Container";
import Section from "@/components/ui/Section/Section";
import SectionHeading from "@/components/ui/SectionHeading/SectionHeading";
import { projects } from "../../../../content/projects";
import FeaturedStack from "./FeaturedStack";
import styles from "./Featured.module.css";

// Destacados como tarjetas apiladas (docs/06-motion.md, sección 12.11):
// cada proyecto muestra su captura principal en un monitor y la móvil en
// un teléfono superpuesto. Las capturas se reservan con sus dimensiones
// reales para no desplazar el contenido durante la carga.
export default function Featured() {
  return (
    <Section id="destacados" aria-labelledby="destacados-titulo">
      <Container>
        <SectionHeading
          id="destacados-titulo"
          title="Soluciones en acción."
          className={styles.heading}
        />

        <FeaturedStack className={styles.stack}>
          {projects.map((project, index) => (
            <li
              key={project.id}
              className={styles.card}
              data-pcard
              aria-labelledby={`proyecto-${project.id}`}
              style={{ "--i": index, "--tom": project.color } as CSSProperties}
            >
              <div className={styles.head}>
                <div className={styles.chip}>
                  <h3 id={`proyecto-${project.id}`} className={styles.name}>
                    {project.name}
                  </h3>
                  <p className={styles.type}>{project.type}</p>
                </div>
              </div>

              <div className={styles.body}>
                <div className={styles.info}>
                  <p className={styles.description}>{project.description}</p>
                  <ul className={styles.features}>
                    {project.features.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                </div>

                <div className={styles.stage}>
                  <div className={styles.monitor}>
                    <div className={styles.screen}>
                      <Image
                        src={project.images.main.src}
                        alt={project.images.main.alt}
                        width={project.images.main.width}
                        height={project.images.main.height}
                        sizes="(min-width: 1024px) 45vw, 85vw"
                        className={styles.screenImage}
                      />
                    </div>
                  </div>
                  <div className={styles.phone}>
                    <Image
                      src={project.images.mobile.src}
                      alt={project.images.mobile.alt}
                      width={project.images.mobile.width}
                      height={project.images.mobile.height}
                      sizes="(min-width: 1024px) 9vw, 22vw"
                      className={styles.phoneImage}
                    />
                  </div>
                </div>
              </div>

              <div className={styles.shade} aria-hidden="true" />
            </li>
          ))}
        </FeaturedStack>
      </Container>
    </Section>
  );
}
