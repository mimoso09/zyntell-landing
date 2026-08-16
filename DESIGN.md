# Design

<!-- impeccable:design-schema 1 -->

## Mundo visual

**Rotulación comercial mexicana pintada a mano.** La landing es el letrero pintado del propio negocio, no otra landing de IA. Todo se compone como señalética de local: lámina crema como suelo, tintas planas saturadas, letra de rotulista con filete y sombra maciza, bandas pintadas de borde a borde. El anti-referente explícito es el look que cualquier IA genera por defecto (fondo oscuro, degradados azul→morado, glassmorphism, glows, orbes) — nada de eso aparece.

Seed de dirección: `56205077`, candidato "Rotulación" (IMPECCABLE'S PICK, elegido por el usuario sobre la tirada). Contrato completo en el comentario HTML al inicio de `src/app/layout.tsx`.

## Color

Estrategia: **paleta completa, cuatro roles planos.** Sin degradados en ningún elemento. Fondo claro, decidido desde la escena real (lámina pintada a la luz del día).

| Rol | Token | Hex |
|---|---|---|
| Lámina (suelo) | `--color-lamina` | `#f2ece0` |
| Muro (suelo alterno) | `--color-muro` | `#e5dbc7` |
| Lámina honda (bordes) | `--color-lamina-honda` | `#d9cdb4` |
| Rótulo (tinta principal) | `--color-rotulo` | `#123b6b` |
| Rótulo hondo | `--color-rotulo-hondo` | `#0b2545` |
| Oro (filete, acento) | `--color-oro` | `#e4b62c` |
| Oro hondo | `--color-oro-hondo` | `#b98d16` |
| Sangre (acción, sello) | `--color-sangre` | `#c4392b` |
| Tinta (texto) | `--color-tinta` | `#1a1613` |
| Tinta suave (texto 2º) | `--color-tinta-suave` | `#5a5148` |
| Verde WhatsApp | `--color-verde-whats` | `#128c4a` |

Contraste verificado ≥4.5:1 en todo el texto de cuerpo; el texto secundario sobre superficie de color se tinta desde el tono, nunca gris genérico. El acento sobre esmalte rojo va en crema, no en oro (el oro sobre rojo caía a ~3.3:1).

## Tipografía

Tres voces, todas autoservidas vía `next/font/google`:

- **Bungee** (`--font-bungee`) — el palo gordo del rotulista. Voz de display única. Clases `.letrero` (con filete oro + sombra roja), `.letrero-claro` (sobre banda azul), `.letrero-seco` (sin sombra, para subtítulos y datos). **`.letrero-claro` debe declarar `font-family` explícito**: sin él cae a la letra de texto llevando puesta la sombra.
- **Yellowtail** (`--font-pincel`) — la segunda voz, el pincel cursivo de la línea de especialidad. Clases `.pincel` (rojo), `.pincel-oro`, `.pincel-claro` (crema, para sobre rojo). **No redefinir `--font-pincel` en `@theme`**: next/font ya lo declara en `<html>`; una redefinición circular rompe la voz en toda la página.
- **Archivo** (`--font-archivo`) — la letra de texto. Cuerpo, listas, controles.

`line-height` de `.letrero-seco` = 1.2 a propósito: con menos, los acentos y tildes del español se recortan bajo cualquier truncado.

## Materiales

Materia autoral, no degradados:

- `.fachada` / `.fachada-azul` — lámina con grano de brocha (turbulencia fractal SVG, frecuencia asimétrica `0.85 0.014` para estría direccional).
- `.canto` — borde remachado de lámina montada (remaches por radial-gradient repetido).
- `.lamina` / `.muro` / `.tabla-azul` — texturas sutiles de estría y punteado.
- `.filete` — el remate oro + rojo del rótulo.
- `.marco-rotulo` / `.vitrina` — marcos macizos azul/oro/azul, sin sombra difusa (una sombra difusa convierte una pieza montada en mockup flotante, que la tesis rechaza).
- `.esquinas` — filetes de esquina ornamentales en oro.
- `.colgante` — el placard ABIERTO que cuelga en la puerta.
- `.placa` / `.placa-oro` — etiquetas esmaltadas. **Viven en `@layer components`** para no ganar sobre las utilidades `hidden` de Tailwind (si no, rompen el menú móvil).

## Composición

Regla dura: **nunca rejillas de tarjetas idénticas como estructura de página.** Cada sección tiene un ritmo propio. Estructura consolidada (9 secciones; una versión previa tenía 12 con el mensaje del bot repetido en 7 y la automatización general escondida en 1):

- Hero — fachada rotulada montada, con el agente contestando en vivo
- DemoChat — panel de conversaciones (va 2º: derriba la objeción "el bot atiende mal" antes de pedir el clic)
- **Agente** (`Agente.tsx`, id `soluciones`) — funde dolor + solución + garantía en una narrativa: titular de Problemas → chips de dolor → azulejos de capacidades en damero azul/oro → banda "y todo es tuyo" con los dos puntos de privacidad únicos (base de datos aislada, tu número). Dashboard y control humano viven solo aquí, no repetidos.
- **Services** (`Services.tsx`, "Más allá del WhatsApp", id `servicios`) — banda azul protagonista con los cinco servicios NO-WhatsApp (procesos, web, apps, video, consultoría). Eleva la amplitud del estudio, que antes era una lista escondida; excluye el agente estrella (ya cubierto arriba).
- HowItWorks — riel numerado (la secuencia sí es información)
- UseCases — directorio compacto de placas icono+nombre (sin descripción por sector)
- Pricing — dos tableros; el destacado en azul con marco; nota de que los planes son del agente y lo demás se cotiza a medida
- FAQ — acordeón nativo
- FinalCTA — banda roja a sangre con luz cruzando la lámina

Cortado por repetición: la vieja sección Benefits (cifras 100%/24/7/−60%/+40%, la más redundante). Sus capacidades reales ya se dicen en hero y en la sección del agente.

## Movimiento

Un momento autorizado, no efectos dispersos. **El contenido nunca depende de JavaScript para ser visible** (`.revela` usa animación CSS con `animation-fill-mode: both`; ninguna sección se oculta con `opacity:0` esperando un IntersectionObserver). Momentos: entrada del hero, aparición escalonada de los mensajes del agente hasta el sello "Cita agendada", cambio entre conversaciones del panel, luz cruzando la lámina del CTA, parpadeo del foco. Respeta `prefers-reduced-motion`.

## Superficies del navegador

Tematizadas desde la paleta, ninguna con default: `::selection` (oro), scrollbar (rótulo sobre muro), `caret-color` (sangre), `:focus-visible` (oro 3px), `text-underline-offset`, y `tabular-nums` en cifras.

## Prohibiciones heredadas del craft floor

- Sin texto en degradado.
- Sin "eyebrow"/kicker sobre los titulares (la jerarquía la da la escala; la guía de un plan va dentro del cuerpo de la tarjeta).
- Sin glass ni glows.
- Fuente del sistema jamás como voz de display.

## Honestidad (heredada de PRODUCT.md)

- Las cifras −60% y +40% llevan etiqueta visible "Estimación" y nota al pie; 100% y 24/7 son capacidades reales sin marca.
- Todo dato de conversación es ficticio y está etiquetado "Demostración con datos ficticios".
- Cero testimonios, logos de clientes o casos citables: no existen, no se inventan.

## Pendiente (techo sin alcanzar, no defectos)

- Marquesina/toldo y desgaste de pintura: recursos del mundo aún sin usar.
- Remaches del canto: cuadrados; redondos con punto de luz leerían mejor.
- Logo real de Zyntell: la marca vive hoy en `src/components/MarcaZyntell.tsx` (SVG reconstruido). Sustituir por el archivo oficial cuando esté disponible.
