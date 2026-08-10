// ============================================================
// app.js — Lógica de la aplicación + motor del agente HackaBot
// ============================================================

// ------------------------------------------------------------
// 1. NAVEGACIÓN ENTRE VISTAS
// ------------------------------------------------------------
const views = ["equipos", "desafios", "entregas", "evaluaciones", "chat"];

function showView(viewName) {
  views.forEach((v) => {
    document.getElementById(`view-${v}`).classList.toggle("hidden", v !== viewName);
    document.getElementById(`nav-${v}`).classList.toggle("active", v === viewName);
  });
  if (viewName === "equipos") cargarEquipos();
  if (viewName === "desafios") cargarDesafios();
  if (viewName === "entregas") cargarEntregas();
  if (viewName === "evaluaciones") cargarEvaluaciones();
}

document.querySelectorAll("nav [data-view]").forEach((btn) => {
  btn.addEventListener("click", () => showView(btn.dataset.view));
});

// ------------------------------------------------------------
// 2. CRUD — EQUIPOS
// ------------------------------------------------------------
async function cargarEquipos() {
  const cont = document.getElementById("lista-equipos");
  cont.innerHTML = "<p class='muted'>Cargando equipos...</p>";
  const { data, error } = await supabaseClient.from("equipos").select("*").order("created_at");
  if (error) return (cont.innerHTML = `<p class="error">Error: ${error.message}</p>`);
  cont.innerHTML = data.length
    ? data.map(renderEquipoCard).join("")
    : "<p class='muted'>Aún no hay equipos registrados.</p>";
}

function renderEquipoCard(e) {
  const badge = e.estado_entrega === "Entregado" ? "badge-success" : "badge-pending";
  return `
    <div class="card">
      <div class="card-header">
        <h3>${e.nombre}</h3>
        <span class="badge ${badge}">${e.estado_entrega}</span>
      </div>
      <p class="muted small">ID: ${e.id}</p>
    </div>`;
}

document.getElementById("form-equipo").addEventListener("submit", async (ev) => {
  ev.preventDefault();
  const nombre = document.getElementById("input-nombre-equipo").value.trim();
  if (!nombre) return;
  const { error } = await supabaseClient.from("equipos").insert({ nombre });
  if (error) return alert("Error al crear equipo: " + error.message);
  ev.target.reset();
  cargarEquipos();
});

// ------------------------------------------------------------
// 3. CRUD — DESAFÍOS
// ------------------------------------------------------------
async function cargarDesafios() {
  const cont = document.getElementById("lista-desafios");
  cont.innerHTML = "<p class='muted'>Cargando desafíos...</p>";
  const { data, error } = await supabaseClient.from("desafios").select("*").order("created_at");
  if (error) return (cont.innerHTML = `<p class="error">Error: ${error.message}</p>`);
  cont.innerHTML = data.length
    ? data.map((d) => `
      <div class="card">
        <h3>${d.titulo}</h3>
        <p>${d.descripcion}</p>
        <p class="muted small"><strong>Rúbrica:</strong> ${d.rubrica}</p>
        <p class="muted small">ID: ${d.id}</p>
      </div>`).join("")
    : "<p class='muted'>No hay desafíos publicados.</p>";
}

document.getElementById("form-desafio").addEventListener("submit", async (ev) => {
  ev.preventDefault();
  const titulo = document.getElementById("input-titulo-desafio").value.trim();
  const descripcion = document.getElementById("input-desc-desafio").value.trim();
  const rubrica = document.getElementById("input-rubrica-desafio").value.trim();
  if (!titulo || !descripcion) return;
  const { error } = await supabaseClient.from("desafios").insert({ titulo, descripcion, rubrica });
  if (error) return alert("Error al crear desafío: " + error.message);
  ev.target.reset();
  cargarDesafios();
});

// ------------------------------------------------------------
// 4. CRUD — ENTREGAS
// ------------------------------------------------------------
async function poblarSelectsEntrega() {
  const selectEquipo = document.getElementById("select-equipo-entrega");
  const selectDesafio = document.getElementById("select-desafio-entrega");

  const [{ data: equipos }, { data: desafios }] = await Promise.all([
    supabaseClient.from("equipos").select("id, nombre"),
    supabaseClient.from("desafios").select("id, titulo"),
  ]);

  selectEquipo.innerHTML = (equipos && equipos.length > 0)
    ? `<option value="" disabled selected>Seleccione un equipo...</option>` + equipos.map((e) => `<option value="${e.id}">${e.nombre}</option>`).join("")
    : `<option value="" disabled selected>No hay equipos registrados</option>`;

  selectDesafio.innerHTML = (desafios && desafios.length > 0)
    ? `<option value="" disabled selected>Seleccione un desafío...</option>` + desafios.map((d) => `<option value="${d.id}">${d.titulo}</option>`).join("")
    : `<option value="" disabled selected>No hay desafíos registrados</option>`;
}

async function cargarEntregas() {
  await poblarSelectsEntrega();
  const cont = document.getElementById("lista-entregas");
  cont.innerHTML = "<p class='muted'>Cargando entregas...</p>";
  const { data, error } = await supabaseClient
    .from("entregas")
    .select("*, equipos(nombre), desafios(titulo)")
    .order("timestamp_entrega", { ascending: false });
  if (error) return (cont.innerHTML = `<p class="error">Error: ${error.message}</p>`);
  cont.innerHTML = data.length
    ? data.map((e) => `
      <div class="card">
        <h3>${e.equipos?.nombre ?? "Equipo"} → ${e.desafios?.titulo ?? "Desafío"}</h3>
        <p><a href="${e.repo_url}" target="_blank" rel="noopener">${e.repo_url}</a></p>
        <p class="muted small">Entregado: ${new Date(e.timestamp_entrega).toLocaleString("es-GT")}</p>
        <p class="muted small">ID Entrega: ${e.id}</p>
      </div>`).join("")
    : "<p class='muted'>No hay entregas registradas.</p>";
}

document.getElementById("form-entrega").addEventListener("submit", async (ev) => {
  ev.preventDefault();
  const equipo_id = document.getElementById("select-equipo-entrega").value;
  const desafio_id = document.getElementById("select-desafio-entrega").value;
  const repo_url = document.getElementById("input-repo-entrega").value.trim();
  if (!equipo_id || !desafio_id || !repo_url) return;
  const { error } = await supabaseClient.from("entregas").insert({ equipo_id, desafio_id, repo_url });
  if (error) return alert("Error al registrar entrega: " + error.message);
  ev.target.reset();
  cargarEntregas();
});

// ------------------------------------------------------------
// 5. CRUD — EVALUACIONES
// ------------------------------------------------------------
async function poblarSelectEvaluacion() {
  const select = document.getElementById("select-entrega-evaluacion");
  
  const { data, error } = await supabaseClient
    .from("entregas")
    .select("id, equipos(nombre), desafios(titulo)");

  if (error || !data || data.length === 0) {
    select.innerHTML = `<option value="" disabled selected>No hay entregas para evaluar</option>`;
    return;
  }

  select.innerHTML = 
    `<option value="" disabled selected>Seleccione una entrega...</option>` +
    data.map((e) => `<option value="${e.id}">${e.equipos?.nombre ?? "Equipo"} — ${e.desafios?.titulo ?? "Desafío"}</option>`).join("");
}

async function cargarEvaluaciones() {
  await poblarSelectEvaluacion();
  const cont = document.getElementById("lista-evaluaciones");
  cont.innerHTML = "<p class='muted'>Cargando evaluaciones...</p>";
  const { data, error } = await supabaseClient
    .from("evaluaciones")
    .select("*, entregas(equipos(nombre), desafios(titulo))")
    .order("created_at", { ascending: false });
  if (error) return (cont.innerHTML = `<p class="error">Error: ${error.message}</p>`);
  cont.innerHTML = data.length
    ? data.map((ev) => `
      <div class="card">
        <h3>${ev.entregas?.equipos?.nombre ?? "Equipo"} — ${ev.puntuacion} pts</h3>
        <p class="muted small">${ev.entregas?.desafios?.titulo ?? ""}</p>
        <p>${ev.comentarios ?? ""}</p>
      </div>`).join("")
    : "<p class='muted'>No hay evaluaciones registradas.</p>";
}

document.getElementById("form-evaluacion").addEventListener("submit", async (ev) => {
  ev.preventDefault();
  const entrega_id = document.getElementById("select-entrega-evaluacion").value;
  const puntuacion = parseFloat(document.getElementById("input-puntuacion").value);
  const comentarios = document.getElementById("input-comentarios").value.trim();
  if (!entrega_id || isNaN(puntuacion)) return;
  const { error } = await supabaseClient.from("evaluaciones").insert({ entrega_id, puntuacion, comentarios });
  if (error) return alert("Error al registrar evaluación: " + error.message);
  ev.target.reset();
  cargarEvaluaciones();
});

// ============================================================
// 6. AGENTE DE IA — HackaBot
// ============================================================
const HACKABOT_SYSTEM_PROMPT = `Eres "HackaBot", el asistente virtual oficial de la Hackathon de
Innovación Tecnológica de la Universidad Rafael Landívar. Respondes de forma profesional, clara,
empática y concisa. Solo respondes sobre reglas del evento, agenda, guía de desafíos y consejos de
desarrollo. Si la pregunta está fuera de contexto, indicas amablemente que solo puedes ayudar con
temas de la Hackathon. No emites juicios de valor ni pre-calificas proyectos. No modificas datos sin
confirmación del usuario y no revelas evaluaciones privadas de los jueces.`;

// --- Herramienta 1: consultarDesafio(id) ---
async function consultarDesafio(desafio_id) {
  const { data, error } = await supabaseClient.from("desafios").select("*").eq("id", desafio_id).maybeSingle();
  if (error || !data) return { ok: false, mensaje: "No encontré un desafío con ese ID especifico." };
  return { ok: true, data };
}

// --- Herramienta 2: verificarEstadoEntrega(equipo_id) ---
async function verificarEstadoEntrega(equipo_id) {
  const { data: equipo, error } = await supabaseClient
    .from("equipos").select("*").eq("id", equipo_id).maybeSingle();
  if (error || !equipo) return { ok: false, mensaje: "No se localizó un equipo con ese ID." };

  const { data: entrega } = await supabaseClient
    .from("entregas").select("*").eq("equipo_id", equipo_id)
    .order("timestamp_entrega", { ascending: false }).limit(1).maybeSingle();

  return {
    ok: true,
    nombre: equipo.nombre,
    estado: equipo.estado_entrega,
    fecha: entrega ? new Date(entrega.timestamp_entrega).toLocaleString("es-GT") : null,
  };
}

// --- Herramienta 3: solicitarMentor(equipo_id, area, descripcion) ---
async function solicitarMentor(equipo_id, area_ayuda, descripcion) {
  const { data, error } = await supabaseClient
    .from("solicitudes_mentor")
    .insert({ equipo_id, area_ayuda, descripcion })
    .select().single();
  if (error) return { ok: false, mensaje: "Error al generar ticket: " + error.message };
  return { ok: true, ticket: data.id, estado: data.estado };
}

// --- Motor de intención mejorado para el agente de IA ---
async function procesarMensajeAgente(texto) {
  const t = texto.toLowerCase().trim();

  // 1. Filtro de contexto fuera de tema
  const temasValidos = [
    "desafio", "desafío", "entrega", "equipo", "mentor", "hackathon",
    "reglamento", "agenda", "puntuacion", "puntuación", "evaluacion", "evaluación",
    "hola", "ayuda", "ver", "listar", "ticket", "soporte"
  ];
  const esRelevante = temasValidos.some((k) => t.includes(k));
  if (!esRelevante) {
    return "Solo puedo ayudarte con temas relacionados a la Hackathon de la Universidad Rafael Landívar (desafíos, entregas, equipos y mentorías). ¿En qué te puedo colaborar?";
  }

  // 2. Búsqueda/Consulta de Desafíos (Tool 1)
  if (t.includes("desafio") || t.includes("desafío")) {
    const matchUuid = t.match(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i);
    
    if (matchUuid) {
      const res = await consultarDesafio(matchUuid[0]);
      if (!res.ok) return res.mensaje;
      return `📋 **${res.data.titulo}**\n${res.data.descripcion}\n\n**Rúbrica:** ${res.data.rubrica}`;
    }

    const { data: lista, error } = await supabaseClient.from("desafios").select("id, titulo");
    if (error || !lista || lista.length === 0) {
      return "Actualmente no existen desafíos cargados en el sistema.";
    }

    let msg = "📌 **Desafíos publicados en la Hackathon:**\n";
    lista.forEach((d) => {
      msg += `• **${d.titulo}**\n  ID: \`${d.id}\`\n`;
    });
    msg += "\n*Escribe 'desafío <ID>' para ver el detalle de cualquiera.*";
    return msg;
  }

  // 3. Verificación de Estado de Entrega (Tool 2)
  if (t.includes("estado") || t.includes("entrega")) {
    const matchUuid = t.match(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i);
    if (matchUuid) {
      const res = await verificarEstadoEntrega(matchUuid[0]);
      if (!res.ok) return res.mensaje;
      return res.estado === "Entregado"
        ? `✅ El equipo **${res.nombre}** ya envió su proyecto (${res.fecha}).`
        : `⏳ El equipo **${res.nombre}** continúa en estado "Pendiente".`;
    }

    const { data: listaEquipos } = await supabaseClient.from("equipos").select("id, nombre, estado_entrega");
    if (!listaEquipos || listaEquipos.length === 0) {
      return "No hay equipos registrados aún.";
    }

    let msg = "👥 **Equipos y estados de entrega:**\n";
    listaEquipos.forEach((eq) => {
      msg += `• **${eq.nombre}** [${eq.estado_entrega}]\n  ID: \`${eq.id}\`\n`;
    });
    msg += "\n*Usa 'estado <ID_EQUIPO>' para una verificación específica.*";
    return msg;
  }

  // 4. Asistencia de Mentorías (Tool 3)
  if (t.includes("mentor") || t.includes("soporte") || t.includes("ticket")) {
    const matchUuid = t.match(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i);
    if (matchUuid) {
      const res = await solicitarMentor(matchUuid[0], "General", "Solicitud técnica desde HackaBot");
      if (!res.ok) return res.mensaje;
      return `🎟️ **Ticket de mentoría creado exitosamente.**\nID Ticket: \`${res.ticket}\`\nEstado: **${res.estado}**. Un mentor acudirá a su mesa a la brevedad.`;
    }
    return "Para asignarte un mentor, por favor indica la palabra 'mentor' acompañada del ID de tu equipo.";
  }

  // 5. Saludo por defecto
  if (t.includes("hola") || t.includes("ayuda")) {
    return "¡Hola! Soy HackaBot 🤖, el asistente oficial de la Hackathon URL.\n\nPuedo ayudarte con:\n1. Consultar información de desafíos.\n2. Verificar el estado de entrega de tu equipo.\n3. Solicitar la asistencia de un mentor.\n\n¿Qué deseas consultar?";
  }

  return "Puedo ayudarte a revisar desafíos, chequear estados de entrega o solicitar un mentor. ¿En qué área tienes duda?";
}

// --- UI del chat ---
const chatBody = document.getElementById("chat-body");
const chatForm = document.getElementById("chat-form");
const chatInput = document.getElementById("chat-input");

function pintarMensaje(texto, autor) {
  const div = document.createElement("div");
  div.className = `chat-msg ${autor}`;
  div.innerHTML = texto.replace(/\n/g, "<br>");
  chatBody.appendChild(div);
  chatBody.scrollTop = chatBody.scrollHeight;
}

chatForm.addEventListener("submit", async (ev) => {
  ev.preventDefault();
  const texto = chatInput.value.trim();
  if (!texto) return;
  pintarMensaje(texto, "user");
  chatInput.value = "";
  pintarMensaje("Escribiendo...", "bot typing");
  const respuesta = await procesarMensajeAgente(texto);
  chatBody.querySelector(".typing")?.remove();
  pintarMensaje(respuesta, "bot");
});

// ------------------------------------------------------------
// 7. INICIO
// ------------------------------------------------------------
showView("equipos");
pintarMensaje("¡Hola! Soy HackaBot 🤖, el asistente de la Hackathon URL. ¿En qué puedo ayudarte?", "bot");