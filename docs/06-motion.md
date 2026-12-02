# Animaciones e interacciones — Jump Studios

**Proyecto:** JumpStudiosWeb
**Versión del documento:** 1.3
**Fecha:** 28/11/2026
**Etapa:** Integración de motion en la landing
**Estado:** B2 integrado en el Hero y C2 en Servicios (sección 12). El laboratorio se conserva como herramienta de desarrollo (secciones 10 y 11).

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

Implementado con el concepto B2 «From Input to Output»
(sección 12.1). La aparición escalonada de los títulos no se
implementó.

Desde la sección 12.9 el Hero usa una ilustración y B2 pasa a
la sección «Cómo trabajamos» (sección 12.10).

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
| Respuesta de los botones (--motion-ease-control) | cubic-bezier(0.23, 1, 0.32, 1) |

Botones (docs/05-design-system.md, sección 6.5): `scale`,
sombra, fondo y borde cambian en --motion-fast con
--motion-ease-control. Al pulsar, la escala baja a 0,97;
con movimiento reducido no hay escala. La referencia usa
160 ms para la escala y 200 ms para el resto; se unificó en
el token existente de 180 ms.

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

- Valores exactos de las curvas.
- Decisión sobre las ilustraciones técnicas de Hardware.
- Validación del rendimiento en dispositivos móviles reales.

## 10. Experimentación (Sprint 2.5.2)

Ningún prototipo de esta sección es un diseño definitivo ni
está aprobado para la landing.

### 10.1. Animaciones implementadas en la landing

| Elemento | Animación | Archivo |
|---|---|---|
| Diagrama del Hero | Sustituido por B2 al integrar motion (sección 12.1); SystemDiagram se eliminó | — |
| Button | Transición de sombra, fondo y borde; escala 0,97 en `:active` (sección 5.2) | src/components/ui/Button/Button.module.css |
| Servicios | Plano de arquitectura: vistas e inclinación (sección 12.2) | src/components/sections/Services/ServiceBlueprint.tsx |
| «Iniciar proyecto» (Hero) | Botón magnético: la cara sigue al puntero hasta 8 px (sección 12.7) | src/components/ui/Button/MagneticButton.tsx |
| Destacados | Tarjetas apiladas con el scroll (sección 12.11) | src/components/sections/Featured/ |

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

## 11. Validación y refinamiento (Sprint 2.5.3)

Ningún concepto está aprobado para la landing. Los resultados de
esta sección corresponden al laboratorio, no a la página
comercial.

### 11.1. Evaluación del responsable

- El laboratorio se valoró positivamente.
- Interactive Blueprint (C) fue el concepto más impresionante
  visualmente.
- From Input to Output (B) se consideró el más adecuado para
  Jump Studios.

### 11.2. Selección provisional

| Concepto | Uso candidato |
|---|---|
| B, en su variante B2 | Animación protagonista del Hero |
| C | Interacción destacada dentro de Servicios |
| A | Recurso secundario |

### 11.3. Variante B2

Ruta: /motion-lab#hero-flow. Se conserva B para comparar.

- Composición tipo Hero: etiqueta, eslogan oficial y lista de
  cuatro etapas sincronizada con un gráfico que ocupa 7 de 12
  columnas.
- Etapas: Necesidad (fragmentos dispersos), Análisis y
  estructuración (una línea de lectura recorre la estructura y
  una máscara revela las guías; los fragmentos sobrantes se
  descartan), Desarrollo e integración (componentes con
  volumen, conexiones y señales) y Solución funcional (una
  interfaz conceptual se revela con una máscara y se activa la
  salida).
- La interfaz final es conceptual: sin datos, cifras ni marcas.
- Una sola línea de tiempo de Web Animations API. Modalidad
  automática: 7 s, se inicia al estar visible al 40 %, se
  pausa fuera de pantalla y con la pestaña oculta y puede
  repetirse. Modalidad scroll: recorrido de 180svh (80 % de una
  pantalla adicional) que empieza con la etapa 1 visible.
- El marcado inicial es el estado final: sin JavaScript o con
  movimiento reducido se ven la solución y las cuatro etapas.

### 11.4. Entorno de validación sobre producción

- Copia temporal del commit actual fuera del repositorio (git
  archive en el directorio temporal de la sesión, con una copia
  de node_modules). Solo en esa copia la guarda de /motion-lab
  admite una variable de entorno (`LAB_ALLOW=1`); la rama
  mantiene el 404 en producción.
- `next build` y `next start -H 127.0.0.1 -p 3110`: servidor
  solo en la interfaz local.
- Los nueve recursos JS y CSS que carga la landing son
  idénticos byte a byte entre el build de la rama y el de la
  copia: el laboratorio no altera la landing.
- JavaScript exclusivo del laboratorio: un fragmento de 45,2 KB
  (12,0 KB con gzip).

### 11.5. Condiciones de medición

- Equipo: Intel Core Ultra 7 155U (14 hilos), 32 GB de RAM,
  gráfica integrada Intel Meteor Lake; Fedora 44.
- Navegador: Firefox 161 sin interfaz gráfica. WebGL informa
  «Intel(R) HD Graphics, or similar» (cadena genérica de
  Firefox); el modo de composición no es observable desde la
  página. Los resultados son coherentes con una composición
  limitada por CPU (el coste crece con el área, sección 11.7).
- Fotogramas: intervalos de requestAnimationFrame en la página.
  «> 20 ms» cuenta fotogramas que superan el presupuesto de
  16,7 ms con margen para la fluctuación del temporizador.
- Tareas largas: Firefox no implementa `longtask` ni
  `long-animation-frame`; se usan los fotogramas de más de
  50 ms como aproximación.
- CPU: suma de tiempo de CPU de todos los procesos de la
  instancia de Firefox dividida por el tiempo real (100 % = un
  núcleo). Memoria: PSS sumada de esos procesos.
- No representan móviles reales, otros navegadores ni equipos
  con composición acelerada por GPU.

### 11.6. Resultados (build de producción)

| Escenario | Ancho | FPS | Mediana / p95 / p99 (ms) | > 20 ms | > 50 ms | CPU |
|---|---|---|---|---|---|---|
| Landing, scroll de 6 s (referencia) | 1440 | 60 | 17,1 / 17,1 / 17,2 | 0 | 0 | 21 % |
| A, scroll de ida y vuelta | 1440 | 59,3 | 17,1 / 17,1 / 33,2 | 4 | 0 | 144 % |
| B, reproducción completa | 1440 | 60 | 17,1 / 17,1 / 17,1 | 0 | 0 | 41 % |
| B2 automático | 1440 | 57,7 | 17,1 / 17,1 / 33,2 | 15 | 1 | 113 % |
| B2 scroll de ida y vuelta | 1440 | 60 | 17,1 / 17,1 / 17,1 | 0 | 0 | 90 % |
| C, puntero 5 s (4 pasadas) | 1440 | 45,2–48,6 | 17,1 / 33,2–34,1 / 34,2 | 57–74 | 0 | 122–127 % |
| C, scroll | 1440 | 56,3–57,3 | 17,1 / 17,1–33,2 / 33,2 | 11–15 | 0 | 39–44 % |
| Microinteracciones en reposo | 1440 | 60 | 17,1 / 17,1 / 17,2 | 0 | 0 | 3 % |
| Landing, scroll de 6 s (referencia) | 390 | 60 | 17,1 / 17,1 / 17,1 | 0 | 0 | 18 % |
| A, scroll de ida y vuelta | 390 | 60 | 17,1 / 17,1 / 17,1 | 0 | 0 | 65 % |
| B, reproducción completa | 390 | 60 | 17,1 / 17,1 / 17,1 | 0 | 0 | 20 % |
| B2 automático | 390 | 59,9 | 17,1 / 17,1 / 17,1 | 1 | 0 | 52 % |
| B2 scroll de ida y vuelta | 390 | 60 | 17,1 / 17,1 / 17,1 | 0 | 0 | 55 % |
| C, puntero 5 s | 390 | 60 | 17,1 / 17,1 / 17,1 | 0 | 0 | 45 % |
| C, scroll | 390 | 60 | 17,1 / 17,1 / 17,1 | 0 | 0 | 19 % |

Ejecución prolongada (1440 px, 125 s, 8 ciclos de B2
automático, inclinación de C2 durante 3 s y scroll de A):

- FPS de B2 por ciclo: 58,3–58,7, sin degradación.
- CPU media: 121 %.
- Memoria PSS: 632,8 MB al inicio, 705,1 MB a los 47 s,
  701,5 MB a los 94 s y 703,0 MB al final: crece en el primer
  ciclo y se estabiliza.
- Listeners, observers, animaciones y fotogramas pendientes
  constantes entre ciclos.

Limpieza al desmontar (control «Desmontar» de cada experimento,
con contadores instrumentados en la página): cada experimento
retira al desmontarse sus listeners de ventana, documento y
puntero, su IntersectionObserver y sus animaciones, y al volver
a montarse los contadores regresan al mismo valor; no hay
acumulación.

Pestaña oculta: B2 pasa a pausa al ocultarse la pestaña y se
reanuda al volver; con la pestaña del laboratorio oculta la
instancia consume un 4 % de CPU.

Táctil: con un puntero táctil simulado, C se inclina
(0,109°); C2 ignora el puntero táctil y el gesto queda para el
scroll.

### 11.7. Optimización de C

C se conserva sin cambios; C2 permite activar cada optimización
por separado. Inclinación con el puntero durante 5 s a 1440 px:

| Configuración de C2 | FPS (pasadas) | Scroll (FPS) |
|---|---|---|
| Sin optimizaciones | 43,2–48,2 | 57,3–59,3 |
| Transformación directa | 46,8 | 56,5 |
| Trazos escalables | 46,4–47,6 | 58,5–59,7 |
| Grilla como imagen | 40,4 (peor) | 55,0 |
| Contención | 47,2 | 56,3 |
| Etiquetas sin capa completa | 47,6–48,0 | 58,3 |
| Trazos escalables y etiquetas | 48,6–48,8 | 57,0–59,5 |
| Todas salvo la grilla como imagen | 48,0–48,2 | 56,5–57,0 |

Diagnóstico con C sin modificar, variando solo el ancho del
plano: 56rem, 48,4 FPS; 40rem, 60 FPS (CPU 87 %); 28rem, 60 FPS
(CPU 56 %). En la vista Planta, sin escorzo y con más píxeles
visibles, 33,8 FPS.

Conclusión: en este entorno el coste lo determina el área de
las cuatro capas 3D que se componen en cada fotograma, no el
JavaScript, los estilos ni la cantidad de elementos SVG.
Ninguna optimización de código cambia el resultado más allá
del ruido de medición; la grilla como imagen lo empeora.
C2 activa por defecto solo trazos escalables y etiquetas sin
capa completa (neutrales) e ignora el puntero táctil. La opción
«Plano compacto» de 40rem alcanza 60 FPS pero cambia el diseño:
queda solo para comparar. Antes de reducir el plano debe
medirse en equipos con composición por GPU; en Servicios, una
columna de unos 40rem encajaría sin forzar el diseño.

### 11.8. Reproducción automática frente a scroll (B2)

| | Automático | Scroll |
|---|---|---|
| Lectura del mensaje inicial | Inmediata, sin desplazarse | Inmediata: la etapa 1 está visible al llegar |
| Coste de desplazamiento | Ninguno | 80 % de una pantalla adicional antes de la sección siguiente |
| Control del usuario | Repetir; pausa fuera de pantalla y con la pestaña oculta | Total: avanza y retrocede con el scroll |
| Riesgo | Pasar de largo antes de que termine (7 s) | Alarga el Hero y depende de que el usuario se desplace |
| Rendimiento a 1440 px | 57,7 FPS; 15 fotogramas > 20 ms | 60 FPS; 0 fotogramas > 20 ms |

### 11.9. Compatibilidad

- Firefox 161: probado.
- Chromium: no está instalado. Procedimiento propuesto sin
  modificar el proyecto, pendiente de autorización porque
  descarga o instala software: instalar el paquete del sistema
  (`sudo dnf install chromium`) o descargar solo el navegador
  de Playwright en un directorio temporal ajeno al repositorio
  (`npx playwright install chromium`, que guarda el binario en
  ~/.cache/ms-playwright). Después, abrir
  http://127.0.0.1:3110/motion-lab sobre el build aislado.
- WebKitGTK 2.54.2 (Epiphany 50.6, motor WebKit de Linux): se
  intentó automatizarlo con WebKitWebDriver dentro de un
  compositor sin pantalla aislado; la sesión se abrió, pero la
  navegación agotó el tiempo (faltan servicios de escritorio en
  ese entorno). No hay resultados. WebKitGTK no equivale a
  Safari.
- Safari (macOS e iOS): no probado; no hay un entorno
  compatible.
- Móviles reales: no probados.

### 11.10. Prueba manual en un móvil real

El servidor no se expone a la red sin autorización. Opciones:

1. Android por USB, sin exponer el servidor: activar la
   depuración USB, ejecutar `adb reverse tcp:3110 tcp:3110` y
   abrir http://127.0.0.1:3110/motion-lab en Chrome del móvil.
2. iPhone: requiere un Mac con Safari (Inspector web) o
   autorizar temporalmente que el servidor escuche en la red
   local.

Comprobar en cada dispositivo:

- B2 en modalidad Automático y Scroll: fluidez, legibilidad de
  las etapas y si el mensaje se entiende sin esperar.
- A: avance con el scroll y retroceso sin saltos.
- C y C2: el gesto táctil desplaza la página; las vistas
  Planta, Isométrica y Explosionada responden.
- Ajuste de movimiento reducido del sistema: estado final sin
  animaciones.
- Orientación vertical y horizontal.
- Temperatura y batería tras dos minutos de uso.

### 11.11. Recomendaciones para el Hero

- Usar B2 en modalidad automática: el Hero está en la primera
  pantalla, se entiende sin desplazarse y no alarga la página.
  La modalidad scroll encaja mejor en una sección posterior.
- Mantener la lista de etapas como texto real visible y el
  estado final en el marcado.
- Conservar el gráfico en 7 de 12 columnas; es la mejora de
  protagonismo que pedía la auditoría.
- Si los móviles reales muestran tirones al revelar la
  interfaz, reducir las animaciones simultáneas de la etapa 4
  antes que el tamaño del gráfico.
- No integrar hasta probar Chromium, Safari y al menos un móvil
  real.

## 12. Integración en la landing

El responsable probó B2 y C2 y aprobó la dirección: B2 en el
Hero y C2 en Servicios. Decidió integrarlos antes de completar
las pruebas en Chromium, Safari y móviles reales que
recomendaba la sección 11.11; esas pruebas siguen pendientes
antes de publicar.

### 12.1. Hero: B2 en modalidad automática

Trasladado a «Cómo trabajamos» (sección 12.10); la descripción
siguiente corresponde a su integración en el Hero.

Archivos: src/components/sections/Hero/HeroFlow.tsx y
HeroFlow.module.css. Sustituye a SystemDiagram, que se eliminó.

- Composición: etiqueta, título, descripción y acciones sin
  cambios. El diagrama ocupa la mitad derecha entre 1024 y
  1279 px y 7 de 12 columnas desde 1280 px, con un máximo de
  48rem; en móvil y tableta va debajo del texto. Entre 1024 y
  1279 px, con 5 columnas, el título necesitaba 5 líneas y
  dejaba las acciones fuera de la primera pantalla.
- Leyenda: las cuatro etapas (Necesidad, Análisis y
  estructuración, Desarrollo e integración, Solución
  funcional) son una lista ordenada real en el `figcaption`,
  con una barra de progreso horizontal por etapa. Las frases
  descriptivas del laboratorio no se trasladaron: no son
  contenido comercial aprobado.
- Línea de tiempo: la misma del laboratorio (7 s, Web
  Animations API). Diferencia: las etapas no se atenúan al
  terminar; el estado final deja todas completas, igual que el
  marcado.
- Control «Pausar» / «Reanudar» / «Repetir»: la animación dura
  más de 5 s y empieza sola (WCAG 2.2.2). Sin animación queda
  oculto conservando su espacio.
- Suspensión: solo avanza con al menos el 40 % del diagrama
  en pantalla y la pestaña visible. Si el diagrama carga bajo
  el pliegue (320 px), espera en el estado inicial hasta
  entrar en pantalla.
- Movimiento reducido: no se crean animaciones; el marcado es
  el estado final. Si la preferencia se activa durante la
  reproducción, las animaciones se cancelan.
- Sin JavaScript: estado final completo. Con JavaScript, el
  gráfico se oculta hasta preparar la animación
  (`@media (scripting: enabled) and (prefers-reduced-motion:
  no-preference)`) para no mostrar el estado final y saltar al
  inicial al hidratar. Los navegadores sin esa consulta ven ese
  salto, sin pérdida de contenido.
- Optimizaciones: se descartó un fundido de opacidad sobre el
  SVG completo (55,4–57,6 FPS frente a 58,6–58,7 sin él) y se
  limitó el ancho a 48rem (1920 px: 56,9 FPS a 830 px de
  ancho; 58,9–59,4 FPS a 768 px). El SVG animado se repinta
  completo en cada fotograma: el coste crece con su área.
- La modalidad scroll queda solo en el laboratorio.

### 12.2. Servicios: C2 en Software a medida

Archivos: src/components/sections/Services/ServiceBlueprint.tsx
y ServiceBlueprint.module.css.

- Ubicación: bloque destacado de Software a medida
  (docs/05-design-system.md, sección 6.6). En escritorio el
  plano ocupa la columna derecha (55 %); en móvil y tableta va
  bajo el texto, a todo el ancho.
- Estilo (desde el 02/12/2026, docs/07-art-direction.md,
  sección 6.3): la escena se conserva y cambian sus piezas. El
  piso es un SVG con grilla verde, borde luminoso, conexiones
  y la placa del sistema. Sobre él, el núcleo son tres capas
  (`div` con cara superior y una inferior en `::before` que da
  grosor) con el isologo en la superior y brillo verde en las
  dos inferiores. Los módulos son cuatro tarjetas de vidrio que
  giran en sentido contrario a la escena (70 % de la
  inclinación) y quedan algo reclinadas hacia la cámara.
- Vistas:
  - Planta: vista cenital; las tarjetas quedan tendidas y
    centradas en su punto del piso.
  - Isométrica (por defecto): 55° y −32°; tarjetas apoyadas
    en su punto.
  - Explosionada: 58° y −34°; las capas del núcleo se separan
    y las tarjetas se elevan 0,14 del ancho del plano. La
    escena baja un 5 % para dejarles espacio.
- Tamaño: el plano mide el 80 % de su columna, con un máximo
  de 40rem (unidades de contenedor `cqi`). Es el tamaño que la
  sección 11.7 midió a 60 FPS. En móvil ocupa el 82 % para que
  el piso girado no se recorte; la placa se oculta.
- Optimizaciones de C2 conservadas: trazos escalables
  (sin `vector-effect: non-scaling-stroke` en las capas 3D,
  grosor de 1,5 unidades del viewBox) y piezas elevadas una
  a una (tarjetas y capas del núcleo), sin capa completa. En móvil se mantiene
  `non-scaling-stroke`: con el plano pequeño los trazos
  escalados quedarían por debajo de 1 px y el área es baja.
  Descartadas: transformación directa, grilla como imagen y
  contención (sin mejora o peor, sección 11.7).
- Interacción: inclinación con puntero fino (máximo 8°) y
  separación de capas al acercarlo. El gesto táctil desplaza
  la página. Los botones Planta, Isométrica y Explosionada
  (`aria-pressed`, 44 px de alto) son el equivalente táctil y
  de teclado. Se quitó `touch-action: pan-y` para no impedir
  el zoom con dos dedos.
- Suspensión: el bucle de inclinación solo corre mientras el
  puntero se mueve sobre el plano; las vistas cambian con
  transiciones CSS. No hay nada en ejecución fuera de
  pantalla.
- Movimiento reducido: sin inclinación; las vistas cambian sin
  transición (tokens a 0 ms).
- Medido con el nuevo estilo (Chromium, CPU limitada 4 veces,
  puntero recorriendo el plano 5 s): 60 FPS sin fotogramas de
  más de 20 ms a 1366 y 1920 px, igual que el plano anterior.
  Lighthouse sin cambios frente a main: LCP 0,9 s en móvil y
  0,2 s en escritorio (el título del Hero), CLS 0.

### 12.3. Código retirado

- src/components/sections/Hero/SystemDiagram.tsx y su CSS:
  diagrama anterior del Hero y su animación de apilado.
- Diagrama «Integration» de ServiceDiagram y el estilo `.bus`,
  sin uso tras el cambio.
- No se añadieron ni retiraron dependencias: no había
  dependencias de animación instaladas.
- /motion-lab se conserva sin cambios hasta que se apruebe su
  eliminación.

### 12.4. Rendimiento (build de producción, Firefox 161 sin interfaz)

Mismas condiciones que la sección 11.5 (Intel Core Ultra 7
155U, composición por software). Mediciones reales de
intervalos de `requestAnimationFrame`; CPU en % de un núcleo,
de todos los procesos de Firefox.

| Ancho | Página, scroll 6 s | Hero, reproducción (FPS / > 20 ms / CPU) | Plano, puntero 5 s (FPS / CPU) | Plano, cambio de vistas | Servicios, scroll |
|---|---|---|---|---|---|
| 320 | 60,2 | 60,1 / 0 / 55 % | 60,2 / 50 % | 60 | 60 |
| 390 | 60,2 | 59,9 / 1 / 62 % | 60 / 44 % | 60 | 60 |
| 768 | 60,2 | 59,9 / 1 / 114 % | 60 / 77 % | 60 | 60 |
| 1024 | 60,2 | 59,9 / 1 / 86 % | 60 / 60 % | 60 | 60 |
| 1440 | 60,2 | 58,6–58,7 / 10–11 / 101–104 % | 60 / 87 % | 60 | 60 |
| 1920 | 60,2 | 58,9–59,4 / 5–9 / 89–90 % | 60 / 102 % | 60 | 60 |

- Plano: 60 FPS en todos los anchos (C en el laboratorio, a
  56rem: 45–49 FPS).
- Hero a 1440 px: máximo 34 ms por fotograma, ninguno
  > 50 ms (B2 en el laboratorio: 57,7 FPS, 15 > 20 ms).
- Hero fuera de pantalla: animación en pausa, CPU 1,6 %.
  Pestaña oculta: en pausa, CPU 1,0 %; se reanuda al volver.
- Gesto táctil sobre el plano: inclinación 0°.
- JavaScript: el fragmento que contiene ambos componentes pesa
  34,5 KB (11,2 KB comprimido con gzip).
- Ejecución prolongada, 126 s a 1440 px (9 ciclos de
  reproducción del Hero, puntero sobre el plano, cambio de
  vista y scroll de la página): Hero 55,9–58,7 FPS por ciclo;
  CPU media 92 %; memoria 643 → 737 → 730 → 733 MB PSS
  (estable tras el primer ciclo); escuchas, observadores,
  animaciones y rAF pendientes constantes, ninguna animación en
  curso al terminar cada ciclo.

### 12.5. Accesibilidad comprobada

Firefox 161, build de producción, 1440 px:

- Teclado: orden de tabulación Saltar al contenido, cabecera,
  Iniciar proyecto, Ver proyectos, Pausar, Planta, Isométrica,
  Explosionada; todos con `:focus-visible` (contorno de 2 px).
  Enter pausa el Hero («Reanudar»); Espacio activa Planta y
  actualiza `aria-pressed`.
- Movimiento reducido (`ui.prefersReducedMotion`): 0
  animaciones; diagrama y leyenda en estado final; control del
  Hero oculto y desactivado; vistas del plano sin transición;
  el puntero no inclina la escena.
- Sin JavaScript: Hero con la solución y las cuatro etapas
  completas; plano en vista isométrica.
- Sin errores ni avisos del sitio en consola.
- Sin desplazamiento horizontal en 320, 390, 768, 1024, 1440 y
  1920 px. Sin scroll hijacking: ninguna animación depende del
  scroll.

### 12.6. Pendiente

- Chromium, Safari y móviles reales (procedimientos en las
  secciones 11.9 y 11.10, ahora sobre la landing:
  http://127.0.0.1:3111/ con `npx next start -H 127.0.0.1 -p
  3111` tras `npm run build`).
- Medir en un equipo con composición por GPU.
- Revisión visual del responsable.
- Aprobar la eliminación de /motion-lab.

### 12.7. Botón magnético en «Iniciar proyecto»

Aprobado por el responsable a partir del prototipo del
laboratorio (sección 10.2). Archivos:
src/components/ui/Button/MagneticButton.tsx y
MagneticButton.module.css. Solo se aplica a la acción
principal del Hero.

- Estructura: el enlace conserva su caja sin aspecto propio y
  es la única zona de clic. La cara visual reutiliza los
  estilos del botón primario, se desplaza con `transform` y
  tiene `pointer-events: none`: desplazada, no mueve ni amplía
  la zona de clic.
- Movimiento: hasta 8 px hacia el puntero (15 % de la
  distancia horizontal al centro y 30 % de la vertical),
  interpolado con requestAnimationFrame; el bucle solo corre
  mientras la cara se mueve y vuelve al centro al salir.
- Solo con puntero fino. El gesto táctil y el movimiento
  reducido no desplazan la cara.
- Hover y foco: el hover se activa desde el enlace; el
  contorno de foco se dibuja en la caja fija, con el radio de
  la píldora.
- Pulsación: la cara no recibe `:active`; la escala de 0,97
  se activa desde el enlace con la propiedad `scale`, que no
  choca con el `transform` del desplazamiento.
- Comprobado en Firefox 161 a 1440 px: desplazamiento de
  7,95 × 5,94 px con el puntero en una esquina; la parte de la
  cara fuera de la caja no responde al clic y la esquina
  opuesta de la caja sí; el clic navega a #contacto; sin
  desplazamiento con el gesto táctil ni con movimiento
  reducido; foco visible de 2 px; sin errores en consola.

### 12.9. Hero ilustrado

Aprobado por el responsable (01/12/2026). Sustituye a B2 en el
Hero. Excepción de dirección de arte en
docs/07-art-direction.md, sección 6.1.

Archivos: src/components/sections/Hero/HeroStage.tsx y
HeroStage.module.css; imágenes en public/assets/images/hero/.

- Capas: mano-izq.png, mano-der.png y centro.png, recortadas
  del lienzo de 1366 × 768 px a su contenido. Cada capa es un
  contenedor que se coloca y hace la salida (`translate`,
  `scale`) con su imagen dentro, que hace la entrada
  (`transform`, opacidad).
- Orden: la ilustración encabeza el Hero y el texto (título,
  descripción y acciones) va debajo, centrado. El escenario va
  primero también en el DOM: el orden visual coincide con el
  del marcado y, como está oculto a lectores de pantalla
  (`aria-hidden`) y no tiene elementos enfocables, la lectura
  y la tabulación empiezan en el título y en «Iniciar
  proyecto».
- Escritorio (≥ 1024 px): todo el Hero cabe en la primera
  pantalla (100svh menos la cabecera), en columna, con
  --space-24 arriba y abajo.
  - Grupo central arriba, centrado con el título. Mide como
    máximo min(654px, 42vw) y se reduce con el alto disponible:
    el escenario cede espacio al texto (`flex-shrink`) hasta un
    ancho de 300 px. Reducida por altura, la imagen es más
    angosta que su capa; la capa ocupa el ancho del escenario y
    la centra.
  - Texto apoyado abajo. La descripción y las acciones van en
    un bloque que mide al menos el alto de la mano izquierda
    menos --space-24: el título queda siempre por encima de las
    manos y lo angosto, entre ellas.
  - Espacio sobrante (pantallas altas): se reparte por igual
    sobre el grupo (`::before` del Hero) y entre el grupo y el
    título (`::after`, colocado entre ambos con `order`). Ese
    separador no supera --space-96 junto con el margen del
    escenario; lo que exceda va arriba.
  - Manos en las esquinas inferiores del Hero (que es su
    bloque de referencia, con `position: relative`, para que
    `overflow-x: clip` las contenga al abrirse). La izquierda
    mide 26vw hasta 1439 px y clamp(260px, 30vw, 520px) desde
    1440 px; la derecha conserva la proporción del lienzo
    (396/542).
  - Pantallas bajas (≤ 720 px de alto): el título usa la escala
    de H2 (--font-size-h2).
- Tableta y móvil (< 1024 px): el escenario reproduce el lienzo
  a todo el ancho (al 140 % y con las manos recortadas en
  móvil) y el texto va debajo. El grupo central se centra en
  el escenario (en el lienzo estaba 33 px a la izquierda del
  centro). El Hero empieza a --space-24 de
  la cabecera y el texto a --space-24 del escenario, para que
  a 375×812 se vean el título y «Iniciar proyecto».
- Medidas (Chromium, build de producción). Separaciones con el
  texto y entre capas medidas sobre píxeles opacos:

  | Tamaño | Todo en la 1.ª pantalla | Grupo | Desvío grupo–título | Sobre el grupo | Grupo–título | Título–manos | Descripción–manos | Botones–manos | Tableta–grupo |
  |---|---|---|---|---|---|---|---|---|---|
  | 1024×768 | Sí | 430 px | 0 | 37 px | 33 px | 97 px | 50 px | 85 px | 325 px |
  | 1280×720 | Sí (título en H2) | 457 px | 0 | 24 px | 21 px | 150 px | 93 px | 148 px | 274 px |
  | 1366×768 | Sí | 402 px | 0 | 24 px | 20 px | 94 px | 114 px | 168 px | 357 px |
  | 1440×900 | Sí | 536 px | 0 | 24 px | 20 px | 106 px | 81 px | 126 px | 352 px |
  | 1920×1080 | Sí | 654 px | 0 | 53 px | 49 px | 171 px | 232 px | 278 px | 436 px |
  | 1920×1200 | Sí | 654 px | 0 | 130 px | 92 px | 171 px | 232 px | 278 px | 475 px |
  | 375×812 | Título e «Iniciar proyecto»; «Ver proyectos» se corta 33 px | 251 px | 0 | 24 px | 136 px | 50 px | 253 px | 380 px | 40 px |

  «Desvío grupo–título»: centro horizontal del grupo menos
  centro del título. «Sobre el grupo»: desde la cabecera.
  «Grupo–título»: del borde inferior de la imagen al de las
  letras del título. En móvil, teléfono–grupo 21 px.
  Sin scroll horizontal en ningún tamaño ni durante la salida.
- Imágenes con next/image (WebP y `srcset` según `sizes`; AVIF
  requeriría `images.formats` en next.config.ts) y `priority`
  en el grupo central y en la mano izquierda. Todas las capas
  tienen sus dimensiones reservadas.
- Pendiente: originales a 2x. Los recortes salen del lienzo de
  1366 × 768 px, así que la imagen más grande que sirve
  next/image mide lo mismo que el recorte (el grupo, 654 px):
  con DPR 2 el navegador pide 1200w o 1920w y recibe 654 px.
- Entrada (CSS, solo con `@media (scripting: enabled)` y sin
  movimiento reducido), --motion-reveal con
  --motion-ease-enter: el grupo central, con opacidad y
  `transform` desde 40 px más abajo; las manos, desde 40 px
  hacia fuera, con retraso --motion-stagger.
- Entrada del texto (aprobada el 02/12/2026, tomada de
  profitize.com.br). Solo CSS; el título se divide en palabras
  en el servidor:
  - Título palabra por palabra: cada palabra entra con
    desenfoque de 16 px a nitidez y de opacidad 0,01 a 1, en
    1,1 s con cubic-bezier(0.25, 1, 0.5, 1) y un retraso de
    120 ms + 45 ms por palabra (índice --i correlativo en las
    dos líneas). Opacidad inicial 0,01 y no 0: con el
    desenfoque se ve igual y deja el título como candidato a LCP
    desde el primer fotograma.
  - Las palabras son elementos en línea (`display: inline`), no
    `inline-block`: así cada línea sigue siendo un solo bloque de
    texto y el título es el candidato a LCP. Como no hay
    `overflow: hidden`, el desenfoque no se recorta; en Chromium
    los fotogramas a 300 y 600 ms son idénticos píxel a píxel a
    los de la versión con `inline-block`.
  - Descripción y acciones, después: desenfoque de 10 px,
    opacidad 0 y 12 px más abajo, en 1,65 s con la misma curva y
    un retraso de 435 ms + 45 ms × --j (0 descripción, 1
    acciones). El desplazamiento va en el contenedor de las
    acciones, no en el botón magnético.
  - Excepción a la sección 5: duraciones, curva y retrasos son
    valores literales, no los tokens --motion-*.
  - Accesibilidad: el título lleva `aria-label` con el texto
    completo y sus líneas `aria-hidden`, para que no se lea
    palabra por palabra.
  - Movimiento reducido: solo un fundido de opacidad de 0,4 s,
    sin desenfoque ni desplazamiento. Sin JavaScript
    (`@media (scripting: enabled)`): el texto visible desde el
    principio.
  - Verificado en Chromium, WebKit y Firefox a 375, 1366 y
    1920 px, con movimiento reducido y sin JavaScript: estado
    final con opacidad 1 y sin desenfoque, sin scroll
    horizontal y sin errores en consola.
- Salida vinculada al scroll, solo desde 1024 px:
  `animation-timeline: scroll(root)` con
  `animation-range: 0 60svh` y curva --motion-ease-flow. Se
  eligió la línea de tiempo del documento y no `view()`: el
  avance es 0 en el scroll 0 y se mueve desde el primer píxel,
  sin depender de la altura del Hero. Valores finales: manos
  ±85 px en horizontal; grupo central −40 px en vertical y
  escala 0,92, sin atenuarse. El texto no tiene salida.
- Sin salida en tableta ni en móvil.
- Sin flotación ni brillo animado: el Hero queda estable al
  terminar la entrada (sección 3).
- Excepción a la sección 12.5 («ninguna animación depende del
  scroll»), solo para la salida del Hero. No es scroll
  hijacking: el scroll no se bloquea, no se suaviza ni se
  alarga la página (sección 10.4).
- Sin soporte de `animation-timeline`, con movimiento reducido
  o sin JavaScript: la composición estática completa.
- Verificación (01/12/2026, build de producción; Chromium y
  WebKit de Playwright 1.65 —WebKit equivale a Safari 27.2— y
  Firefox 159 de Playwright):

  | Comprobación | Chromium | WebKit | Firefox |
  |---|---|---|---|
  | Scroll horizontal (320, 375, 768, 1024, 1280, 1366, 1440, 1920), también con scroll 200 y 500 | 0 | 0 | 0 |
  | Choque manos/texto | No | No | No |
  | Manos completas en la primera pantalla (≥ 1024 px) | Sí | Sí | Sí |
  | `animation-timeline: scroll()` | Sí | Sí | Sí |
  | Entrada: grupo central y después manos; texto sin entrada | Sí | Sí | Sí |
  | Scroll 500 px a 1366×768: manos / grupo / texto | ±85 px / −40 px, 0,92 / opacidad 1 | igual | igual |
  | Movimiento reducido: animaciones / opacidades | 0 / 1 | 0 / 1 | 0 / 1 |
  | Errores en consola | 0 | 0 | 0 |

- Sin soporte de `animation-timeline` (Firefox con
  `layout.css.scroll-driven-animations.enabled` desactivado):
  solo las entradas; a 500 px de scroll todo sigue con
  opacidad 1 y sin desplazamiento.
- Lighthouse 13 (rendimiento, Chromium 1255):

  | | Móvil (412×823, DPR 1,75) | Escritorio (1350×940) |
  |---|---|---|
  | Puntuación | 100 | 100 |
  | LCP | 0,9 s, título | 0,2 s, título |
  | CLS | 0 | 0 |
  | TBT | 40 ms | 0 ms |
  | centro.png | 640 px, WebP, 37,5 KB | 640 px, WebP, 37,5 KB |
  | mano-izq.png | 640 px, WebP, 17,9 KB | 384 px, WebP, 14,6 KB |
  | mano-der.png | 384 px, WebP, 13,6 KB | 384 px, WebP, 13,6 KB |

  Pruebas descartadas: con las palabras en `inline-block` cada
  una era un bloque propio, más pequeño que el grupo central,
  que pasaba a ser el LCP en móvil: 3,1 s simulados con la red
  lenta de Lighthouse (0,2 s observados en local), tanto con la
  opacidad inicial del título en 0 (puntuación 94) como en 0,01
  (puntuación 93).
- `sizes` del grupo central en móvil: 67vw coincide con su ancho
  real (251 px a 375 px). Con DPR 1,75 hacen falta 439 px y
  next/image sirve 640w, porque los anchos por defecto saltan de
  384 a 640. Descartado añadir 480 a `images.imageSizes` en
  next.config.ts: el ahorro (unos 15 KB) no justifica cambiar la
  configuración global de imágenes.
- FPS durante el scroll, Chromium sin interfaz con la CPU
  limitada 4 veces (intervalos de `requestAnimationFrame`,
  6 s de rueda):

  | | Página completa | Hero, vaivén 0–600 px |
  |---|---|---|
  | 1366×768 | 59,8 FPS; 1 > 20 ms; máx. 33 ms | 60,0; 0; 17 ms |
  | 1920×1080 | 59,8; 1; 33 ms | 60,0; 0; 17 ms |
  | 375×812 | 60,0; 0; 17 ms | 60,0; 0; 17 ms |

  Las animaciones vinculadas al scroll corren en el compositor:
  la limitación de CPU no las afecta. Pendiente: medir en un
  equipo con GPU y en un móvil real.

### 12.10. «Cómo trabajamos»: B2 fuera del Hero

Aprobado por el responsable (01/12/2026). B2 se traslada sin
cambios a una sección propia, después de Servicios.

Archivos: src/components/sections/Process/Process.tsx,
ProcessFlow.tsx y ProcessFlow.module.css (antes
Hero/HeroFlow.*).

- Contexto oscuro, como en el Hero. Título «Cómo trabajamos»,
  sin etiqueta sobre el título, como el resto de las secciones
  (docs/05-design-system.md, sección 4.2).
  No figura en la navegación.
- Composición: título en 5 de 12 columnas y diagrama en 7
  desde 1024 px, con el máximo de 48rem; en móvil, uno debajo
  del otro.
- Línea de tiempo, leyenda, control de pausa, suspensión fuera
  de pantalla y movimiento reducido sin cambios (sección
  12.1). Como la sección queda bajo el pliegue, la animación
  empieza al tener el 40 % del diagrama en pantalla.
- Etapas pendientes de la leyenda al 80 % de opacidad, antes
  55 % (02/12/2026): con 55 % el índice verde quedaba en
  2,91:1 sobre Midnight y no cumplía WCAG AA para texto de
  12 px; con 80 % llega a 4,71:1 (texto blanco 10,72:1).
- Pendiente: repetir las mediciones de la sección 12.4 en la
  nueva posición.

### 12.11. Destacados: tarjetas apiladas

Aprobado por el responsable (02/12/2026), tomado de la sección
de proyectos de profitize.com.br. Sustituye a la composición de
tres capturas por proyecto. Excepción de dirección de arte en
docs/07-art-direction.md, sección 6.2.

Archivos: src/components/sections/Featured/Featured.tsx
(tarjetas, componente de servidor), FeaturedStack.tsx (apilado,
componente de cliente) y Featured.module.css.

- Estructura: una lista ordenada con una tarjeta por proyecto.
  Cada tarjeta tiene una franja superior de 64 px con el nombre
  y el tipo de proyecto (el tipo se oculta en móvil), la
  descripción y las características como etiquetas (fuente de
  cuerpo a 14 px, en una línea desde 1024 px), un monitor
  con la captura principal de escritorio y un teléfono
  superpuesto con la captura móvil. La captura secundaria de
  escritorio deja de mostrarse; sigue en content/projects.ts.
- Sin enlace «Ver en vivo» ni logotipos: content/projects.ts no
  tiene URL públicas ni logotipos de los clientes.
- Apilado: las tarjetas son `position: sticky`, con `top:
  --stack-top + --i × --peek` (--peek: 46 px en móvil y 20 px
  desde 1024 px): las franjas de las anteriores asoman
  apiladas. Altura clamp(480px, 100svh − --stack-top − 64px,
  660px); en móvil es una altura mínima, para que el texto no
  se recorte. Un espacio vacío de un tercio de tarjeta tras la
  última permite que el apilado se vea quieto antes de salir:
  el sticky solo usa la caja de contenido de la lista.
- Scroll vinculado con requestAnimationFrame, sin scroll
  hijacking: FeaturedStack calcula en cada fotograma cuánto
  cubre cada tarjeta a la anterior (0–1) y escribe la suma de
  las siguientes en --cover. La tarjeta cubierta se reduce a
  1 − --cover × 0,035 (`scale`, origen arriba) y una capa negra
  la oscurece hasta min(0,5, --cover × 0,22). El listener es
  pasivo y solo está activo mientras la lista está en pantalla
  (IntersectionObserver). React no se renderiza por fotograma.
- La captura del monitor entra con un zoom de 1,08 a 1
  vinculado a su aparición (`animation-timeline: view()`, de
  `entry 0%` a `cover 35%`); sin soporte, no hay zoom.
- Movimiento reducido: el script no se ejecuta, la tarjeta no
  tiene sombra ni capa de oscurecido y no hay zoom; el sticky se
  mantiene.
- Valores literales tomados de Profitize (0,035, 0,22, 0,5, el
  las sombras), no de los tokens --motion-*. El brillo de marca
  sube del 26 % de Profitize al 40 % para que se perciba sobre
  Midnight; el texto secundario mantiene al menos 6,51:1 en el
  centro del brillo.
- Verificación (02/12/2026, build de producción; Chromium,
  WebKit y Firefox de Playwright a 375, 1366 y 1920 px):
  - Con las dos tarjetas apiladas, la primera queda fija en
    104 px, reducida al 96,5 % y oscurecida al 22 %; la
    segunda, en 124 px (150 px en móvil). Igual en los tres
    navegadores.
  - Sin scroll horizontal, sin errores en consola y sin texto
    recortado dentro de las tarjetas.
  - Movimiento reducido: sticky sin escala ni oscurecido.
  - FPS durante el scroll del apilado, Chromium con la CPU
    limitada 4 veces: 58,8 (1366×768), 56,5 (1920×1080) y 60,0
    (375×812); ningún fotograma > 50 ms.
  - Lighthouse 13: rendimiento y accesibilidad 100 en móvil y
    escritorio; LCP 0,9 s y 0,2 s (título), CLS 0.
