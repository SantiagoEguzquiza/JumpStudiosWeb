# Sistema de diseño — Jump Studios

**Proyecto:** JumpStudiosWeb
**Versión del documento:** 1.1
**Fecha:** 28/11/2026
**Etapa:** Sprint 2
**Estado:** Base para la primera implementación. Sujeto a rediseño iterativo.

## 1. Objetivo

Definir los valores visuales y las reglas de uso que se
implementarán en src/styles/tokens.css y en los componentes
(ver docs/04-architecture.md, sección 8).

La dirección artística se describe en docs/07-art-direction.md.

## 2. Identidad cromática

| Color | HEX |
|---|---|
| Jump Midnight | #18222B |
| Jump Green | #02BF60 |
| Jump White | #FFFFFF |
| Jump Black | #000000 |

Proporciones orientativas del manual de identidad:

- 60% Midnight.
- 25% White.
- 10% Green.
- 5% Black.

Estas proporciones son orientativas. Se mantiene el tema
híbrido (sección 3), aunque el contenido principal en contexto
claro modifique el reparto entre Midnight y White.

### 2.1. Contraste

Relaciones de contraste calculadas según WCAG 2.2:

| Combinación | Contraste | Uso |
|---|---|---|
| White sobre Midnight | 16,12:1 | Texto |
| Midnight sobre White | 16,12:1 | Texto sobre fondos blancos (fuera de la web) |
| Green sobre Midnight | 6,62:1 | Acento y texto |
| Midnight sobre Green | 6,62:1 | Texto de botones verdes |
| Black sobre Green | 8,62:1 | Texto de botones verdes |
| White sobre Green | 2,44:1 | No permitido |
| Green sobre White | 2,44:1 | No permitido para texto ni indicadores |

Reglas derivadas:

- Utilizar texto oscuro (Midnight o Black) sobre botones verdes.
  Evitar texto blanco sobre verde.
- En fondos blancos, textos y enlaces se mostrarán en Midnight.
  El verde no se utilizará como color de texto, de enlaces ni
  como único indicador de foco o estado, porque no alcanza
  3:1 sobre blanco.
- En fondos blancos, el indicador de foco será Midnight.
  En fondos Midnight, será Green (6,62:1) o White (16,12:1).
  En la web, todo sobre Midnight, se implementa con
  --color-focus: Green.
- Sobre fondo blanco, un botón verde tiene un contraste de
  borde de 2,44:1; si el relleno es necesario para identificar
  el control, se añadirá un borde de 1 px con contraste
  suficiente. En la web (sobre Midnight) --color-accent-border
  es Green.

## 3. Color

Toda la web usa un solo contexto, oscuro, sobre Jump Midnight
(#18222B): decisión del responsable del 02/12/2026, que
sustituye al tema híbrido (secciones de contenido en contexto
claro). No hay temas ni contextos alternativos: los tokens se
definen una sola vez en :root.

- Todas las secciones, el Header y el Footer usan --color-bg
  (Midnight).
- Las tarjetas usan también --color-bg y se distinguen con un
  borde de 1 px (--color-border). No hay superficies más claras,
  otros azules, grises ni blanco como fondo.
- Excepción: el plano de Software a medida y el fondo de
  Servicios llevan vidrio y brillos verdes derivados de Green
  (docs/07-art-direction.md, sección 6.3; sección 6.6).
- Excepción: las tarjetas de Destacados llevan sobre Midnight un
  brillo con el color de marca de cada cliente y maquetas de
  dispositivo (docs/07-art-direction.md, sección 6.2).
- Las secciones se separan con un borde de 1 px
  (--color-border) además del espaciado (sección 5.2).

### 3.1. Variables semánticas

Los componentes utilizarán únicamente variables semánticas,
nunca valores HEX directos.

| Variable | Finalidad | Valor |
|---|---|---|
| --color-bg | Fondo de secciones, tarjetas y superficies | Midnight |
| --color-text | Texto principal | White |
| --color-text-muted | Texto secundario | White al 72 % |
| --color-accent | Acento y acción principal | Green |
| --color-on-accent | Texto sobre acento | Midnight |
| --color-border | Bordes de 1 px | White al 16 % |
| --color-grid | Líneas de grilla visibles | White al 8 % |
| --color-accent-border | Borde de controles con relleno de acento | Green |
| --color-focus | Indicador de foco (:focus-visible) | Green |

Los valores con transparencia derivan de la paleta oficial.
Los bordes de controles interactivos (por ejemplo, campos de
formulario) requieren un contraste mínimo de 3:1; en esos
casos se utilizará --color-text o un valor validado.

### 3.2. Contraste

Pares medidos sobre Midnight (WCAG 2.2):

| Par | Contraste |
|---|---|
| Texto (White) | 16,12:1 |
| Texto secundario (White al 72 %) | 8,93:1 |
| Acento (Green) como texto | 6,62:1 |
| Botón primario (Midnight sobre Green) | 6,62:1 |
| Botón secundario (White sobre su fondo, White al 8 % sobre Midnight) | 12,72:1 |
| Borde del botón secundario (White al 34 %) | 3,08:1 |
| Índice de etapa pendiente en «Cómo trabajamos» (Green al 80 %) | 4,71:1 |
| Borde decorativo (White al 16 %) | 1,66:1 |

Todo el texto supera AA (4,5:1). Los bordes al 16 % son
separadores decorativos; los controles se identifican por su
texto. El borde del botón secundario es el contorno del
control y supera 3:1: al 32 % de la referencia daba 2,88:1,
por eso se subió al 34 %.

## 4. Tipografía

### 4.1. Familias

- Principal: Lato. Pesos 400, 700 y 900.
- Complementaria: IBM Plex Mono, peso 400 (valor inicial,
  sujeto a validación) para etiquetas técnicas, numeraciones
  y diagramas. No se utilizará en párrafos.

Ambas fuentes se distribuyen bajo la licencia SIL Open Font
License 1.1. Se cargan con next/font/local desde archivos
WOFF2 locales (subconjunto latin, que incluye los caracteres
del español) ubicados en public/assets/fonts, junto con sus
licencias. La compilación no requiere acceso a internet.

### 4.2. Escala

| Estilo | Escritorio | Móvil | Valor fluido propuesto |
|---|---|---|---|
| H1 | 80 px | 42 px | clamp(2.625rem, 1.789rem + 3.568vw, 5rem) |
| H2 | 48 px | 32 px | clamp(2rem, 1.648rem + 1.502vw, 3rem) |
| H3 | 28 px | 24 px | clamp(1.5rem, 1.412rem + 0.3756vw, 1.75rem) |
| Introducción | 20 px | 18 px | clamp(1.125rem, 1.081rem + 0.1878vw, 1.25rem) |
| Párrafos | 16 px | 16 px | 1rem |
| Botones | 16 px | 16 px | 1rem |
| Etiquetas técnicas | 12 px | 12 px | 0.75rem |

Los valores fluidos interpolan entre un viewport de 375 px
y 1440 px, con una base de 16 px. Se expresan en rem para
respetar el tamaño de texto configurado por el usuario.

Valores iniciales, sujetos a validación visual:

| Propiedad | Valor |
|---|---|
| Interlineado de títulos | 1.1 |
| Interlineado de párrafos | 1.5 |
| Espaciado entre letras de etiquetas técnicas | 0.08em |

Las etiquetas técnicas se usan en diagramas y listas. Los
títulos del Hero, de las secciones y de las tarjetas no llevan
numeración ni una etiqueta encima (eyebrow): decisión del
responsable del 01/12/2026. Desde el rediseño de Servicios
(02/12/2026) tampoco se muestra el tipo de servicio («Servicio
principal», «Servicio complementario»), que queda solo en
content/services.ts. SectionHeading solo recibe título e
introducción.

## 5. Grilla y espaciado

### 5.1. Grilla

Valores iniciales, sujetos a validación durante la
implementación:

| Dispositivo | Viewport | Columnas | Margen lateral |
|---|---|---|---|
| Móvil | Menor a 768 px | 4 | 20 px |
| Tablet | 768–1023 px | 8 | 32 px |
| Escritorio | 1024 px o más | 12 | 64 px |

- Breakpoints: 768 y 1024 px.
- Ancho máximo de contenido: 1440 px.
- Separación entre columnas: 24 px, adaptable.

La grilla se utilizará para generar composiciones variadas y
asimétricas, evitando una sucesión monótona de tarjetas.

### 5.2. Separación entre secciones

| Dispositivo | Separación |
|---|---|
| Móvil | 64 px |
| Tablet | 96 px |
| Escritorio | 96–144 px |

Valor fluido propuesto para escritorio (de 1024 a 1440 px):
clamp(6rem, -1.385rem + 11.54vw, 9rem).

Valores iniciales, sujetos a validación durante la
implementación.

Con un solo contexto todas las secciones comparten el fondo:
entre dos secciones consecutivas hay además un borde superior
de 1 px (--color-border), definido en el componente Section.

### 5.3. Escala de espaciado

4, 8, 12, 16, 24, 32, 48, 64, 96 y 128 px.

No se utilizarán valores fuera de la escala sin una
justificación.

## 6. Componentes

### 6.1. Criterios generales

- Bordes de 1 px.
- Radios de esquina de 0 a 4 px, salvo botones y controles en
  forma de píldora (--radius-pill, sección 6.5).
- Botones de 48 a 60 px de altura (sección 6.5).
- Sin sombras, salvo necesidad funcional y la luz del botón
  primario (sección 6.5).
- Navegación completa mediante teclado.
- Contraste adecuado según WCAG 2.2 nivel AA.

### 6.2. Estados

Todos los componentes interactivos definirán:

| Estado | Criterio |
|---|---|
| Default | Estado de reposo |
| Hover | Cambio visible de borde, fondo o icono |
| Focus | Indicador visible con contraste mínimo de 3:1 (:focus-visible) |
| Active | Respuesta inmediata a la pulsación |
| Disabled | Apariencia atenuada y atributo disabled o aria-disabled |

El hover no será la única forma de acceder a información o
acciones; existirá un equivalente táctil y de teclado.

### 6.3. Iconografía

- Estilo lineal y consistente.
- Tamaños: 16, 20, 24 y 32 px.
- Un único conjunto o estilo de iconos en todo el sitio.

Conjunto propuesto: Lucide (valor inicial, sujeto a
validación). No se instalará ninguna dependencia todavía; la
forma de incorporarlo se decidirá durante la implementación.

### 6.4. Enlaces

- Los enlaces de texto se subrayan con el color del texto de
  su contexto (--color-text o el color heredado), nunca en
  verde, porque el verde no alcanza 3:1 sobre blanco.
- Al pasar el puntero, el subrayado aumenta de 1 a 2 px.
- Un enlace con apariencia de botón deshabilitado no tiene
  href, no recibe foco y se marca con aria-disabled.

### 6.5. Botones

Forma de píldora, tomada de la referencia Profitize a pedido
del responsable (02/12/2026). Componentes:
src/components/ui/Button/Button.tsx y MagneticButton.tsx.

- Radio --radius-pill (999 px), alto fijo --h y relleno
  lateral de --h / 2 − 2 px; texto en una línea, interletrado
  de −0,01 em.
- Peso 700 (Lato Bold): la referencia usa 500, que Lato no
  tiene cargado; el responsable dejó la elección abierta y el
  bold ya se carga.
- Tamaños mayores que los de la referencia, a pedido del
  responsable (02/12/2026).
- Tamaños (prop `size`):

| Tamaño | Alto | Texto | Uso |
|---|---|---|---|
| sm | 48 px | 15 px | CTA del Header |
| md | 56 px | 16 px | Acciones del Hero |
| lg (por defecto) | 60 px | 17 px (--font-size-button) | Resto |

- Acciones del Hero en móvil (menos de 768 px): en una fila,
  cada una en media columna (grid con `grid-auto-flow: column`
  y `grid-auto-columns: 1fr`, separación de 12 px) y relleno
  lateral de 10 px (variable --button-pad) para que el texto
  entre en una línea; el botón magnético ocupa toda su
  celda. Comprobado de 320 a 390 px: a 320 px «Iniciar
  proyecto» entraba con 0,5 px de margen a 16 px, así que
  por debajo de 360 px el texto baja a 15 px. Desde 768 px vuelven
  a su ancho natural, centradas.
- Primario: fondo --color-accent y texto --color-on-accent,
  con un filo de luz arriba (sombra interior de 1 px, White
  al 50 %) y una sombra difusa verde debajo (Green al 35 %);
  en hover la sombra baja y llega al 50 %. Desplazamiento,
  desenfoque y extensión son proporcionales al alto
  (0,19/0,58/−0,23 × --h en reposo; 0,27/0,69/−0,23 en hover).
- Secundario: fondo White al 8 % y borde White al 34 %; en
  hover, 13 % y 48 %. Sin desenfoque de fondo.
- Deshabilitado: sin fondo ni sombra, borde --color-border y
  texto --color-text-muted.
- Foco: el contorno global de 2 px sigue el radio de la
  píldora; en el botón magnético lo dibuja el enlace, que
  tiene el mismo radio.
- Pulsación y transiciones: docs/06-motion.md, sección 5.
- El botón del menú móvil y las vistas del plano de
  Servicios (sección 6.6) usan el mismo radio; «Pausar» de «Cómo
  trabajamos» es un control de texto sin contorno y no
  cambia.

### 6.6. Servicios

Rediseño a partir del boceto del responsable (02/12/2026).
Componentes: src/components/sections/Services/.

- La sección lleva solo su título, sin introducción
  (decisión del responsable del 02/12/2026), a 48 px del
  bloque destacado.
- Debajo del título de la sección, Software a medida es el
  bloque destacado: en escritorio (desde 1024 px), texto en el
  45 % y el plano de arquitectura en el resto; en móvil y
  tableta, el texto primero y el plano debajo a todo el ancho,
  con las vistas al pie.
- Título en dos líneas al tamaño del h2: «Software a medida»
  en --color-text y «para tu negocio» en --color-accent
  (6,62:1). Descripción a tamaño de introducción y
  capacidades con un círculo de verificación verde (SVG
  propio, 24 px).
- Acciones en tamaño md: «Hablemos del proyecto» con flecha
  (#contacto) y «Ver casos de uso» (#destacados). Apiladas a
  todo el ancho por debajo de 480 px, donde no entran en una
  fila; en fila desde 480 px.
- Vistas del plano (Planta, Isométrica, Explosionada): píldoras
  de 44 px en la fuente del cuerpo (14 px, negrita), borde White
  al 34 %; la activa, texto White, borde Green y brillo verde.
- Resto de servicios (Desarrollo web, Aplicaciones móviles y
  Consultoría tecnológica): grilla compacta de tres columnas en
  escritorio con título, capacidades y su diagrama al pie; en
  tableta, una fila por servicio con el diagrama a la derecha;
  en móvil, sin diagrama.
- Fondo: dos brillos radiales verdes (Green al 13 % arriba a la
  derecha y al 9 % a la izquierda, a la altura del bloque).

## 7. Logotipo

- Utilizar los archivos SVG oficiales de public/assets/logos:

| Archivo | Contenido | Fondo |
| --- | --- | --- |
| jump-logo-blanco.svg | Símbolo Green y texto White | Oscuro (Midnight, Black) |
| jump-logo-negro.svg | Símbolo Green y texto Black | Claro (White) |
| jump-isologo-verde.svg | Símbolo Green | Oscuro preferentemente |

- El símbolo Green sobre White alcanza 2,4:1. Mientras no se
  disponga del manual de identidad, el isologo independiente
  se usa preferentemente sobre fondos oscuros.
- Los PNG de la misma carpeta son copias rasterizadas; en la
  web se prefieren los SVG.
- Ancho mínimo orientativo del logotipo horizontal: 160 px.
- Tamaño mínimo del símbolo independiente: 24 px.
- Área de protección: 1/10 de la altura del logotipo.
- Utilizar la variante correspondiente a cada fondo.
- No reconstruir, deformar ni agregar efectos.

## 8. Pendientes

- Incorporar el manual de identidad (no existe en el
  repositorio) y confirmar con él el uso del isologo sobre
  fondos claros.
- Validar breakpoints, márgenes, separaciones, IBM Plex Mono
  y Lucide durante la implementación.
