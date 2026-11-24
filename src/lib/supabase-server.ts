import { createClient, type SupabaseClient } from "@supabase/supabase-js";

// Cliente exclusivo de servidor (rotas /api). Usa a service role key, variável
// SEM prefixo NEXT_PUBLIC_, que ignora RLS. Nunca importar em componente client.
// A tabela `users` não deve ter policy de leitura para a chave anon
// (ver supabase/fase1-rls.sql).
let client: SupabaseClient | null = null;

// Criado sob demanda para não derrubar o `next build` quando a variável
// só existe em runtime.
export function getSupabaseAdmin(): SupabaseClient {
  if (client) return client;

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceKey) {
    throw new Error(
      "NEXT_PUBLIC_SUPABASE_URL e SUPABASE_SERVICE_ROLE_KEY são obrigatórias no servidor",
    );
  }

  client = createClient(url, serviceKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  return client;
}
