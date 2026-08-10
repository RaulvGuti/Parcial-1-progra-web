# Revisión del código

## Puntos revisados
- **Separación de responsabilidades:** `supabase.js` solo configura el cliente y documenta el DDL;
  `app.js` concentra CRUD y agente; `styles.css` no contiene lógica; `index.html` no contiene JS
  inline.
- **Consistencia de nombres:** las funciones de las herramientas del agente respetan exactamente los
  nombres pedidos en Serie III (`consultarDesafio`, `verificarEstadoEntrega`, `solicitarMentor`).
- **Manejo de errores:** toda llamada a Supabase desestructura `{ data, error }` y corta el flujo
  mostrando un mensaje si `error` está presente (ver `cargarEquipos`, `cargarDesafios`,
  `cargarEntregas`, `cargarEvaluaciones`, y las tres herramientas del agente).
- **Sin dependencias innecesarias:** no se usó ningún framework ni bundler; el único paquete externo
  es `@supabase/supabase-js` vía CDN, tal como pide el enunciado.
- **Responsividad:** verificado el breakpoint `max-width: 640px` en `styles.css` (navegación se
  reorganiza, el chat reduce su alto).
- **Seguridad básica:** RLS habilitado en todas las tablas; las políticas de este entregable
  académico son abiertas y se documenta explícitamente en `DECISIONES.md` que deben restringirse con
  `auth.uid()` antes de un uso en producción real.

## Pendientes identificados (no bloqueantes para el alcance de Serie III)
- Falta de autenticación de roles (organizador/juez/mentor) — documentado como ambigüedad en
  Serie I y como alcance no implementado en `DECISIONES.md`.
- El motor de intención del agente es por patrones, no un LLM real — documentado en
  `evidencias/analisis-agente.md`.
