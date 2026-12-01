-- Fase 2: leads do formulário de piloto. Só o servidor (service role) escreve e lê.
create table if not exists public.pilot_leads (
  id           uuid primary key default gen_random_uuid(),
  created_at   timestamptz not null default now(),
  nome         text not null,
  empresa      text not null,
  email        text not null,
  whatsapp     text not null,
  cargo        text,
  area_faixa   text,
  ref          text,
  contacted_at timestamptz
);

alter table public.pilot_leads enable row level security;
-- Sem policy nenhuma: anon e authenticated não leem nem escrevem.
revoke all on table public.pilot_leads from anon, authenticated;

-- Conferência diária manual: leads ainda sem contato.
-- select created_at, nome, empresa, email, whatsapp, cargo, area_faixa, ref
--   from public.pilot_leads where contacted_at is null order by created_at;

-- Se a tabela já tiver sido criada sem a coluna email (versão anterior deste
-- arquivo), o `create table if not exists` acima não altera nada; isto garante
-- a coluna. Leads antigos ficam com email nulo.
alter table public.pilot_leads add column if not exists email text;
