-- Rodar uma vez no SQL Editor do Supabase (projeto novo ou de outra conta).
create table if not exists public.aprovacao_conteudo (
  id bigint generated always as identity primary key,
  cliente text not null,          -- = codigo do config.js
  post_id text not null,
  status text not null,           -- aprovado | ajuste | comentario
  comment text,
  created_at timestamptz not null default now()
);
create index if not exists aprovacao_conteudo_cliente_idx on public.aprovacao_conteudo (cliente, created_at desc);

alter table public.aprovacao_conteudo enable row level security;
drop policy if exists "anon insere" on public.aprovacao_conteudo;
drop policy if exists "anon le" on public.aprovacao_conteudo;
create policy "anon insere" on public.aprovacao_conteudo for insert to anon with check (true);
create policy "anon le" on public.aprovacao_conteudo for select to anon using (true);
