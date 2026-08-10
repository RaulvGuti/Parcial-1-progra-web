# Análisis del agente — HackaBot

## Rol
Copiloto virtual de la Hackathon: reduce la carga operativa de organizadores resolviendo dudas sobre reglas, listando o detallando desafíos, verificando estados de entrega y canalizando solicitudes de mentoría.

## Entradas que reconoce
- Saludos / solicitudes de ayuda genéricas: `"hola"`, `"ayuda"`.
- Consultas generales o específicas de desafíos: `"desafíos disponibles"`, `"desafío"` o `"desafío <id>"`.
- Consultas generales o específicas del estado de entrega: `"ver estado de entregas"`, `"estado"` o `"estado equipo <id>"`.
- Solicitudes de mentoría: `"necesito un mentor"`, `"soporte"`, `"ticket"` o `"mentor equipo <id>"`.
- Cualquier tema fuera de la Hackathon → respuesta de redirección sin ejecutar herramientas.

## Herramientas y su mapeo a la base de datos

| Herramienta | Tabla(s) consultada(s) | Tipo de operación |
|---|---|---|
| `consultarDesafio(desafio_id)` | `desafios` | `SELECT` por `id` (o lista general) |
| `verificarEstadoEntrega(equipo_id)` | `equipos`, `entregas` | `SELECT` general o filtrado por `id` |
| `solicitarMentor(equipo_id, area, descripcion)` | `solicitudes_mentor` | `INSERT` |

## Reglas de comportamiento (derivadas del system prompt)
1. Responde únicamente sobre reglas del evento, agenda, desafíos y consejos técnicos.
2. Si la consulta está fuera de contexto, redirige amablemente sin intentar responderla.
3. No emite juicios de valor ni pre-califica proyectos.
4. No modifica datos sin que la acción sea explícitamente solicitada por el usuario (todas las escrituras del agente son inserciones, nunca `UPDATE` o `DELETE` directos).
5. No expone puntuaciones ni comentarios de `evaluaciones` — el agente no consulta esa tabla.

## Limitación conocida
El motor de intención funciona mediante un parser determinista basado en inclusión de cadenas/palabras clave y expresiones regulares sobre texto libre. Reconoce variaciones de fraseo y consultas generales (como ver listas completas si no se pasa un ID), pero no procesa lenguaje natural ambiguo o complejo. Se documenta como decisión de diseño en `DECISIONES.md` — es sustituible por una API/SDK real con `tool_use` de un LLM manteniendo la misma interfaz de herramientas.