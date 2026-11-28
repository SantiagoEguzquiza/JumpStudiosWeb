import Image from "next/image";
import Container from "@/components/ui/Container/Container";
import Section from "@/components/ui/Section/Section";
import SectionHeading from "@/components/ui/SectionHeading/SectionHeading";
import { projects, type ProjectImage } from "../../../../content/projects";
import styles from "./Featured.module.css";

// Las capturas se reservan con sus dimensiones reales para no desplazar
// el contenido durante la carga. data-reveal marca los elementos que
// recibirán el revelado progresivo en la etapa de motion.
function Shot({
  image,
  sizes,
  className,
}: {
  image: ProjectImage;
  sizes: string;
  className: string;
}) {
  return (
    <figure className={`${styles.shot} ${className}`} data-reveal>
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        sizes={sizes}
        className={styles.image}
      />
      <figcaption className={styles.caption}>{image.caption}</figcaption>
    </figure>
  );
}

export default function Featured() {
  return (
    <Section
      context="light"
      id="destacados"
      aria-labelledby="destacados-titulo"
    >
      <Container grid>
        <SectionHeading
          id="destacados-titulo"
          label="02 / Proyectos destacados"
          title="Soluciones en acción."
          className={styles.heading}
        />

        {/* La composición se invierte en los proyectos alternos. */}
        {projects.map((project, index) => (
          <article
            key={project.id}
            className={`${styles.project} ${index % 2 ? styles.alternate : ""}`}
            aria-labelledby={`proyecto-${project.id}`}
          >
            <div className={styles.meta}>
              <p className={styles.index}>
                Proyecto {String(index + 1).padStart(2, "0")}
              </p>
              <h3 id={`proyecto-${project.id}`} className={styles.name}>
                {project.name}
              </h3>
              <p className={styles.type}>{project.type}</p>
              <p className={styles.description}>{project.description}</p>
              <ul className={styles.features}>
                {project.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </div>

            <Shot
              image={project.images.main}
              sizes="(min-width: 1024px) 60vw, 100vw"
              className={styles.main}
            />
            <Shot
              image={project.images.secondary}
              sizes="(min-width: 1024px) 45vw, (min-width: 768px) 70vw, 100vw"
              className={styles.secondary}
            />
            <Shot
              image={project.images.mobile}
              sizes="(min-width: 768px) 15vw, 45vw"
              className={styles.mobile}
            />
          </article>
        ))}
      </Container>
    </Section>
  );
}
