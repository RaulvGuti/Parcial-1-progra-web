# CHECKLIST — Serie III

## Requisitos generales
- [x] Solución funcional publicada en repositorio de GitHub
- [x] Código fuente completo (HTML, CSS, JS)
- [x] README.md con instrucciones de instalación y uso
- [x] CHECKLIST.md (este archivo)
- [x] DECISIONES.md con justificación técnica
- [x] Carpeta `evidencias/` con los 4 documentos requeridos

## Frontend
- [x] HTML5 estructurado/semántico (`header`, `nav`, `main`, `section`, `footer`)
- [x] CSS3 con variables, Flexbox y Grid
- [x] Diseño responsivo (breakpoint móvil probado)
- [x] JavaScript Vanilla ES6+ (sin frameworks)
- [x] Vistas por módulo: Equipos, Desafíos, Entregas, Evaluaciones, Chat del agente

## Backend / Base de datos (Supabase)
- [x] DDL para `equipos (id, nombre, lider_id, estado_entrega)`
- [x] DDL para `desafios (id, titulo, descripcion, rubrica)`
- [x] DDL para `entregas (id, equipo_id, desafio_id, repo_url, timestamp_entrega)`
- [x] DDL para `evaluaciones (id, entrega_id, juez_id, puntuacion, comentarios)`
- [x] Tabla de soporte `solicitudes_mentor` para la herramienta `solicitarMentor`
- [x] Trigger que actualiza `estado_entrega` al registrar una entrega
- [x] Row Level Security habilitado con políticas básicas

## CRUD implementado
- [x] Alta y listado de equipos
- [x] Alta y listado de desafíos
- [x] Alta y listado de entregas (con selects poblados dinámicamente)
- [x] Alta y listado de evaluaciones

## Agente de IA — HackaBot
- [x] Widget de chat funcional integrado en el dashboard
- [x] Herramienta `consultarDesafio(id)`
- [x] Herramienta `verificarEstadoEntrega(equipo_id)`
- [x] Herramienta `solicitarMentor(equipo_id, area, descripcion)`
- [x] Filtro de temas fuera de contexto (según system prompt de Serie II)
- [x] Motor de detección de intención por patrones sobre el texto del usuario

## Evidencias
- [x] `evidencias/analisis-agente.md`
- [x] `evidencias/plan-de-trabajo.md`
- [x] `evidencias/revision-codigo.md`
- [x] `evidencias/evidencia-funcionamiento.md`
