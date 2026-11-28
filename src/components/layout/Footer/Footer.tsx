import Image from "next/image";
import Container from "@/components/ui/Container/Container";
import { contactChannels } from "../../../../content/contact";
import styles from "./Footer.module.css";

const links = [
  { href: "#servicios", label: "Servicios" },
  { href: "#destacados", label: "Destacados" },
  { href: "#hardware", label: "Hardware" },
  { href: "#nosotros", label: "Nosotros" },
  { href: "#contacto", label: "Contacto" },
];

export default function Footer() {
  return (
    <footer className={styles.footer} data-context="dark">
      <Container grid className={styles.layout}>
        <div className={styles.brand}>
          <a href="#inicio" aria-label="Jump Studios, inicio">
            <Image
              src="/assets/logos/jump-logo-blanco.svg"
              alt=""
              width={1372}
              height={508}
              className={styles.logo}
            />
          </a>
          <p className={styles.slogan}>
            Ingeniería de software. Visión de negocio.
          </p>
        </div>

        <nav className={styles.nav} aria-label="Secciones">
          <ul className={styles.list}>
            {links.map(({ href, label }) => (
              <li key={href}>
                <a href={href}>{label}</a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Solo canales confirmados en content/contact.ts. */}
        {contactChannels.length > 0 && (
          <ul className={`${styles.list} ${styles.channels}`}>
            {contactChannels.map(({ label, value, href }) => (
              <li key={href}>
                <a href={href} aria-label={`${label}: ${value}`}>
                  {value}
                </a>
              </li>
            ))}
          </ul>
        )}

        <p className={styles.legal}>
          <span>© {new Date().getFullYear()} Jump Studios</span>
          <span>Uruguay</span>
        </p>
      </Container>
    </footer>
  );
}
