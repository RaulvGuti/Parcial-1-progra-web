# Plan de trabajo

| # | Tarea | Entregable |
|---|---|---|
| 1 | Diseño del modelo de datos (DDL) en Supabase | `supabase.js` (bloque SQL) |
| 2 | Configuración del cliente Supabase vía CDN | `supabase.js` |
| 3 | Maquetado del dashboard (HTML semántico + navegación por vistas) | `index.html` |
| 4 | Estilos globales, variables CSS y responsivo | `styles.css` |
| 5 | CRUD de Equipos y Desafíos | `app.js` |
| 6 | CRUD de Entregas (con relación a equipos/desafíos) y Evaluaciones | `app.js` |
| 7 | Motor del agente HackaBot y sus 3 herramientas | `app.js` |
| 8 | Widget de chat integrado en el dashboard | `index.html`, `app.js`, `styles.css` |
| 9 | Documentación (README, CHECKLIST, DECISIONES) | raíz del proyecto |
| 10 | Evidencias y publicación en GitHub | `evidencias/`, repositorio remoto |

## Orden de ejecución sugerido para el evaluador
1. Ejecutar el DDL de `supabase.js` en el SQL Editor de Supabase.
2. Configurar `SUPABASE_URL` / `SUPABASE_ANON_KEY`.
3. Abrir `index.html`.
4. Registrar un desafío → registrar un equipo → registrar una entrega → registrar una evaluación.
5. Probar el chat de HackaBot con los IDs generados.
