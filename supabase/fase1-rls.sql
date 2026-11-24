-- Fase 1 (hotfix): a tabela `users` só é lida/escrita pelo servidor (service role).
-- REVISAR antes de rodar no SQL Editor do Supabase. Idempotente.
-- Contexto: antes, qualquer visitante com a chave anon podia ler o registro
-- (e as respostas do questionário) de um e-mail já cadastrado.

alter table public.users enable row level security;

-- Remove TODAS as policies existentes (inclusive as que liberam anon).
do $$
declare p record;
begin
  for p in select policyname from pg_policies where schemaname = 'public' and tablename = 'users'
  loop
    execute format('drop policy %I on public.users', p.policyname);
  end loop;
end $$;

-- Sem policy nenhuma, anon e authenticated não leem nem escrevem.
revoke all on table public.users from anon, authenticated;

-- Conferência (deve voltar 0 linhas):
-- select * from pg_policies where schemaname = 'public' and tablename = 'users';
