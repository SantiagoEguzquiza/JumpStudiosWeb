
# Jump Studios — Landing Page

Repositorio oficial de la landing page de Jump Studios,
empresa de soluciones informáticas especializada en
desarrollo web y software a medida.

## Objetivo

Desarrollar una landing page corporativa que comunique
los servicios, la identidad y los proyectos destacados
de Jump Studios, facilitando el contacto con potenciales
clientes.

## Estado del proyecto

Sprint 1 — Planificación y definición técnica: completado.
Documentación técnica y documentación de diseño integradas.

Sprint 2 — Primera implementación funcional: en desarrollo.

- Etapa 1 — Base técnica de Next.js: integrada en main.
- Etapa 2: en desarrollo.

No se elaborará un wireframe definitivo en esta etapa. La
estructura conceptual aprobada se documenta en
docs/08-structure.md.

Seguimiento de los sprints: docs/03-roadmap.md.

## Stack tecnológico

| Tecnología | Versión |
|---|---|
| Next.js (App Router) | 16.4.6 |
| React | 19.3.0 |
| TypeScript | 5.9.3 |
| CSS Modules | — |
| CSS Custom Properties | — |
| Node.js | 22.23.1 (.nvmrc) |
| npm | 10.9.8 |
| ESLint | 9.39.5 |
| Prettier | 3.10.1 |

Las versiones exactas de todas las dependencias quedan
registradas en package-lock.json.

Las bibliotecas de animación se seleccionarán según
los requisitos visuales aprobados.

## Estructura del repositorio

| Directorio o archivo | Finalidad |
|---|---|
| docs/ | Documentación y decisiones del proyecto |
| design/ | Referencias y propuestas visuales |
| content/ | Contenido comercial |
| public/assets/ | Recursos gráficos y tipográficos |
| src/ | Código fuente |
| .github/workflows/ | Integración continua |
| AGENTS.md | Directrices de desarrollo |
| CLAUDE.md | Referencia a AGENTS.md |

## Documentación

- Brief: docs/01-brief.md
- Requisitos: docs/02-requirements.md
- Roadmap y seguimiento: docs/03-roadmap.md
- Arquitectura: docs/04-architecture.md
- Sistema de diseño: docs/05-design-system.md
- Animaciones: docs/06-motion.md
- Dirección artística: docs/07-art-direction.md
- Estructura de la landing: docs/08-structure.md

La documentación se completará progresivamente
durante las etapas correspondientes.

## Identidad visual

| Color | HEX |
|---|---|
| Jump Midnight | #18222B |
| Jump Green | #02BF60 |
| Jump White | #FFFFFF |
| Jump Black | #000000 |

El diseño deberá respetar el manual de identidad
visual de Jump Studios.

La dirección artística, el sistema de diseño y las
animaciones aprobadas se documentan en
docs/07-art-direction.md, docs/05-design-system.md y
docs/06-motion.md.

## Flujo de trabajo

- Trabajar en ramas independientes.
- Mantener main como rama estable.
- Integrar cambios mediante Pull Requests.
- Coordinar modificaciones sobre archivos compartidos.
- Ejecutar las comprobaciones disponibles antes de
  integrar cambios.

Procedimiento habitual:

1. Crear una rama desde main actualizada
   (feature/, fix/, docs/ o refactor/).
2. Ejecutar npm run check y npm run build antes de
   publicar la rama.
3. Abrir un Pull Request hacia main.
4. Esperar la revisión del otro desarrollador y el
   resultado de la integración continua.

## Comprobaciones automáticas

GitHub Actions ejecuta .github/workflows/ci.yml en cada
Pull Request dirigido a main y en cada push a main:

1. Instalación con npm ci, usando la versión de Node.js
   de .nvmrc.
2. npm run lint.
3. npm run typecheck.
4. npm run format:check.
5. npm run build.

El workflow solo tiene permisos de lectura, no utiliza
secretos y no realiza despliegues.

## Uso de agentes de IA

Todos los agentes deberán respetar las directrices
establecidas en AGENTS.md.

CLAUDE.md referencia dicho archivo para mantener
una única fuente de instrucciones.

## Instalación y ejecución

### Requisitos previos

- Node.js 22.23.1, indicada en .nvmrc.
- npm 10, incluido con Node.js.
- Git.

### Instalación de Node.js

Con nvm (Linux y macOS), desde la raíz del repositorio:

```bash
nvm install
nvm use
```

En Windows puede utilizarse nvm-windows
(`nvm install 22.23.1` y `nvm use 22.23.1`) o el
instalador oficial de https://nodejs.org.

### Instalación de dependencias

```bash
npm ci
```

npm ci instala exactamente las versiones registradas en
package-lock.json. Para incorporar o actualizar una
dependencia se utiliza npm install, con la aprobación
previa del equipo.

### Ejecución local

```bash
npm run dev
```

El sitio queda disponible en http://localhost:3000.

### Compilación de producción

```bash
npm run build
npm run start
```

### Scripts disponibles

| Script | Finalidad |
|---|---|
| npm run dev | Servidor de desarrollo |
| npm run build | Compilación de producción |
| npm run start | Ejecución de la compilación de producción |
| npm run lint | Verificación con ESLint |
| npm run typecheck | Generación de tipos de rutas y verificación con TypeScript |
| npm run format | Aplicación de Prettier |
| npm run format:check | Comprobación de formato, sin modificar archivos |
| npm run check | lint, typecheck y format:check, sin modificar archivos |

Prettier no se aplica a la documentación (docs/ y
archivos .md) ni a package-lock.json; ver
.prettierignore.

## Despliegue

Proveedor de alojamiento pendiente de definición.
