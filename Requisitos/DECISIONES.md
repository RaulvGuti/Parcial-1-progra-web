# DECISIONES.md — Justificación técnica

## 1. Stack tecnológico
Se eligió **HTML5 + CSS3 + JavaScript Vanilla** en lugar de un framework (React/Vue) porque el
alcance del proyecto (RNF5 — Mantenibilidad y Modularidad) pide un código "estructurado de forma
limpia" y fácilmente integrable con APIs externas, sin la sobrecarga de un build tool. Esto también
facilita que el proyecto se ejecute directamente abriendo `index.html`, sin pasos de compilación.

## 2. Supabase como backend
Supabase se usó como capa de PostgreSQL + autenticación porque:
- Cumple RNF1 (RBAC / Auth) mediante Supabase Auth y RLS a nivel de tabla.
- Expone un cliente JS vía CDN, evitando levantar un servidor propio (arquitectura "modular y
  sencilla" solicitada).
- Permite migrar fácilmente el control de acceso de "políticas abiertas" (usadas aquí para
  simplificar la evaluación académica) a políticas basadas en `auth.uid()` sin cambiar el resto del
  código.

## 3. Modelo de datos
- Se agregó la tabla `solicitudes_mentor` (no pedida explícitamente en el enunciado de tablas, pero
  necesaria) para dar soporte real a la herramienta `solicitarMentor` del agente, siguiendo el
  resultado esperado descrito en Serie II ("confirmación del ticket... o estado en cola de espera").
- Se agregó un trigger (`marcar_equipo_entregado`) que actualiza `equipos.estado_entrega` al
  insertar una fila en `entregas`, automatizando el escenario Given-When-Then de "caso exitoso"
  descrito en Serie I sin requerir lógica adicional en el frontend.

## 4. Diseño del agente HackaBot
El agente se implementó como un **motor de intención basado en patrones (simulado)** en lugar de
integrarlo con una API de LLM externa, por dos razones:
- Evita depender de una API key externa para que el evaluador pueda ejecutar el proyecto sin
  configuración adicional.
- El código deja claramente separada la lógica de las 3 herramientas (`consultarDesafio`,
  `verificarEstadoEntrega`, `solicitarMentor`) de la lógica de detección de intención, de modo que
  reemplazar el motor simulado por una llamada real a la API de Anthropic (`tool_use`) solo requiere
  sustituir la función `procesarMensajeAgente` — las 3 herramientas ya son funciones JS reutilizables.
- El *system prompt* de Serie II se documentó como constante (`HACKABOT_SYSTEM_PROMPT`) y sus reglas
  (no responder fuera de contexto, no pre-calificar, no revelar evaluaciones privadas) se
  implementaron como reglas explícitas del motor.

## 5. Estilos
Se usaron **CSS Variables** para centralizar la paleta institucional y facilitar cambios de marca,
junto con **Grid** para las tarjetas de listado (responsive automático con `auto-fill`/`minmax`) y
**Flexbox** para la barra de navegación y los formularios en línea.

## 6. Alcance no implementado (fuera del límite de la Serie III)
- Autenticación de usuarios por rol (organizador/juez/mentor/participante) — se documenta como
  ambigüedad en Serie I y queda fuera del alcance funcional mínimo pedido en Serie III.
- Integración real con un LLM externo — ver punto 4.
