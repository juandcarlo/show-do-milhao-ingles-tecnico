-- ============================================================================
-- SHOW DO MILHÃO TECH (AV2 INGLÊS TÉCNICO - CIÊNCIA DA COMPUTAÇÃO)
-- Script SQL para criação/atualização da tabela `leaderboard` no Supabase
-- (Login simplificado apenas com Nome do Jogador + Realtime habilitado)
-- ============================================================================

create table if not exists public.leaderboard (
  id uuid default gen_random_uuid() primary key,
  player_name text not null,
  matricula text default 'VIP',
  score integer not null default 0,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Caso a tabela já exista com `matricula` obrigatória, torna a coluna opcional:
alter table public.leaderboard alter column matricula drop not null;
alter table public.leaderboard alter column matricula set default 'VIP';

-- Índice para acelerar a busca do Top 10 ordenado pelo maior prêmio
create index if not exists idx_leaderboard_score_desc
  on public.leaderboard (score desc, created_at asc);

-- Habilitar Row Level Security (RLS)
alter table public.leaderboard enable row level security;

-- Políticas públicas para leitura, inserção e atualização em tempo real
drop policy if exists "Permitir leitura pública do ranking" on public.leaderboard;
create policy "Permitir leitura pública do ranking"
  on public.leaderboard for select using (true);

drop policy if exists "Permitir inserção pública de pontuação" on public.leaderboard;
create policy "Permitir inserção pública de pontuação"
  on public.leaderboard for insert with check (true);

drop policy if exists "Permitir atualização pública de pontuação" on public.leaderboard;
create policy "Permitir atualização pública de pontuação"
  on public.leaderboard for update using (true) with check (true);

-- Habilitar Supabase Realtime na tabela leaderboard para atualizações instantâneas
alter publication supabase_realtime add table public.leaderboard;
