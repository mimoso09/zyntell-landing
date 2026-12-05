# Design

<!-- impeccable:design-schema 1 -->

## Mundo visual

**Estudio técnico de automatización, en claro.** La página se lee como una herramienta de ingeniería: papel blanco, líneas de 1px, tipografía precisa, etiquetas monoespaciadas y el flujo de automatización visible funcionando. Sustituye al mundo previo de "rotulación mexicana" (agosto 2026) por decisión del cliente: necesitaba transmitir agencia de tecnología que vende automatizaciones, sin perder cercanía con negocios pequeños.

Por qué claro y no oscuro: las plataformas que venden automatización (Zapier, Stripe, Make, n8n) son claras. El oscuro se lee corporativo e intimidante para un negocio local; el claro sirve a las dos audiencias del PRODUCT.md a la vez.

**Lo que comunica "tecnología" aquí no es el color** — son cuatro palancas: tipografía precisa + monoespaciada, líneas de 1px en vez de bordes gruesos, diagramas de flujo con nodos y estados, y marcas de tiempo/estado en vivo.

## Color

Estrategia: **neutros claros + azul de marca + oro de marca como acento**, con verde funcional para estados.

| Rol | Token | Hex |
|---|---|---|
| Papel (superficie) | `--color-papel` | `#ffffff` |
| Nube (fondo alterno) | `--color-nube` | `#f6f8fb` |
| Línea 1px | `--color-linea` | `#e3e8ef` |
| Azul Zyntell (marca) | `--color-rotulo` | `#123b6b` |
| Oro Zyntell (marca) | `--color-oro` | `#e4b62c` |
| Verde estado | `--color-exito` | `#10b981` |
| Tinta texto | `--color-slate` | `#0f1b2e` |
| Texto secundario | `--color-slate-suave` | `#5a6b85` |

Fondos tenues para nodos y estados: `--color-exito-tenue`, `--color-oro-tenue`, `--color-azul-tenue`.

El oro es el diferenciador: casi todas las webs de automatización son azul + cian. El acento dorado distingue sin dejar de verse técnico.

Contraste medido en navegador: titular 17.26:1, textos secundarios 5.09–5.42:1. Todo por encima de 4.5:1.

## Tipografía

- **Manrope** (`--font-tecnica`, clase `.tecnica`) — geométrica precisa, para titulares. `font-extrabold` con `letter-spacing: -0.022em`.
- **JetBrains Mono** (`--font-mono`, clase `.mono`) — etiquetas, marcas de tiempo, estados y metadatos. Es lo que da carácter de herramienta.
- **Archivo** (`--font-archivo`) — cuerpo de texto.

Bungee y Yellowtail siguen cargadas pero ya no se usan en la página; quedan del mundo anterior.

## Componentes

- `.tarjeta-tec` — borde 1px, radio 10px, sombra suave. Nunca bordes gruesos ni sombras macizas.
- `.boton-tec` / `.boton-tec-borde` — **en `@layer components`** para que `hidden` de Tailwind gane sobre `display` (si no, el CTA se cuela en el navbar móvil).
- `.latido` — punto de estado en vivo.
- `.rejilla-tecnica` — superficie limpia. **Sin rejilla de fondo**: el detector la marca como firma de interfaz generada por IA y tiene razón.

## Composición

Nueve secciones, alternando `papel` y `nube`, separadas por `border-b border-linea`:

1. **HeroTec** — argumento + el flujo de automatización (mensaje → IA 1.9s → cita agendada → Completado). El flujo es lo que vende automatización sin decirlo.
2. **DemoChat** — panel de conversaciones; derriba "el bot atiende mal" antes de pedir el clic.
3. **Agente** — dolor + capacidades en tarjetas + privacidad.
4. **Services** ("Más allá del WhatsApp") — los cinco servicios NO-WhatsApp, en tarjetas con acento oro.
5. **HowItWorks** — riel de proceso numerado.
6. **UseCases** — placas compactas de sector.
7. **Pricing** — tres planes; el destacado (Premium) con borde azul de 2px y etiqueta oro.
8. **FAQ** — acordeón nativo en tarjeta.
9. **FinalCTA** — banda azul sólida de cierre.

## Movimiento

El contenido nunca depende de JavaScript para ser visible (`.revela` es CSS con `animation-fill-mode: both`). Momentos: entrada del hero, punto de estado latiendo, cambio entre conversaciones del panel. Respeta `prefers-reduced-motion`.

## Superficies del navegador

Tematizadas: selección azul claro, scrollbar redondeada gris, caret azul de marca, foco azul 2px.

## Honestidad (heredada de PRODUCT.md)

- Todo dato de conversación y de flujo es ficticio y está etiquetado "Demostración con datos ficticios".
- Cero testimonios, logos de clientes o casos citables: no existen, no se inventan.
- No se muestran métricas de resultados no medidas.

## Pendiente

- Logo real de Zyntell: hoy es SVG reconstruido en `src/components/MarcaZyntell.tsx`.
- Componentes del mundo anterior sin uso: `Hero.tsx`, `Navbar.tsx`, `AgenteEnVivo.tsx`, `MarcaZyntell` sigue en uso.
