# Dirección artística — Jump Studios

**Proyecto:** JumpStudiosWeb
**Versión del documento:** 1.0
**Fecha:** 27/11/2026
**Etapa:** Sprint 1
**Estado:** Concepto aprobado. Aplicación sujeta a rediseño iterativo.

## 1. Objetivo

Definir el lenguaje visual de la landing page de Jump Studios
y los criterios que guiarán las decisiones de diseño durante
la primera implementación y el rediseño posterior.

Este documento se complementa con:

- docs/05-design-system.md: valores concretos (color,
  tipografía, grilla, componentes).
- docs/06-motion.md: animaciones e interacciones.
- docs/08-structure.md: estructura de la landing.

## 2. Concepto

**Ingeniería y precisión.**

La web debe transmitir que Jump Studios diseña y construye
soluciones técnicas con rigor. La forma visual se apoya en
recursos propios de la ingeniería: grillas, medidas,
diagramas, numeraciones y etiquetas técnicas.

El concepto se traduce en una interfaz ordenada y exacta,
sin ornamentos que no comuniquen información.

## 3. Personalidad

- Tecnológica.
- Profesional.
- Seria.
- Diferenciada.

El tono visual debe ser sobrio y seguro. La diferenciación
se obtiene mediante la composición y la tipografía, no
mediante efectos decorativos.

## 4. Referencias visuales

- Vercel.
- Railway.
- Resend.
- Evil Martians.

Las referencias se utilizan para analizar criterios
(jerarquía tipográfica, uso de grillas, densidad de
información, diagramas técnicos, sobriedad cromática).
No se copiarán sus composiciones, ilustraciones, recursos
gráficos ni identidad.

## 5. Recursos visuales

### 5.1. Composiciones asimétricas

Utilizar la grilla de 12 columnas para generar bloques de
distinto ancho y alineación. Evitar la repetición de
secciones con el mismo esquema (título centrado y fila de
elementos iguales).

### 5.2. Grillas arquitectónicas

La grilla puede hacerse visible mediante líneas de 1 px,
divisiones y marcas de medida, siempre que ayude a ordenar
el contenido. Su color se controla con la variable
--color-grid.

### 5.3. Diagramas técnicos personalizados

Diagramas propios en SVG que representen procesos, flujos
o arquitecturas (por ejemplo, la transformación de una
necesidad empresarial en una solución tecnológica).
Deben construirse para Jump Studios; no se utilizarán
ilustraciones genéricas ni bancos de recursos.

### 5.4. Tipografía protagonista

Los títulos en Lato de gran tamaño y peso alto son el
principal recurso expresivo. La fuente monoespaciada se
reserva para etiquetas técnicas, numeraciones y diagramas.

### 5.5. Imágenes

Priorizar capturas reales de los proyectos desarrollados
(Wis Barbers, Peninsula Constructora y, posteriormente,
Provider). Las capturas deben presentarse con un
tratamiento consistente y sin alterar su contenido.

## 6. Elementos a evitar

- Apariencia genérica de páginas generadas por IA.
- Degradados genéricos.
- Glassmorphism excesivo.
- Tarjetas repetitivas como recurso principal de maquetación.
- Elementos flotantes sin propósito.
- Fotografías de stock de programadores.
- Sombras decorativas.
- Iconografía mezclada de distintos estilos.

Cualquier excepción deberá justificarse con una decisión
de diseño documentada, según lo indicado en AGENTS.md.

### 6.1. Excepción: ilustración del Hero

Aprobada por el responsable (01/12/2026), acotada al Hero.

- Recurso: boceto propio en Canva (lienzo de 1366 × 768 px)
  con una mano que dibuja en una tableta, otra que sostiene un
  teléfono y un grupo central de iconos 3D (código, engranaje,
  base de datos, servidor, nube, gráfico, cubos).
- Se admiten en esta ilustración el acabado fotorrealista, el
  vidrio y el brillo verde, que la sección 6 evita, y no se
  aplica la sección 5.3 (diagramas SVG propios).
- Función: presentar en la primera pantalla el desarrollo web y
  de software (tableta, teléfono, infraestructura).
- Composición: la ilustración encabeza el Hero y el texto va
  debajo, en todos los tamaños. En escritorio todo cabe en la
  primera pantalla: el grupo central arriba, el título, la
  descripción y las acciones debajo, y las manos en las
  esquinas inferiores. El título queda por encima de las manos;
  la descripción y las acciones, entre ellas. En móvil las dos
  acciones van en una fila (docs/05-design-system.md,
  sección 6.5).
- Límites: la ilustración no lleva texto ni sostiene contenido;
  el texto del Hero no se superpone a ella. El resto del sitio
  sigue las reglas de este documento.
- Implementación: src/components/sections/Hero/HeroStage.tsx;
  animaciones en docs/06-motion.md, sección 12.9.

### 6.2. Excepción: tarjetas de Destacados

Aprobada por el responsable (02/12/2026), acotada a Destacados.

- Las tarjetas apiladas muestran cada proyecto en una maqueta de
  monitor y de teléfono (bisel negro y marco metálico derivado
  de White y Midnight) y llevan un brillo radial con el color de
  marca del cliente al 40 % sobre Midnight.
- Se admiten aquí las sombras de la tarjeta y del monitor, que
  dan la profundidad del apilado, y ese degradado radial, que la
  sección 6 evita.
- Los colores de marca se toman de las capturas de cada cliente
  (content/projects.ts) y solo se usan en ese brillo.
- Implementación y movimiento: docs/06-motion.md, sección 12.11.

### 6.3. Excepción: plano de Servicios

Aprobada por el responsable (02/12/2026) con su boceto,
acotada al bloque de Software a medida y al fondo de
Servicios.

- Composición: el texto a la izquierda y, a la derecha, un
  plano de arquitectura: piso de grilla verde con borde
  luminoso, cuatro módulos (Interfaz, API, Servicios, Datos)
  como tarjetas de vidrio con su icono, conectados a un núcleo
  de tres capas con el isologo oficial y una placa
  «Arquitectura del sistema · v1.0.0». Los módulos no se
  numeran.
- Se admiten aquí el vidrio, el brillo verde (borde del piso,
  capas inferiores del núcleo, tarjetas, vista activa) y los
  brillos radiales del fondo, que la sección 6 evita. Todos
  derivan de Green; no hay otros colores.
- Sigue siendo un diagrama propio en SVG y CSS 3D (sección
  5.3), sin imágenes; el isologo se usa sin modificar.
- Los demás servicios mantienen sus diagramas lineales.
- Implementación y movimiento: docs/06-motion.md, sección 12.2;
  diseño: docs/05-design-system.md, sección 6.6.

## 7. Identidad visual

Se respetará el manual de identidad visual de Jump Studios:

- Paleta oficial: Jump Midnight, Jump Green, Jump White y
  Jump Black.
- Logotipos oficiales en SVG, sin reconstrucciones,
  deformaciones ni efectos.

Los valores y reglas de uso se detallan en
docs/05-design-system.md.

## 8. Criterios de validación

Durante las pruebas y el rediseño se comprobará que:

- Cada recurso visual cumple una función (ordenar,
  explicar, jerarquizar o dirigir la acción).
- El desarrollo web y el software a medida tienen el
  mayor protagonismo.
- La página no puede confundirse con una plantilla genérica.
- La identidad se mantiene en escritorio y en móvil.

## 9. Pendientes

- Incorporar al repositorio el manual de identidad. Los
  logotipos oficiales en SVG ya están en public/assets/logos.
- Confirmar la autorización de uso de las capturas. Los PNG
  originales se conservan en design/screenshots y solo las
  copias WebP se sirven desde public/assets/images. La
  captura completa de Peninsula Constructora queda fuera de
  public/ y del control de versiones: muestra datos de
  contacto provisionales (000 000 000, RUT de ejemplo) y
  fotografías identificables del equipo.
- Definir el estilo concreto de los diagramas técnicos
  durante la primera implementación.
