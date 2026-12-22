-- Marca de último cambio puesta por el servidor: permite bajar solo lo nuevo en vez de todo el historial.
alter table public.movimientos add column if not exists act timestamptz not null default now();

create or replace function public.marcar_act() returns trigger
language plpgsql set search_path to '' as $$
begin new.act := clock_timestamp(); return new; end $$;
revoke all on function public.marcar_act() from public, anon, authenticated;

drop trigger if exists movimientos_act on public.movimientos;
create trigger movimientos_act before insert or update on public.movimientos
  for each row execute function public.marcar_act();

create index if not exists movimientos_familia_act_idx on public.movimientos (familia_id, act);
