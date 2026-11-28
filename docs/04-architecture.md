
# Arquitectura y propuesta tecnológica — Jump Studios

**Proyecto:** JumpStudiosWeb
**Versión del documento:** 1.1
**Fecha:** 28/11/2026
**Etapa:** Sprint 2 — Etapa 2
**Estado:** Stack tecnológico aprobado e implementado. Resto de la propuesta pendiente de aprobación

## 1. Objetivo

Definir las tecnologías, la arquitectura, la organización del
código y los criterios técnicos que se utilizarán durante el
desarrollo de la landing page de Jump Studios.

La solución deberá priorizar:

- Identidad visual propia.
- Rendimiento y velocidad de carga.
- Posicionamiento en motores de búsqueda.
- Adaptabilidad a diferentes dispositivos.
- Transiciones y animaciones personalizadas.
- Facilidad de mantenimiento.
- Escalabilidad.
- Desarrollo colaborativo.

## 2. Alcance

El proyecto consiste en una landing page corporativa orientada
principalmente a presentar los servicios de desarrollo web
y software a medida de Jump Studios.

También incluirá una sección secundaria dedicada a los
servicios relacionados con hardware.

La sección de proyectos se denominará "Destacados" e incluirá
inicialmente los siguientes trabajos:

- Wis Barbers.
- Peninsula Constructora.
- Provider, cuando esté disponible.

La primera versión no requerirá autenticación, base de datos,
panel de administración ni un backend independiente.

## 3. Evaluación tecnológica

Se consideraron las siguientes alternativas:

### 3.1. HTML, CSS y JavaScript

Permite desarrollar una landing ligera con pocas dependencias.
Sin embargo, requiere establecer manualmente una arquitectura
para organizar componentes y facilitar el mantenimiento.

### 3.2. Vite + React

Proporciona un entorno de desarrollo rápido y una arquitectura
basada en componentes.

La configuración convencional genera una aplicación renderizada
principalmente en el cliente. La generación previa de HTML
requiere configuración o herramientas adicionales.

### 3.3. Astro

Framework orientado a sitios centrados en contenido.
Permite generar páginas estáticas y utilizar JavaScript
únicamente en los componentes que necesitan interactividad.

Es una alternativa adecuada para una landing corporativa.

### 3.4. Next.js

Framework basado en React que permite combinar generación
estática, renderizado en servidor y componentes interactivos.

Incluye herramientas para gestionar metadatos, rutas,
fuentes y recursos visuales.

Permite ampliar las funcionalidades del sitio en el futuro
sin sustituir el framework principal.

### 3.5. Decisión propuesta

Se propone utilizar Next.js con App Router y TypeScript.

La decisión se fundamenta en su arquitectura modular,
herramientas integradas y posibilidades de crecimiento.

La primera versión priorizará la generación estática,
evitando funcionalidades de servidor que no sean necesarias.

Decisión aprobada para el Sprint 2: Next.js con App Router,
React, TypeScript y CSS Modules.

## 4. Stack tecnológico

| Tecnología | Finalidad | Versión | Estado |
|---|---|---|---|
| Next.js | Framework principal | 16.4.6 | Implementado |
| React | Desarrollo de componentes | 19.3.0 | Implementado |
| TypeScript | Lenguaje de programación | 5.9.3 | Implementado |
| CSS Modules | Estilos de componentes | — | Implementado |
| CSS Custom Properties | Variables del sistema visual | — | Previsto |
| Motion | Animaciones avanzadas, si se requieren | — | Posibilidad futura, no instalado |
| Node.js | Entorno de desarrollo | 22.23.1 | Implementado |
| npm | Gestión de dependencias | 10.9.8 | Implementado |
| ESLint | Análisis estático del código | 9.39.5 | Implementado |
| Prettier | Formato del código | 3.10.1 | Implementado |
| Git | Control de versiones | — | Implementado |
| GitHub | Repositorio y colaboración | — | Implementado |
| GitHub Actions | Integración continua | — | Implementado |

Se utilizarán versiones estables y compatibles.

La versión de Node.js está fijada en el archivo .nvmrc.

Las dependencias están registradas en package.json
y package-lock.json. La instalación reproducible se
realiza mediante npm ci.

### 4.1. Configuración implementada

- App Router en src/app, con Server Components por
  defecto.
- TypeScript en modo estricto (strict en tsconfig.json).
- Alias @/* hacia ./src/*.
- ESLint con configuración plana (eslint.config.mjs):
  reglas de eslint-config-next (core-web-vitals y
  typescript) y eslint-config-prettier para desactivar
  las reglas de formato.
- Prettier con la configuración predeterminada.
  .prettierignore excluye docs/, los archivos .md y
  package-lock.json.
- next.config.ts con agentRules: false, para que
  next dev no modifique AGENTS.md.
- .gitignore excluye dependencias, artefactos de
  compilación, tipos generados y archivos .env*.
- @types/node en la línea 22, alineado con Node.js 22.

### 4.2. Versión de ESLint

Se mantiene ESLint 9. eslint-config-next 16.4.6 depende
de eslint-plugin-react 7.37.5, eslint-plugin-import 2.32.0
y eslint-plugin-jsx-a11y 6.10.2, cuyas dependencias peer
no admiten ESLint 10. La actualización se reevaluará
cuando eslint-config-next y esos complementos declaren
compatibilidad.

No se incorporarán librerías adicionales sin una
justificación técnica.

## 5. Arquitectura general

El sitio utilizará una arquitectura frontend modular.

Next.js será responsable de organizar las rutas, generar
el HTML y gestionar los componentes de React.

Se utilizarán Server Components de forma predeterminada.

Los Client Components se reservarán para aquellos elementos
que necesiten:

- Manejo de eventos.
- Estados interactivos.
- Acceso a APIs del navegador.
- Animaciones que requieran JavaScript.

La primera versión utilizará contenido local almacenado
dentro del repositorio.

No se realizarán solicitudes a una base de datos.

## 6. Estructura de directorios

Se conserva la estructura existente del repositorio y se
amplía durante la implementación. Los elementos marcados
como (previsto) todavía no existen en main.

JumpStudiosWeb/
├── .github/
│   └── workflows/
│       └── ci.yml
├── docs/
├── design/
├── content/
├── public/
│   └── assets/
│       ├── images/
│       ├── logos/
│       ├── icons/
│       └── fonts/
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── page.module.css
│   ├── components/              (previsto)
│   │   ├── layout/
│   │   │   ├── Header/
│   │   │   └── Footer/
│   │   ├── sections/
│   │   │   ├── Hero/
│   │   │   ├── Services/
│   │   │   ├── Featured/
│   │   │   ├── Hardware/
│   │   │   ├── About/
│   │   │   └── Contact/
│   │   └── ui/
│   ├── styles/                  (previsto)
│   │   ├── globals.css
│   │   └── tokens.css
│   ├── hooks/                   (previsto)
│   └── lib/                     (previsto)
├── AGENTS.md
├── CLAUDE.md
├── README.md
├── package.json
├── package-lock.json
├── next.config.ts
├── tsconfig.json
├── eslint.config.mjs
├── .prettierignore
├── .nvmrc
└── .gitignore

page.tsx y page.module.css son provisionales: solo
verifican la base técnica.

Los archivos y directorios nuevos se crearán únicamente
cuando sean necesarios.

### 6.1. Responsabilidades

- docs: documentación técnica y planificación.
- design: referencias visuales y propuestas de diseño.
- content: textos y datos estructurados de la landing.
- public/assets: recursos gráficos y tipográficos.
- src/app: rutas, estructura general y metadatos.
- src/components/layout: elementos estructurales del sitio.
- src/components/sections: secciones independientes.
- src/components/ui: elementos visuales reutilizables.
- src/styles: estilos globales y variables visuales.
- src/hooks: lógica interactiva reutilizable.
- src/lib: funciones auxiliares.

## 7. Arquitectura de componentes

Cada sección de la landing deberá implementarse como
un componente independiente.

Los componentes tendrán sus propios archivos de estilos
cuando corresponda.

Ejemplo:

Hero/
├── Hero.tsx
└── Hero.module.css

Se evitará concentrar toda la implementación en page.tsx.

La página principal será responsable de organizar las
secciones, no de implementar toda su lógica interna.

Los componentes deberán ser reutilizables cuando exista
una necesidad real de reutilización.

No se crearán abstracciones innecesarias.

## 8. Gestión de estilos

Se utilizará CSS Modules para los estilos específicos
de cada componente.

Los estilos globales se reservarán para:

- Normalización de estilos.
- Configuración tipográfica.
- Comportamiento general del documento.
- Variables del sistema de diseño.
- Reglas globales de accesibilidad.

El archivo tokens.css centralizará:

- Colores.
- Tipografías.
- Tamaños de texto.
- Espaciados.
- Bordes.
- Duraciones de animación.
- Curvas de aceleración.

Los valores visuales se definirán a partir del manual
de identidad de Jump Studios y del sistema de diseño
aprobado por el equipo.

No se utilizarán plantillas visuales prediseñadas ni
frameworks de componentes completos.

## 9. Animaciones y transiciones

Las animaciones serán un elemento importante de la
experiencia visual del sitio.

Se establece la siguiente estrategia técnica:

### 9.1. CSS nativo

Será la primera opción para:

- Transiciones simples.
- Estados hover y focus.
- Cambios de opacidad.
- Transformaciones.
- Animaciones que no requieran lógica compleja.

### 9.2. Motion

Se evaluará su incorporación cuando las animaciones
seleccionadas requieran:

- Coordinación entre componentes.
- Secuencias complejas.
- Animaciones vinculadas al desplazamiento.
- Transiciones dependientes del estado de la interfaz.

No se instalará esta dependencia hasta conocer los
requerimientos concretos de las animaciones.

### 9.3. Criterios generales

Las animaciones deberán:

- Mantener una finalidad visual clara.
- Evitar interferir con la navegación.
- Funcionar correctamente en dispositivos móviles.
- Priorizar propiedades como transform y opacity.
- Respetar la preferencia prefers-reduced-motion.
- Evitar bloquear el desplazamiento de la página.
- Mantener el contenido accesible sin animaciones.
- Evitar dependencias innecesarias.

La selección estética de los efectos y las transiciones
se realizará durante la etapa de diseño.

## 10. Gestión de recursos visuales

Se utilizarán preferentemente:

- SVG para logotipos e iconos cuando estén disponibles.
- WebP o AVIF para imágenes fotográficas.
- WOFF2 para tipografías locales compatibles.

Las tipografías deberán respetar las licencias de uso.

Las imágenes deberán tener dimensiones adecuadas y
comprimirse antes de incorporarse al sitio.

Los recursos gráficos secundarios podrán utilizar
carga diferida cuando corresponda.

Si se utiliza la exportación estática de Next.js, las
imágenes deberán optimizarse previamente o mediante
un cargador compatible con ese modo de despliegue.

No se incorporarán recursos externos sin autorización
o sin comprobar sus condiciones de uso.

## 11. Gestión del contenido

Los textos comerciales y la información de los proyectos
se mantendrán separados de la lógica de presentación.

La sección Destacados utilizará datos estructurados,
de forma que incorporar nuevos proyectos no requiera
reescribir el componente.

Los datos podrán incluir, según el diseño aprobado:

- Nombre del proyecto.
- Descripción.
- Imagen.
- Enlace.
- Categoría.

No se publicarán proyectos, métricas, testimonios ni
información comercial que no hayan sido confirmados.

Provider se incorporará cuando exista material aprobado.

## 12. Adaptabilidad y accesibilidad

El sitio se desarrollará con un enfoque mobile-first.

Deberá verificarse su funcionamiento en:

- Teléfonos móviles.
- Tablets.
- Computadoras portátiles.
- Monitores de escritorio.

Se utilizará HTML semántico y se procurará cumplir
los criterios aplicables de WCAG 2.2 nivel AA.

Se prestará especial atención a:

- Contraste de colores.
- Navegación mediante teclado.
- Indicadores de foco.
- Textos alternativos.
- Jerarquía de encabezados.
- Reducción de movimiento.
- Legibilidad del contenido.

## 13. SEO

Se utilizará la Metadata API de Next.js para gestionar
los metadatos del sitio.

Se contempla la incorporación de:

- Título y descripción.
- Metadatos Open Graph.
- Favicon.
- URL canónica.
- Sitemap.
- Robots.txt.

Los valores definitivos se establecerán cuando estén
confirmados el contenido comercial y el dominio.

El contenido principal deberá estar disponible en el
HTML generado, sin depender exclusivamente de JavaScript.

## 14. Rendimiento

El sitio deberá mantener un equilibrio entre impacto
visual y velocidad de carga.

Se evitará:

- JavaScript innecesario.
- Dependencias redundantes.
- Imágenes de tamaño excesivo.
- Animaciones que provoquen bloqueos.
- Carga de recursos que no se utilicen.

Se establecen como objetivos iniciales:

- Lighthouse Performance: 90 puntos o más.
- Lighthouse Accessibility: 95 puntos o más.
- Lighthouse SEO: 95 puntos o más.
- LCP: igual o inferior a 2,5 segundos.
- INP: igual o inferior a 200 milisegundos.
- CLS: igual o inferior a 0,1.

Los resultados de Lighthouse se comprobarán sobre
una compilación de producción.

Los Core Web Vitals se evaluarán con datos reales de
usuarios cuando estén disponibles.

Estos valores constituyen objetivos técnicos,
no resultados garantizados.

## 15. Desarrollo colaborativo

El repositorio utilizará Git y GitHub.

La rama main representará la versión estable del proyecto.

Cada desarrollador trabajará en ramas independientes
según las tareas asignadas.

Convenciones propuestas:

- feature/: nuevas funcionalidades.
- fix/: corrección de errores.
- docs/: documentación.
- refactor/: reorganización del código.

Los cambios se integrarán mediante Pull Requests
y deberán ser revisados por el otro desarrollador.

Se evitará modificar simultáneamente los mismos
archivos sin coordinación previa.

Los cambios que afecten a la arquitectura, dependencias
o estilos globales deberán ser comunicados al equipo.

## 16. Uso de agentes de inteligencia artificial

Las herramientas de IA actuarán como asistentes
durante el desarrollo.

El archivo AGENTS.md centralizará las reglas comunes
que deberán respetar ambos desarrolladores y agentes.

Los agentes deberán:

- Leer la documentación antes de modificar el proyecto.
- Respetar el sistema de diseño.
- Limitar los cambios a la tarea asignada.
- Evitar instalar dependencias sin autorización.
- No inventar requisitos ni información comercial.
- No sustituir componentes aprobados innecesariamente.
- Informar sobre errores y decisiones técnicas.

Todo código generado deberá ser revisado y verificado.

## 17. Control de calidad

Antes de integrar cambios se deberá comprobar:

- Compilación correcta del proyecto.
- Ausencia de errores de TypeScript.
- Cumplimiento de las reglas de ESLint.
- Ausencia de errores en la consola del navegador.
- Funcionamiento de los enlaces.
- Adaptabilidad a diferentes resoluciones.
- Comportamiento correcto de las animaciones.

### 17.1. Scripts de desarrollo

| Script | Comando | Finalidad |
|---|---|---|
| dev | next dev | Servidor de desarrollo |
| build | next build | Compilación de producción |
| start | next start | Ejecución de producción |
| lint | eslint | Verificación de ESLint |
| typecheck | next typegen && tsc --noEmit | Verificación de TypeScript |
| format | prettier --write . | Aplicación de Prettier |
| format:check | prettier --check . | Comprobación de formato |
| check | lint, typecheck y format:check | Comprobaciones estáticas conjuntas |

typecheck genera primero los tipos de rutas de Next.js
(next typegen), por lo que funciona desde una instalación
limpia sin ejecutar antes el servidor ni el build.

check no modifica archivos. Los scripts solo utilizan
comandos de npm y &&, compatibles con Linux, macOS y
Windows.

Las instrucciones de uso se documentan en README.md.

### 17.2. Integración continua

Implementado en .github/workflows/ci.yml.

- Se ejecuta en Pull Requests dirigidos a main y en
  pushes a main.
- Permisos: contents: read.
- Pasos: checkout, Node.js según .nvmrc con caché de npm,
  npm ci, lint, typecheck, format:check y build.
- Concurrencia por workflow y rama: un nuevo push a un
  Pull Request cancela la ejecución anterior del mismo
  Pull Request. Las ejecuciones de main no se cancelan.
- No utiliza secretos ni servicios externos y no realiza
  despliegues.

Las comprobaciones manuales de esta sección (consola del
navegador, enlaces, resoluciones y animaciones) no están
automatizadas.

## 18. Seguridad

No se almacenarán contraseñas, claves de API ni
credenciales dentro del repositorio.

Si se incorporan variables de entorno, los archivos
que contengan información sensible serán excluidos
mediante .gitignore.

El sitio deberá publicarse mediante HTTPS.

Se revisarán periódicamente las dependencias y se
evitarán librerías sin mantenimiento.

## 19. Despliegue

Se priorizará una solución de alojamiento compatible
con sitios generados estáticamente.

La primera versión podrá utilizar la exportación
estática de Next.js si no requiere funciones de servidor.

El proveedor de alojamiento y su configuración
se definirán en la documentación de despliegue.

Se evaluarán:

- Costos de alojamiento.
- Compatibilidad técnica.
- Uso comercial permitido.
- Dominio personalizado.
- Certificado HTTPS.
- Integración con GitHub.
- Facilidad de mantenimiento.

No se establece todavía un proveedor definitivo.

## 20. Decisiones pendientes

- Aprobación del sistema de diseño.
- Selección de animaciones y transiciones.
- Necesidad de incorporar Motion.
- Definición de los canales de contacto.
- Confirmación del proveedor de alojamiento.
- Confirmación del dominio.
- Aprobación del contenido comercial.
- Definición de los requisitos de analítica web.
- Actualización a ESLint 10 (ver sección 4.2).

### 20.1. Decisiones técnicas resueltas

- Framework: Next.js con App Router, React, TypeScript y
  CSS Modules (sección 3.5).
- Versión de Node.js fijada en .nvmrc: 22.23.1.
- Gestor de dependencias: npm, con package-lock.json.
- Análisis estático y formato: ESLint 9 y Prettier.
- Integración continua: GitHub Actions (sección 17.2).

## 21. Referencias técnicas

- https://nextjs.org/docs
- https://nextjs.org/docs/app/guides/static-exports
- https://react.dev
- https://www.typescriptlang.org/docs/
- https://vite.dev/guide/
- https://docs.astro.build/
- https://motion.dev/docs/react
- https://docs.github.com/actions
- https://eslint.org/version-support
- https://developer.mozilla.org/
- https://www.w3.org/TR/WCAG22/

## 22. Conclusión

La arquitectura propuesta busca garantizar una base
técnica sólida sin introducir complejidad innecesaria.

Next.js, TypeScript y CSS Modules permitirán desarrollar
una landing personalizada, mantenible y ampliable.

Las decisiones técnicas deberán acompañar los objetivos
comerciales y visuales de Jump Studios, evitando que
las herramientas condicionen la identidad del sitio.
