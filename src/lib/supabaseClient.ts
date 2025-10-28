import { createClient, type SupabaseClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

let supabase: SupabaseClient | null = null;

// Función para verificar si la URL parece válida antes de intentar usarla.
const isValidSupabaseUrl = (url: string | undefined): url is string => {
  if (!url) return false;
  return url.startsWith('http://') || url.startsWith('https://');
}

// Solo inicializamos el cliente si las variables existen y la URL es válida.
// Esto previene que la aplicación se caiga si el .env no está configurado o tiene valores incorrectos.
if (isValidSupabaseUrl(supabaseUrl) && supabaseAnonKey) {
  try {
    supabase = createClient(supabaseUrl, supabaseAnonKey);
  } catch (e) {
    console.error("Fallo al inicializar el cliente de Supabase.", e);
    supabase = null; // Nos aseguramos que supabase sea null si hay un error inesperado.
  }
} else {
    console.warn("Las variables de entorno de Supabase no están configuradas o la URL no es válida. El envío del formulario estará deshabilitado.");
}

export { supabase };
