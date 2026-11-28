import Header from "@/components/layout/Header/Header";
import Featured from "@/components/sections/Featured/Featured";
import Hardware from "@/components/sections/Hardware/Hardware";
import Hero from "@/components/sections/Hero/Hero";
import Services from "@/components/sections/Services/Services";
import Container from "@/components/ui/Container/Container";
import Section from "@/components/ui/Section/Section";
import SectionHeading from "@/components/ui/SectionHeading/SectionHeading";

// Secciones provisionales: solo existen para probar la navegación del
// Header. Se sustituirán por los componentes de src/components/sections.
const placeholders = [
  { id: "nosotros", title: "Nosotros", context: "light" },
  { id: "contacto", title: "Contacto", context: "dark" },
] as const;

export default function Home() {
  return (
    <>
      <Header />
      <main id="contenido">
        <Hero />
        <Services />
        <Featured />
        <Hardware />
        {placeholders.map(({ id, title, context }) => (
          <Section
            key={id}
            id={id}
            context={context}
            aria-labelledby={`${id}-titulo`}
          >
            <Container>
              <SectionHeading
                id={`${id}-titulo`}
                label="Sección provisional"
                title={title}
                intro="Pendiente de implementación."
              />
            </Container>
          </Section>
        ))}
      </main>
    </>
  );
}
