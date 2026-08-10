// ============================================================
// supabase.js — Configuración de Supabase para HackathonRL
// ============================================================

const SUPABASE_URL = "https://brebcyanabqxvtnhiuqk.supabase.co"; // Reemplaza con tu URL
const SUPABASE_ANON_KEY = "sb_publishable_VdGoFFlLuVPlTToOmPcFIQ_rdbhR_LB";               // Reemplaza con tu Anon Key

// Inicialización indicando el esquema personalizado 'hackathon'
const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  db: { schema: 'hackathon' }
});
