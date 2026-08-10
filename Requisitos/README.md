# HackathonRL — Panel de Gestión

Aplicación web para la gestión de un Hackathon universitario de la Universidad Rafael Landívar,
desarrollada como Serie III de la Evaluación Parcial de Programación Web.

## Stack

- **Frontend:** HTML5 semántico, CSS3 (variables, Flexbox, Grid, responsivo), JavaScript Vanilla (ES6+)
- **Backend / BD:** Supabase (PostgreSQL) vía `@supabase/supabase-js` (CDN)
- **Agente de IA:** HackaBot, chatbot en JS con 3 herramientas (function-calling simulado sobre Supabase)

## Estructura del proyecto

```
hackathon-app/
├── index.html          # Dashboard principal (Equipos, Desafíos, Entregas, Evaluaciones, Chat)
├── styles.css           # Estilos globales
├── supabase.js          # Cliente Supabase + DDL de tablas (comentado)
├── app.js                # CRUD + motor del agente HackaBot
├── README.md
├── CHECKLIST.md
├── DECISIONES.md
└── evidencias/
    ├── analisis-agente.md
    ├── plan-de-trabajo.md
    ├── revision-codigo.md
    └── evidencia-funcionamiento.md
```

## Puesta en marcha

1. Crea un proyecto en [supabase.com](https://supabase.com).
2. Abre el **SQL Editor** y ejecuta el bloque DDL que está comentado al final de `supabase.js`
   (crea las tablas `equipos`, `desafios`, `entregas`, `evaluaciones`, `solicitudes_mentor`, el
   trigger de estado y las políticas de RLS).
3. En `supabase.js`, reemplaza `SUPABASE_URL` y `SUPABASE_ANON_KEY` con los valores de tu proyecto
   (**Project Settings → API**).
4. Abre `index.html` con Live Server (o cualquier servidor estático). No requiere build ni instalación
   de dependencias.

## Módulos del dashboard

| Vista | Función |
|---|---|
| Equipos | Registrar equipos y visualizar su estado de entrega |
| Desafíos | Publicar desafíos con descripción y rúbrica |
| Entregas | Registrar la entrega de un equipo (repo de GitHub) para un desafío |
| Evaluaciones | Registrar la puntuación y comentarios de un juez sobre una entrega |
| HackaBot | Chat con el agente de IA del evento |

## Agente HackaBot

Simula el comportamiento definido por el *system prompt* del proyecto (Serie II): responde solo temas
del evento, no pre-califica proyectos y no revela evaluaciones privadas. Implementa 3 herramientas:

- `consultarDesafio(desafio_id)`
- `verificarEstadoEntrega(equipo_id)`
- `solicitarMentor(equipo_id, area_ayuda, descripcion)`

El motor de intención detecta patrones en el mensaje del usuario (por ejemplo `"desafío <id>"` o
`"estado de mi equipo <id>"`) y ejecuta la herramienta correspondiente contra Supabase, devolviendo
una respuesta en lenguaje natural. Ver detalle en `evidencias/analisis-agente.md`.

## Publicación en GitHub

```bash
git init
git add .
git commit -m "feat: initial hackathon management dashboard with HackaBot agent"
git branch -M main
git remote add origin <URL_DE_TU_REPOSITORIO>
git push -u origin main
```
