# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Dos audiencias de igual prioridad, ambas en México y en español:

1. **Dueños de negocios locales pequeños** — barberías, estéticas, dentistas, consultorios, restaurantes. El dueño contesta su propio WhatsApp, no es técnico, y evalúa la decisión desde el teléfono entre clientes. Su trabajo: dejar de perder clientes por mensajes sin responder sin tener que aprender herramientas nuevas.
2. **PyMEs con equipo** — clínicas, inmobiliarias, servicios profesionales (abogados, contadores). Tienen personal, más volumen y procesos con más pasos. Su trabajo: quitarle carga repetitiva al equipo y no perder prospectos en el traspaso.

La landing debe servir a ambos sin excluir a ninguno: ni tan simple que la PyME lo vea insuficiente, ni tan corporativo que el dueño de barbería sienta que no es para él.

## Product Purpose

Zyntell es un estudio de soluciones con IA. Su producto estrella es el **agente de IA para WhatsApp**: un asistente que responde a clientes 24/7 en lenguaje natural, agenda citas, sincroniza con Google Calendar y opera sobre una base de conocimiento del negocio, con un dashboard privado desde el que el dueño supervisa conversaciones y puede tomar el control.

Alrededor de ese producto ofrece automatización de procesos, páginas web y landings, aplicaciones y dashboards a medida, contenido y video con IA, y consultoría.

Éxito de la landing: que el visitante solicite una demo o cotización **por WhatsApp**. Ese es el único evento de conversión real hoy.

## Positioning

No revende ni instala herramientas genéricas: diseña, implementa y conecta la solución al negocio concreto. Lo que un competidor no puede copiar honestamente:

- Cada negocio tiene **base de datos aislada** — la información no se mezcla entre clientes.
- Usa **el número de WhatsApp Business del propio negocio**, no un número compartido.
- **Modo IA / Humano**: el dueño toma el control de cualquier conversación con un clic y el asistente espera hasta que le indiquen retomar.

## Operating Context

- El cliente conserva su número de WhatsApp Business actual; se vincula, no se reemplaza.
- Arranque mediante un formulario inicial que levanta servicios, precios, horarios y flujos de atención.
- Implementación típica en menos de una semana, según la complejidad de los flujos.
- Operación diaria desde un dashboard privado con usuario y contraseña.
- Buena parte de la audiencia evalúa desde el móvil; el móvil no es un caso secundario.

## Capabilities and Constraints

Confirmado y funcionando:

- Bot de WhatsApp activo 24/7 con base de conocimiento del negocio
- Dashboard privado protegido con usuario y contraseña
- Agenda de citas integrada con sincronización a Google Calendar
- Modo IA / Humano con toma de control manual
- Notificaciones automáticas y flujos personalizados
- Fallback: si la IA no puede responder con precisión, avisa al equipo en lugar de dejar al cliente sin atención

Restricciones y hechos:

- Tres planes: **Básico**, **Profesional** y **Premium**. **Sin precios públicos** — el CTA es cotizar, no comprar.
- Contacto principal: WhatsApp (`wa.me/524791359611`). Secundario: `soporte@zyntell.com.mx`.
- Calendly está declarado en la configuración pero **sin configurar** (`"#"`). No enlazar hasta que exista.
- Stack existente: Next.js 16 (App Router), React 19, Tailwind v4, Framer Motion, lucide-react.
- Todo el texto vive centralizado en `src/config/brand.ts`. El contenido se edita ahí, no dentro de los componentes.
- Despliegue: push a GitHub y publicación manual desde Easypanel sobre VPS de Hostinger. No hay despliegue automático.

Sin decidir:

- Si los precios se harán públicos.

## Brand Commitments

- Nombre: **Zyntell**. Dominio `zyntell.com.mx`.
- Idioma: español de México, en toda la interfaz.
- Existe un **logo oficial** que el dueño posee pero que aún no está en el repositorio: `public/` solo contiene los SVG por defecto de Next.js. La marca hoy se representa únicamente con texto.

## Evidence on Hand

Disponible (pendiente de entregar al repositorio):

- **Logo de Zyntell** — existe, el dueño lo tiene.
- **Capturas del dashboard privado** — el dueño puede aportarlas; son material real y son la prueba más fuerte que tiene el producto hoy.

Advertencias que el trabajo futuro debe respetar:

- Las cifras de la sección Beneficios (100% respuestas al instante, 24/7, −60% carga operativa, +40% más citas confirmadas) son **estimaciones propias del negocio, no resultados medidos con clientes**. Deben presentarse como expectativa o capacidad del sistema, nunca como resultados verificados ni con formato de estudio de caso.
- **No existen clientes citables, logos de clientes, testimonios ni casos de estudio.** No inventarlos, ni sugerirlos con marcadores de posición que parezcan reales.
- Los ejemplos por sector (barberías, clínicas, restaurantes…) son casos de uso previstos, no clientes actuales.

## Product Principles

1. **WhatsApp es el producto y el canal.** Es el producto estrella y la única conversión real; el resto del catálogo lo respalda, no compite con él.
2. **Le hablamos al dueño, no al departamento de sistemas.** Lenguaje llano, sin jerga de IA. Si una frase necesita explicación técnica, está mal escrita.
3. **Una sola página para dos tamaños de negocio.** La barbería y la clínica deben reconocerse ambas, sin diluir el mensaje en generalidades.
4. **No se fabrican pruebas.** Sin testimonios, logos ni cifras verificadas mientras no existan. Las estimaciones se nombran como estimaciones.
5. **El control humano y el aislamiento de datos son producto, no letra pequeña.** Son la respuesta directa al miedo de "un bot hablando con mis clientes".
