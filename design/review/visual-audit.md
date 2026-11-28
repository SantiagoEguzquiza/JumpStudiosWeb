# Auditoría visual — Jump Studios

**Sprint:** 2.5.1
**Fecha:** 28/11/2026
**Rama:** feature/visual-foundation (base 5b2eef4)
**Alcance:** auditoría estética, oportunidades de motion, evaluación
técnica, rendimiento de referencia y propuesta de rediseño. No se
modificó ningún componente ni estilo.

## 1. Método

- Documentación revisada: docs/04-architecture.md,
  docs/05-design-system.md, docs/06-motion.md,
  docs/07-art-direction.md y docs/08-structure.md.
- Inspección de la landing real en Firefox 161 (headless, WebDriver
  BiDi) a 390, 768, 1024, 1440 y 1920 px, con capturas de página
  completa y medición del DOM (posición y tamaño de cada sección,
  tamaños tipográficos y de diagramas).
- Capturas de referencia, solo locales y fuera del control de
  versiones porque incluyen capturas de clientes sin autorización de
  publicación:
  - design/review/complete-landing/landing-{320,390,768,1024,1440,1920}.png
  - design/review/complete-landing/{hardware,nosotros,contacto,footer}-*.png
  - design/review/services-projects/{servicios,destacados}-*.png
  - design/review/header-hero/*.png
- En las capturas de desarrollo aparece el indicador «N» de Next.js;
  no forma parte de la interfaz.

## 2. Diagnóstico general

La landing es correcta, accesible y coherente con los tokens, pero hoy
se lee como una **plantilla ordenada**, no como una pieza de
ingeniería. Funciona; no sorprende.

1. **Una sola plantilla de sección repetida.** Servicios, Destacados,
   Hardware y Nosotros abren igual: etiqueta mono de 12 px con línea
   inferior, título Lato Black e introducción gris
   (src/components/ui/SectionHeading). La línea mide 48rem y no se
   alinea con ninguna columna de la grilla: es una medida arbitraria
   que se repite cuatro veces.
2. **Listas con filete repetidas once veces.** El patrón «fila con
   borde superior de 1 px» aparece en capacidades de servicios,
   características de proyectos, capacidades de hardware, diferenciales
   y valores (11 declaraciones en los CSS Modules). Es ordenado, pero
   uniforma secciones que deberían tener carácter propio.
3. **Bloque claro de 6.000 px.** A 1440 px, el tramo blanco entre el
   Hero y Contacto mide 6.001 px de 8.019 (75 %); a 390 px, 7.780 de
   10.227 (76 %). El tema híbrido funciona como «oscuro – blanco
   continuo – oscuro», sin cambios de ritmo.
4. **El espacio negativo no está diseñado, solo acumulado.** El padding
   de sección vale 144 px a 1440 px; entre dos secciones claras
   consecutivas quedan 288 px vacíos sin ningún elemento que los
   justifique (Servicios → Destacados → Hardware → Nosotros).
5. **La ingeniería está a escala micro.** Grillas, cotas, numeraciones
   y diagramas existen, pero con trazos de 1 px y tamaños pequeños
   (diagrama de Software 416×208 px, Hardware 256×171 px,
   complementarios 192 px). A distancia de lectura se perciben como
   ilustraciones decorativas, no como el lenguaje principal.
6. **No escala por encima de 1440 px.** El contenedor se limita a
   1440 px y el h1 a 80 px; a 1920 px quedan 240 px de margen por lado
   y el diagrama del Hero mide lo mismo que a 1440 px (448×573 px). La
   página se ve más pequeña en pantallas grandes.
7. **Estática.** El único movimiento es la entrada del diagrama del
   Hero. Ninguna sección responde al scroll ni al puntero, salvo los
   bordes al pasar el cursor.
8. **Los CTA llevan a un callejón sin salida.** «Hablemos» e «Iniciar
   proyecto» apuntan a #contacto, que no ofrece ningún canal. Es un
   problema de producto antes que de diseño, pero condiciona el cierre.

Puntos fuertes que conviene conservar: paleta sobria con el verde
reservado, contrastes holgados (16,12:1 en textos principales; 6,4:1
mínimo en secundarios), ausencia de imágenes de stock, capturas reales,
tipografía Lato Black con presencia y una base técnica muy ligera
(sección 6).

## 3. Auditoría por sección

### 3.1. Header — src/components/layout/Header

- **Jerarquía:** el logotipo de 160 px pesa más que la navegación; es
  correcto por la norma de tamaño mínimo, pero deja la navegación como
  texto de 16 px sin tensión.
- **Estado:** no hay indicador de sección activa; el usuario no sabe
  dónde está en una página de 8.000–10.000 px.
- **Sticky:** opaco y siempre igual; no reacciona al scroll (podría
  compactarse o cambiar su borde al abandonar el Hero).
- **Coherencia:** el botón «Hablemos» compite con «Iniciar proyecto»
  del Hero; ambos llevan al mismo destino sin canales.

### 3.2. Hero — src/components/sections/Hero

- **Composición:** a 1440 px el texto ocupa 6 columnas y el diagrama
  448 px alineado a la derecha; entre ambos queda un vacío de unas dos
  columnas que no pertenece a ninguno (Hero.module.css, `.diagram`
  `max-width: 28rem`).
- **Tipografía:** el h1 de 80 px se parte en cuatro líneas
  («Ingeniería de / software. / Visión de / negocio.»). El corte no es
  intencional: depende del ancho de 6 columnas.
- **Escala:** etiqueta de 12 px y botones de 48 px frente a un título
  de 80 px; el salto es brusco y los botones se ven pequeños.
- **Diagrama:** es el elemento más original de la página, pero está
  subdimensionado, con trazos de 1 px al 16–72 % de opacidad y
  etiquetas de 12 px. No tiene relación espacial con el texto (no
  señala nada, no continúa la grilla hacia la izquierda).
- **Tablet (768 px):** el diagrama baja bajo el contenido y el Hero
  mide 1.212 px; el primer pantallazo es solo texto.
- **Móvil:** correcto; el diagrama (350×448 px) aparece después de los
  botones y alarga el Hero hasta 1.083 px.

### 3.3. Servicios — src/components/sections/Services

- **Apariencia de tarjetas:** Software (fondo Midnight) y Desarrollo
  web (borde) son dos cajas lado a lado con la misma estructura
  interna (meta, título, lista, diagrama). Es la composición que
  docs/07-art-direction.md pide evitar, aunque con proporciones 7/5.
- **Espacio desaprovechado:** en Software, el diagrama ocupa 416 px de
  ~760 px y deja vacía la mitad derecha del bloque protagonista.
- **Diagramas:** comunican la idea correcta (integración, estructura de
  interfaz, sincronización, planificación) pero sin rótulos ni escala
  suficiente; los complementarios miden 192 px y se pierden.
- **Ritmo:** la fila secundaria (móviles y consultoría) es la parte más
  editorial de la sección; el contraste con las dos cajas superiores es
  interesante pero no parece intencional.

### 3.4. Destacados — src/components/sections/Featured

- **Peso:** es la sección más larga (2.720 px a 1440 px; 3.133 px a
  390 px) y tres capturas por proyecto compiten entre sí.
- **Tratamiento:** capturas planas con borde gris sobre blanco. Las
  paletas de los clientes (beige y marrón de Wis Barbers, rojo de
  Peninsula) chocan con la identidad Midnight/Green porque no hay una
  superficie de presentación propia de Jump Studios.
- **Legibilidad:** las capturas secundarias de escritorio son
  ilegibles en móvil (350×219 px) y poco útiles en escritorio.
- **Artefactos de cliente:** el botón flotante de WhatsApp aparece en
  las capturas de Wis Barbers.
- **Composición:** la columna de datos de Wis Barbers deja un hueco de
  4 columnas bajo ella; la inversión en Peninsula está bien resuelta
  pero el patrón meta + 3 imágenes se repite.
- **Interacción:** ninguna; un portfolio de estudio digital debería
  demostrar oficio en cómo presenta el trabajo.

### 3.5. Hardware — src/components/sections/Hardware

- Cumple el protagonismo secundario, pero por ausencia: 606 px de alto
  con unos 290 px de padding, título a escala h3 y una ilustración de
  256 px que parece un icono grande.
- La doble línea (borde superior del bloque + línea de la etiqueta)
  resulta redundante.
- La ilustración de placa es la idea correcta; necesita escala o
  integrarse en la composición en lugar de flotar a la derecha.

### 3.6. Nosotros — src/components/sections/About

- Es la sección más lograda: título a escala h1, espacio negativo
  intencional y valores como tabla arquitectónica.
- Problemas: la columna «Cómo trabajamos» es débil (cuatro palabras en
  negrita de 16 px con filetes); el segundo párrafo, en gris y 16 px,
  pierde frente al primero; los valores son otra lista con filete.

### 3.7. Contacto — src/components/sections/Contact

- **Cierre sin acción:** sin canales confirmados, la sección termina en
  un párrafo. Visualmente completa, comercialmente vacía.
- **Tipografía:** a 1440 px el título queda en tres líneas con
  «construir» huérfana; a 1920 px se corta en dos líneas mejor
  equilibradas.
- **Diagrama:** la grilla con líneas convergentes flota arriba a la
  derecha, sin relación con el título; la continuidad con el Hero es
  temática, no compositiva.

### 3.8. Footer — src/components/layout/Footer

- Sobrio y correcto, pero vacío: navegación en una sola columna y gran
  zona libre a la derecha. No aporta un cierre memorable (por ejemplo,
  una gran firma tipográfica o el eslogan a escala).

## 4. Oportunidades de motion design

Criterios comunes: animar `transform`, `opacity`, `clip-path` y trazos
SVG; contenido visible sin JavaScript; estado final inmediato con
`prefers-reduced-motion` (docs/06-motion.md).

| # | Efecto | Elemento | Propósito | Implementación | Tecnología | Complejidad | Rendimiento | Móvil | Movimiento reducido |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Ensamblado de capas al hacer scroll | SystemDiagram (Hero) | Explicar la arquitectura interfaz–lógica–datos mientras se lee | Planos separados que se apilan y conexiones que se dibujan según el progreso del scroll | CSS scroll-driven (`animation-timeline: view()`), `stroke-dashoffset` | Media | Bajo (transform y trazos) | Ensamblado automático corto, sin vincularlo al scroll | Diagrama en estado final |
| 2 | Tipografía cinética del título | h1 del Hero y título de Contacto | Dar ritmo de entrada y conectar apertura y cierre | Revelado por líneas con máscara (`clip-path: inset`) y escalonado | CSS keyframes, `@starting-style` | Baja | Muy bajo | Igual, con menor desplazamiento | Texto visible sin animación |
| 3 | Revelado de capturas por máscara | Shot (Featured) | Presentar cada proyecto como una pieza, no como una imagen pegada | Máscara rectangular que se abre al entrar en el viewport, con leve escala de la imagen | CSS scroll-driven; IntersectionObserver como alternativa | Baja | Bajo | Máscara simple sin escala | Imagen visible |
| 4 | Portfolio con secuencia fija | Featured | Mostrar más con menos espacio: datos fijos y capturas que cambian | Columna de datos `sticky` y capturas que avanzan con el scroll | CSS `position: sticky` + scroll-driven | Media | Bajo–medio (imágenes grandes) | Secuencia vertical normal | Secuencia vertical normal |
| 5 | Diagramas de servicio activos | ServiceDiagram | Que cada diagrama explique su capacidad (flujo de datos, sincronización, fases) | Puntos que recorren las conexiones (`offset-path`) al entrar en el viewport o al pasar el puntero | SVG + CSS (`offset-path`), Web Animations API | Media | Bajo | Activación al entrar en el viewport | Estado final estático |
| 6 | Indicador de sección activa | Header | Orientación en una página de 8.000–10.000 px | IntersectionObserver marca el enlace activo; subrayado que se desplaza | IntersectionObserver (cliente) | Baja | Muy bajo | Igual en el menú | Cambio sin transición |
| 7 | Header compacto | Header | Ganar espacio al leer y marcar el paso del Hero al contenido | Reducción de altura y logo al superar el Hero | CSS scroll-driven sobre `scroll()` | Baja | Muy bajo | Igual | Cambio instantáneo |
| 8 | Transición cromática entre contextos | Hero → Servicios, Nosotros → Contacto | Romper el bloque blanco y narrar el paso entre temas | Bandas o planos que avanzan con el scroll entre secciones | CSS scroll-driven, `clip-path` | Media | Bajo | Simplificada | Corte directo |
| 9 | Paralaje controlado | Grillas y diagramas de fondo | Profundidad técnica sin distraer del texto | Desplazamiento de capas de grilla a distinta velocidad | CSS scroll-driven (`translate`) | Baja | Bajo si solo usa transform | Desactivado | Desactivado |
| 10 | Inclinación 3D del diagrama | SystemDiagram | Explorar el sistema como objeto | Rotación limitada con el puntero (`perspective`, `rotateX/Y`) | CSS 3D + pointer events (cliente) | Media | Bajo | Sin efecto (sin puntero) | Sin efecto |
| 11 | Microinteracciones de acción | Button, enlaces | Señalar dirección y estado | Flecha que avanza, subrayado que crece desde la izquierda | CSS transitions | Baja | Nulo | Estado `:active` | Sin transición |

Efectos descartados por ser solo decorativos: cursores personalizados,
partículas, scroll suavizado artificial (scroll hijacking) y contadores
numéricos (no hay cifras verificadas).

## 5. Evaluación técnica

### 5.1. Soporte nativo medido

En Firefox 161 se comprobó con `CSS.supports` y la API del navegador:
`animation-timeline: view()` y `scroll()`, View Transitions,
`@starting-style`, IntersectionObserver, Web Animations API,
`offset-path`, `clip-path: path()`, `mask-image`,
`transform-style: preserve-3d` y WebGL2 están disponibles. El soporte
en Chromium y Safari no se pudo comprobar en este entorno (no hay
navegadores instalados) y debe verificarse antes de depender de las
animaciones vinculadas al scroll; IntersectionObserver es la alternativa
segura.

### 5.2. Qué resuelve cada tecnología

| Necesidad | Primera opción | Biblioteca solo si… |
|---|---|---|
| Revelados, máscaras, paralaje, header compacto | CSS scroll-driven + IntersectionObserver | — |
| Diagramas SVG animados y recorridos | CSS + SVG (`offset-path`, `stroke-dashoffset`), Web Animations API | — |
| Secuencias fijadas con varias fases sincronizadas (efectos 1, 4 y 8 combinados) | CSS scroll-driven | Las líneas de tiempo se vuelven difíciles de coordinar o el soporte nativo no alcanza: GSAP + ScrollTrigger |
| Escena 3D con iluminación, cámara o geometría real | CSS 3D sobre SVG/DOM | El concepto C del Hero se aprueba y CSS 3D no basta: Three.js |

- **GSAP + ScrollTrigger:** solo si se aprueban secuencias fijadas
  complejas. Verificar su licencia vigente al incorporarlo.
- **Motion:** no se recomienda. Resuelve lo mismo que GSAP para este
  caso y obliga a convertir secciones en Client Components. No deben
  convivir Motion y GSAP.
- **Three.js:** solo para el concepto experimental C, cargado de forma
  diferida (`next/dynamic` sin SSR) y aislado en un único componente.

### 5.3. Arquitectura de componentes

- Hoy solo Header es Client Component. Las secciones deben seguir
  siendo Server Components.
- Revelados: un único componente cliente pequeño (por ejemplo, en
  src/components/ui) que observe los elementos `[data-reveal]` ya
  presentes en Services, Featured, Hardware, About y Contact y añada
  una clase o atributo; las secciones no cambian de tipo. Con CSS
  scroll-driven ni siquiera hace falta JavaScript.
- Interacción con puntero (efecto 10) o secuencias con estado: islas
  cliente que envuelven el SVG renderizado en servidor, sin mover el
  marcado del diagrama al cliente.
- Indicador de sección activa: dentro del Header, que ya es cliente.

## 6. Rendimiento de referencia

**Mediciones reales** sobre el build de producción (`next start`)
servido en local, Firefox 161 headless, sin limitación de red ni CPU.
Los tiempos son de red local y no representan una conexión real.

| Métrica | 390×844 | 1440×900 |
|---|---|---|
| TTFB | 4–13 ms | 4–17 ms |
| First Contentful Paint | 21–75 ms | 33–78 ms |
| LCP | 21–75 ms (título del Hero) | 33–78 ms (título del Hero) |
| `load` | 47–106 ms | 46–96 ms |
| Altura de página | 10.105 px | 7.958 px |
| Scroll programado de 6 s | 60 fps, p95 17,1 ms, 0 fotogramas > 50 ms | 59,8–60 fps, p95 17,1 ms, máx. 34,1 ms, 0 fotogramas > 50 ms |

Peso transferido en la primera carga (caché vacía):

| Recurso | Transferido | Descomprimido |
|---|---|---|
| HTML | 12,9 KB | — |
| JavaScript (6 archivos) | 143,5 KB | 475,4 KB |
| CSS (2 archivos) | 5,7 KB | 25,2 KB |
| Fuentes (4 WOFF2) | 85,0 KB | 83,8 KB |
| Logotipo precargado | 3,9 KB | 8,6 KB |
| Imágenes tras recorrer la página | 96,7 KB (390 px) / 148,5 KB (1440 px), 6 imágenes optimizadas por next/image | — |

**No medido:**

- **CLS:** Firefox no implementa la API `layout-shift`
  (`PerformanceObserver.supportedEntryTypes` no la incluye). Estimación
  estructural: las imágenes reservan su tamaño (proporciones medidas
  1,59–1,60 y 0,46 coherentes con los originales) y no se observaron
  desplazamientos en las capturas; el cambio de fuente (`display:
  swap`) puede producir un desplazamiento pequeño no cuantificado.
- **Móvil real:** sin dispositivo ni limitación de CPU disponibles. La
  fluidez medida corresponde a un equipo de escritorio.
- **Lighthouse / Chromium:** no instalados; no se instalaron.

Conclusión: la base es ligera (≈ 250 KB transferidos sin imágenes,
LCP de texto, sin trabajo de JavaScript durante el scroll). El presupuesto
para el motion debe proteger esto: efectos nativos primero y cualquier
biblioteca cargada solo donde se use.

## 7. Propuesta de rediseño

### 7.1. Prioridad alta — composición e identidad

1. **Hero a escala completa** (Hero.module.css, SystemDiagram):
   diagrama que ocupe la mitad derecha real, con la grilla extendida
   hasta el borde del viewport y trazos más visibles; h1 con corte de
   línea intencional; escala tipográfica y contenedor que crezcan hasta
   1920 px (tokens.css: `--font-size-h1`, `--content-max-width`).
2. **Encabezados de sección diferenciados** (SectionHeading): eliminar
   la línea de 48rem sin anclaje y definir variantes (numeración grande
   en Plex Mono, etiqueta vertical, título a escala h1 en Nosotros y
   Contacto) para que cada sección no empiece igual.
3. **Ritmo cromático** (Featured, Hardware, tokens de contexto): romper
   el bloque blanco de 6.000 px. Propuesta: Destacados sobre una
   superficie oscura propia de Jump Studios que enmarque las capturas y
   neutralice las paletas de los clientes; Hardware como banda técnica
   compacta.
4. **Espaciado por relación, no por acumulación** (Section, tokens):
   reducir el padding entre secciones del mismo contexto y usar
   divisiones de grilla visibles en lugar de 288 px vacíos.
5. **Servicios sin cajas gemelas** (Services.module.css): Software a
   medida como banda de ancho completo con su diagrama a gran escala y
   rotulado; Desarrollo web con composición distinta; diagramas
   complementarios al menos al doble de tamaño.
6. **Destacados como portfolio editorial** (Featured): una captura
   protagonista grande por proyecto y una móvil; capturas secundarias
   solo donde aporten; evaluar recortes de detalle (requiere
   confirmar que recortar no contradice docs/07-art-direction.md).
7. **Variedad en las listas**: reservar la fila con filete para los
   valores y resolver capacidades, características y diferenciales con
   otras estructuras (etiquetas técnicas, rótulos de diagrama, texto
   corrido).
8. **Cierre con acción** (Contact, Footer): diseñar desde ya la
   disposición de los canales para cuando se confirmen y dar al Footer
   una firma tipográfica de cierre.

### 7.2. Prioridad media — efectos y experiencia

- Revelados por máscara de capturas y bloques (efectos 3 y 11).
- Diagramas de servicio activos (efecto 5).
- Indicador de sección activa y Header compacto (efectos 6 y 7).
- Tipografía cinética en Hero y Contacto (efecto 2).
- Etiquetas mono de 13–14 px en pantallas grandes para mejorar la
  lectura.

### 7.3. Experimental — requiere prototipo y medición

- Portfolio con secuencia fija (efecto 4).
- Transiciones cromáticas entre contextos (efecto 8).
- Inclinación 3D del diagrama con el puntero (efecto 10).
- Concepto C del Hero con Three.js.
- View Transitions para una futura vista ampliada de proyectos.

### 7.4. Conceptos para la animación protagonista del Hero

**A. Ensamblado del sistema.** El diagrama isométrico actual,
ampliado, aparece explosionado. Al hacer scroll durante ~1,5 alturas
de pantalla, las capas Datos, Lógica e Interfaz se apilan, las
conexiones se dibujan de abajo arriba y cada capa se ilumina en verde
al acoplarse. Termina en un estado estable antes de Servicios.
Tecnología: SVG + CSS scroll-driven; IntersectionObserver como
alternativa. Complejidad media. Móvil: ensamblado automático de 1 s.
Movimiento reducido: estado final.

**B. De la necesidad a la solución.** Materializa el concepto de
docs/06-motion.md: un nodo «necesidad» a la izquierda del título y un
nodo «solución» en el diagrama; un trazo recorre la grilla uniendo
ambos mientras el título se revela por líneas con máscara y el verde
de «Visión de negocio.» se enciende al final del recorrido. Tecnología:
CSS + SVG (`offset-path`, `stroke-dashoffset`), Web Animations API.
Complejidad baja–media. Móvil: trazo vertical bajo el título.
Movimiento reducido: trazo completo y texto visible.

**C. Plano técnico explorable.** El sistema se presenta como un objeto
3D sobre una grilla en perspectiva: el puntero inclina la escena,
las capas se separan al acercarse y muestran sus etiquetas. Primera
versión con CSS 3D (`preserve-3d`); Three.js solo si se necesitan luz
o geometría reales, cargado de forma diferida. Complejidad alta;
impacto en rendimiento medio–alto con Three.js. Móvil: versión
isométrica estática o con ensamblado automático. Movimiento reducido:
escena estática.

Recomendación: prototipar A y B con tecnología nativa y medir; dejar C
como experimento separado.

## 8. Bloqueos que afectan al rediseño

- Canales oficiales de contacto sin confirmar: Contacto y todos los
  CTA carecen de destino útil.
- Autorización de publicación de las capturas de clientes pendiente.
- Manual de identidad no incorporado: limita decisiones sobre el uso
  del isologo, márgenes de protección y superficies.
- Sección de metodología pendiente de aprobación.
