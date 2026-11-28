# Animaciones e interacciones — Jump Studios

**Proyecto:** JumpStudiosWeb
**Versión del documento:** 1.1
**Fecha:** 28/11/2026
**Etapa:** Sprint 2.5.2
**Estado:** Base para la primera implementación. Concepto del Hero provisional. Experimentación en curso (sección 10).

## 1. Objetivo

Definir las animaciones e interacciones permitidas en la
landing page. Según AGENTS.md, no se introducirán
transiciones ni animaciones que no estén documentadas aquí.

## 2. Principios

- **Precisión:** movimientos exactos y medidos, coherentes con
  el concepto de ingeniería.
- **Intencionalidad:** cada animación explica, orienta o
  responde a una acción.
- **Continuidad:** las transiciones conectan estados sin saltos.
- **Rendimiento:** solo propiedades que no provoquen
  recálculos de maquetación.
- **Accesibilidad:** el contenido es completo y utilizable sin
  animaciones.

## 3. Hero

Se explorará un diagrama técnico animado que represente la
transformación de una necesidad empresarial en una solución
tecnológica.

- Recursos: conexiones, nodos y activaciones secuenciales.
- Al finalizar la animación inicial, el diagrama mantiene un
  estado visual estable, sin movimiento continuo.
- Títulos con aparición escalonada.

Este concepto es provisional y podrá cambiar durante el
rediseño.

## 4. Secciones

| Sección | Comportamiento |
|---|---|
| Hero | Aparición escalonada de títulos y animación del diagrama |
| Servicios | Respuesta visual de bordes, iconos y elementos técnicos |
| Destacados | Revelado progresivo de capturas reales de proyectos |
| Hardware | Posibles ilustraciones técnicas de componentes (exploratorio) |
| Nosotros | Transiciones tipográficas discretas |
| Contacto | Transición cromática y énfasis en la acción principal |

## 5. Tokens de movimiento

### 5.1. Duraciones

| Token | Valor |
|---|---|
| --motion-instant | 100ms |
| --motion-fast | 180ms |
| --motion-normal | 300ms |
| --motion-slow | 600ms |
| --motion-reveal | 900ms |
| --motion-stagger | 80ms |

### 5.2. Curvas

| Uso | Curva |
|---|---|
| Entradas | Ease-out |
| Transiciones entre estados | Ease-in-out |
| Flujos técnicos (conexiones, recorridos del diagrama) | Linear |

Los valores exactos (palabras clave de CSS o cubic-bezier)
se ajustarán durante la primera implementación y se
centralizarán en src/styles/tokens.css.

## 6. Tecnologías

Orden de prioridad:

1. CSS Transitions.
2. CSS Keyframes.
3. SVG (trazos, nodos y conexiones del diagrama).
4. Intersection Observer (activación de revelados).
5. Web Animations API, cuando sea necesario.

No se incorporarán GSAP, Motion ni Three.js sin una
justificación técnica documentada. Esto concreta el criterio
de docs/04-architecture.md, sección 9.2.

## 7. Restricciones

- Respetar prefers-reduced-motion.
- No utilizar scroll hijacking.
- No utilizar cursores personalizados que dificulten la
  navegación.
- No bloquear contenido durante animaciones.
- No utilizar pantallas de carga artificiales.
- Evitar movimientos continuos innecesarios.
- Evitar desplazamientos inesperados del contenido.
- Proporcionar equivalentes táctiles y de teclado para las
  interacciones de escritorio.
- Permitir pausar animaciones continuas cuando corresponda.
- Aspirar a 60 FPS en dispositivos capaces.

## 8. Criterios de implementación

- Animar preferentemente transform y opacity.
- El contenido debe ser visible en el HTML generado. Los
  estados iniciales ocultos de los revelados se aplicarán solo
  cuando JavaScript esté disponible, para no ocultar contenido
  si falla o no se ejecuta.
- Reservar el espacio de los elementos animados para no
  afectar el CLS.
- Con prefers-reduced-motion: reduce, los revelados mostrarán
  el contenido directamente y el diagrama del Hero se
  presentará en su estado final.

## 9. Pendientes

- Diseño concreto del diagrama del Hero.
- Valores exactos de las curvas.
- Decisión sobre las ilustraciones técnicas de Hardware.
- Validación del rendimiento en dispositivos móviles reales.

## 10. Experimentación (Sprint 2.5.2)

Ningún prototipo de esta sección es un diseño definitivo ni
está aprobado para la landing.

### 10.1. Animaciones implementadas en la landing

| Elemento | Animación | Archivo |
|---|---|---|
| Diagrama del Hero | Apilado inicial de las capas, escalonado (`--motion-reveal`, `--motion-stagger`) | src/components/sections/Hero/SystemDiagram.module.css |
| Button | Transición de color, fondo y borde; desplazamiento de 1 px en `:active` | src/components/ui/Button/Button.module.css |
| Servicios | Transición del borde al pasar el puntero | src/components/sections/Services/Services.module.css |
| Destacados | Transición del borde de las capturas al pasar el puntero | src/components/sections/Featured/Featured.module.css |

Los atributos `data-reveal` de Servicios, Destacados, Hardware,
Nosotros y Contacto no tienen todavía ningún efecto.

### 10.2. Prototipos experimentales

Ruta de desarrollo: `/motion-lab` (src/app/motion-lab). En
producción devuelve 404 y no publica metadatos propios.

| Prototipo | Concepto | Tecnología | Control |
|---|---|---|---|
| A · System Assembly | Interfaz, lógica y datos se acercan, se conectan con pilares y las señales recorren el sistema | CSS 3D, SVG, `@property`, `animation-timeline` con línea de tiempo de vista; alternativa con scroll pasivo y requestAnimationFrame | Scroll natural con escena fija (sin bloquear el desplazamiento), control manual del progreso, pausa de señales |
| B · From Input to Output | Puntos dispersos (la necesidad) se ordenan en una grilla, se conectan y forman una interfaz (la solución); el texto avanza con la misma línea de tiempo | SVG, Web Animations API, IntersectionObserver | Reproducir, pausar, reiniciar y desplazar la línea de tiempo |
| C · Interactive Blueprint | Plano técnico en cuatro capas de profundidad con etiquetas que miran siempre a la cámara | CSS 3D, `@property` con transiciones, Pointer Events, requestAnimationFrame | Inclinación con el puntero que vuelve al soltar; vistas Planta, Isométrica y Explosionada |
| Revelado tipográfico | Líneas que suben dentro de una máscara | CSS keyframes | Repetir |
| Botón magnético | La cara visual sigue al puntero hasta 8 px; la caja del botón no se mueve | Pointer Events, requestAnimationFrame | — |
| Revelado de imagen | Barrido o apertura con `clip-path` sobre una composición propia | CSS keyframes, `clip-path` | Barrido, Apertura |
| Transición de superficies | La superficie nueva se abre en círculo desde la acción | Web Animations API, `clip-path` | Cambiar superficie |
| Señales sobre conexiones | Tramos de trazo que recorren rutas SVG | CSS, SVG (`stroke-dashoffset`) | Pausa global |

Controles globales del laboratorio: simular movimiento
reducido, pausar todas las animaciones y lectura del soporte
del navegador.

Mediciones reales (Firefox 161 sin interfaz gráfica, servidor
de desarrollo en local, equipo de escritorio sin aceleración
gráfica verificada):

| Zona | 1440×900 | 390×844 |
|---|---|---|
| Landing completa, scroll de 6 s (referencia en las mismas condiciones) | 59,7–60 fps; p95 17,1 ms | 60 fps; p95 17,1 ms |
| Laboratorio completo, scroll de 6 s | 55,8–56,5 fps; p95 33,2 ms; 1–2 fotogramas > 50 ms | 59,8–60 fps; p95 17,1 ms |
| A, scroll de 4 s por el recorrido | 56–58,3 fps; p95 17,1–33,2 ms | 60 fps |
| C, scroll de 4 s | 48–51,3 fps; p95 33,2 ms | 60 fps |
| B reproduciéndose y señales en bucle, sin scroll | 60 fps | 60 fps |

- JavaScript propio del laboratorio en el build de producción:
  un fragmento de 27,5 KB (8,0 KB con gzip) que no se carga en
  la landing.
- Añadir `will-change: transform` a planos y capas no mejoró
  las cifras de A y C y se descartó.
- Las cifras no representan dispositivos móviles reales ni
  navegadores con aceleración gráfica; deben repetirse en
  hardware real antes de aprobar A o C para el Hero.

### 10.3. Propuestas pendientes de aprobación

- Animación protagonista del Hero: System Assembly (A) como
  candidato principal, con la narrativa de From Input to
  Output (B) como alternativa más ligera.
- Interactive Blueprint (C) como recurso secundario o para
  una futura vista de detalle, no como Hero.
- Microinteracciones candidatas: revelado tipográfico,
  revelado de capturas, transición entre superficies y
  señales sobre conexiones.
- Dependencias: ninguna por ahora. GSAP con ScrollTrigger solo
  si se aprueban secuencias fijadas que coordinen varias
  secciones; Three.js solo si se necesita iluminación o
  geometría real que CSS 3D no puede ofrecer.

### 10.4. Restricciones técnicas y de accesibilidad

- `animation-timeline` y `@property` se comprobaron en
  Firefox 161; Chromium y Safari no se pudieron verificar en
  este entorno. A incluye una alternativa con scroll pasivo y
  requestAnimationFrame para navegadores sin soporte.
- El scroll nunca se bloquea ni se suaviza artificialmente.
- React no se renderiza por fotograma: el movimiento se
  escribe en variables CSS o lo ejecuta el navegador.
- Listeners, observers, bucles y animaciones se limpian al
  desmontar los componentes; las animaciones se suspenden
  fuera de pantalla.
- Con movimiento reducido (real o simulado) cada prototipo
  muestra su estado final y no se ejecutan bucles; los
  controles manuales siguen disponibles.
- Las interacciones de puntero solo se activan con puntero
  fino; en pantallas táctiles se usan los controles.
- El contenido es visible sin JavaScript: textos y diagramas se
  renderizan en su estado final y solo se ocultan cuando el
  script inicia una animación.
- Firefox invalida `calc()` sin unidades en
  `stroke-dashoffset` (el valor queda en 0); los trazos que se
  dibujan a partir de variables deben usar
  `calc(... * 1px)`.
