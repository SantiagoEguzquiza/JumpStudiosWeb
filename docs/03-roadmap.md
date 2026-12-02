# Roadmap y seguimiento — Jump Studios

**Proyecto:** JumpStudiosWeb
**Versión del documento:** 1.3
**Fecha:** 28/11/2026
**Etapa:** Sprint 2 en curso

## 1. Flujo acordado

1. Documentación.
2. Primera implementación funcional.
3. Pruebas en escritorio y móvil.
4. Rediseño iterativo.
5. Validación final.

El alcance se actualizó: el wireframe definitivo queda
descartado en esta etapa. La estructura se validará
probando la web.

## 2. Sprint 1 — Planificación y definición técnica

**Estado:** completado. La documentación técnica
(desarrollador B) y la documentación de diseño
(desarrollador A) se integran en main mediante Pull Request.

| Documento | Estado |
|---|---|
| docs/01-brief.md | Extracto provisional; falta el dossier original |
| docs/02-requirements.md | Integrado. Mantenimiento a cargo del desarrollador A; autoría original sin confirmar |
| docs/03-roadmap.md | Vigente |
| docs/04-architecture.md | Integrado. Stack tecnológico aprobado; resto de la propuesta pendiente de aprobación |
| docs/05-design-system.md | Base para la primera implementación |
| docs/06-motion.md | Base para la primera implementación |
| docs/07-art-direction.md | Concepto aprobado |
| docs/08-structure.md | Estructura conceptual aprobada |

## 3. Sprint 2 — Primera implementación funcional

**Estado:** primera estructura de la landing completada;
comienza la auditoría visual previa al rediseño (sección 3.5).

Alcance: implementar una versión web funcional con el tema
híbrido, según la estructura y el sistema de diseño
documentados, para su posterior prueba en escritorio y móvil.

### 3.1. Infraestructura técnica (desarrollador B)

**Estado:** integrada en main.

- Base de Next.js integrada mediante el Pull Request #6.
- feature/technical-foundation (b60a42c) integrada mediante
  el Pull Request #7 (merge 330827d).
- Scripts `typecheck` (`next typegen && tsc --noEmit`) y
  `check` (lint, typecheck y format:check).
- GitHub Actions (.github/workflows/ci.yml) en Pull Requests
  y pushes a main: npm ci, lint, typecheck, format:check y
  build. Ejecuciones correctas para el Pull Request #7
  (b60a42c) y el push a main (330827d), consultadas en la API
  pública de GitHub. Las ramas del desarrollador A todavía no
  se ejecutaron en CI porque no se publicaron.

### 3.2. Implementación visual (desarrollador A)

Rama feature/visual-foundation, sincronizada con main y sin
publicar. Comprobado localmente con `npm run check` y
`npm run build`.

| Tarea | Estado | Commits |
|---|---|---|
| Fundación visual: tokens, componentes base y fuentes locales | Completada | 2e2708f, 13cf215 |
| Logotipos oficiales en SVG | Incorporados | 6c9560c |
| Capturas de Wis Barbers y Peninsula Constructora | Incorporadas en WebP; publicación pendiente de autorización | 46f2917, b88d227 |
| Header y Hero | Primera versión funcional completada; sujeta a rediseño | c41508c |
| Servicios | Primera versión funcional completada; sujeta a rediseño | c052dc7 |
| Destacados (Wis Barbers y Peninsula Constructora) | Primera versión funcional completada; capturas solo para revisión local | 5f041a5 |
| Hardware y soluciones complementarias | Primera versión funcional completada; sujeta a rediseño | f6910d2 |
| Nosotros | Primera versión funcional completada; sujeta a rediseño | 43b4f8d |
| Contacto y Footer | Primera versión visual completada; integración de canales pendiente | c387090 |

La primera versión de la estructura completa de la landing
(Header, Hero, Servicios, Destacados, Hardware, Nosotros,
Contacto y Footer) está implementada y no quedan secciones
provisionales.

La integración de contacto no está completada: no hay canales
oficiales confirmados. content/contact.ts está vacío, por lo
que Contacto y Footer no muestran correos, teléfonos, WhatsApp
ni redes sociales, y no existe formulario. Un aviso de
integración pendiente se muestra solo en desarrollo.

### 3.3. Pendiente

- Integración de los canales oficiales de contacto en
  content/contact.ts, una vez confirmados y autorizados.
- Motion design avanzado (docs/06-motion.md): revelados al
  hacer scroll, revelado progresivo de capturas, transiciones
  entre secciones e interacciones gráficas. Las secciones solo
  incluyen transiciones básicas y marcan con `data-reveal` los
  elementos preparados para esos efectos.
- Sección de metodología: pendiente de aprobación
  (docs/08-structure.md, sección 5).
- Selector de temas.
- Rediseño iterativo tras las pruebas en escritorio y móvil.
- Autorización de publicación de las capturas: hasta
  obtenerla, Destacados solo se revisa en local.
- Ilustración del Hero a 2x: volver a exportar desde Canva las
  tres capas (mano-izq, mano-der, centro) a 2732×1536 con fondo
  transparente y recortarlas con los bbox ×2. Las actuales salen
  de un lienzo de 1366×768 y se ven blandas en pantallas retina
  (docs/06-motion.md, sección 12.9).

### 3.4. Deuda técnica

- Migración a ESLint 10: bloqueada porque los plugins de
  eslint-config-next 16.4.6 no admiten ESLint 10 en sus peer
  dependencies. Se mantiene ESLint 9.39.5.

### 3.5. Auditoría visual y laboratorio de motion (Sprint 2.5)

**Auditoría visual (2.5.1):** completada y revisada. El
diagnóstico se aceptó: la landing funciona, pero presenta
monotonía, diagramas pequeños, composiciones repetitivas e
identidad insuficientemente diferenciada. Informe en
design/review/visual-audit.md (bff819d).

**Laboratorio de motion (2.5.2):** completado como laboratorio.

- Ruta de desarrollo /motion-lab con los conceptos A, B y C y
  cinco microinteracciones. En producción devuelve 404.
- Solo tecnología nativa; no se instaló ninguna dependencia.

**Validación y refinamiento (2.5.3):** en curso.

- Evaluación del responsable: C, el más impresionante; B, el
  más adecuado. Selección provisional: B2 para el Hero, C para
  Servicios y A como recurso secundario.
- Variante B2 (Hero) con modalidad automática y por scroll, y
  variante C2 con optimizaciones medidas por separado.
- Validación en Firefox sobre un build de producción aislado:
  rendimiento, ejecución prolongada, limpieza al desmontar,
  pestaña oculta, movimiento reducido, contenido sin
  JavaScript y teclado (docs/06-motion.md, sección 11).
- Pendiente: pruebas en Chromium (no instalado), Safari (sin
  entorno compatible) y móviles reales.

### 3.6. Integración de motion en la landing

**Estado:** integrada en main (PR #9).

- B2 integrado en el Hero (modalidad automática, leyenda de
  etapas y control de pausa) en sustitución de SystemDiagram.
- C2 integrado en Software a medida, dentro de Servicios, con
  la tarjeta a todo el ancho y el plano limitado a 40rem.
- Validación en Firefox sobre el build de producción: 6 anchos,
  rendimiento, ejecución prolongada, teclado, movimiento
  reducido y contenido sin JavaScript (docs/06-motion.md,
  sección 12).
- Botón magnético en «Iniciar proyecto» (rama
  feature/magnetic-cta; docs/06-motion.md, sección 12.7).
- /motion-lab se conserva hasta que se apruebe su eliminación.
- Pendiente: Chromium, Safari y móviles reales antes de
  publicar.

## 4. Decisiones del cierre del Sprint 1

- Numeración aceptada: docs/07-art-direction.md y
  docs/08-structure.md.
- Las proporciones cromáticas del manual son orientativas.
  Se mantiene el tema híbrido. Sustituido el 02/12/2026 por un
  solo contexto oscuro sobre Midnight
  (docs/05-design-system.md, sección 3).
- En fondos blancos, textos y enlaces en Midnight. Controles e
  indicadores de foco con contraste adecuado.
- Nombres oficiales de los proyectos: Wis Barbers y
  Peninsula Constructora.
- Provider se incorporará posteriormente.
- No se instalará Motion sin una necesidad técnica justificada.
- La sección de metodología permanece pendiente de evaluación
  durante el rediseño.
- Valores iniciales del sistema de diseño, sujetos a validación:
  IBM Plex Mono, Lucide (sin instalar), breakpoints de 768 y
  1024 px, margen de tablet de 32 px y separación entre
  secciones de 64 px (móvil) y 96 px (tablet).

## 5. Inconsistencias resueltas

- docs/04-architecture.md y docs/02-requirements.md utilizan
  los nombres oficiales Wis Barbers y Peninsula Constructora.
- Las referencias de docs/05-design-system.md,
  docs/06-motion.md y docs/08-structure.md a secciones de
  docs/04-architecture.md quedan resueltas con su integración.

## 6. Bloqueos y decisiones pendientes

- Decisiones pendientes de docs/04-architecture.md (sección 20).
- Manual de identidad: no incorporado.
- Dossier corporativo original: no incorporado.
- Canales y datos de contacto.
- Autorización de publicación de las capturas. La captura
  completa de Peninsula Constructora queda excluida
  (docs/07-art-direction.md, sección 9).
- Material aprobado de Provider.
