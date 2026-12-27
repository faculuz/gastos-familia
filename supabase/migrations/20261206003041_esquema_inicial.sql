create table public.familias (
  id uuid primary key default gen_random_uuid(),
  nombre text not null default 'Mi familia' check (char_length(nombre) <= 40),
  codigo text not null unique,
  ajustes jsonb not null default '{}'::jsonb,
  creado_por uuid references auth.users(id) on delete set null,
  creado timestamptz not null default now()
);

create table public.familia_usuarios (
  familia_id uuid not null references public.familias(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  unido timestamptz not null default now(),
  primary key (familia_id, user_id)
);
create index familia_usuarios_user_idx on public.familia_usuarios(user_id);

create table public.movimientos (
  id text primary key check (char_length(id) between 6 and 40),
  familia_id uuid not null references public.familias(id) on delete cascade,
  tipo text not null check (tipo in ('gasto','ingreso','transferencia')),
  monto numeric(14,2) not null check (monto > 0),
  monto_destino numeric(14,2) check (monto_destino > 0),
  moneda text not null default 'UYU' check (moneda in ('UYU','USD')),
  categoria text check (char_length(categoria) <= 40),
  cuenta text not null check (char_length(cuenta) <= 40),
  cuenta_destino text check (char_length(cuenta_destino) <= 40),
  quien text not null default '' check (char_length(quien) <= 30),
  fecha date not null,
  nota text not null default '' check (char_length(nota) <= 140),
  autor uuid references auth.users(id) on delete set null default auth.uid(),
  creado timestamptz not null default now(),
  editado timestamptz
);
create index movimientos_familia_fecha_idx on public.movimientos(familia_id, fecha desc);

create function public.es_miembro(f uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from familia_usuarios where familia_id = f and user_id = auth.uid());
$$;

alter table public.familias enable row level security;
alter table public.familia_usuarios enable row level security;
alter table public.movimientos enable row level security;

create policy familias_leer on public.familias for select to authenticated using (public.es_miembro(id));
create policy familias_editar on public.familias for update to authenticated using (public.es_miembro(id)) with check (public.es_miembro(id));
create policy fu_leer on public.familia_usuarios for select to authenticated using (public.es_miembro(familia_id));
create policy fu_salir on public.familia_usuarios for delete to authenticated using (user_id = auth.uid());
create policy mov_leer on public.movimientos for select to authenticated using (public.es_miembro(familia_id));
create policy mov_crear on public.movimientos for insert to authenticated with check (public.es_miembro(familia_id));
create policy mov_editar on public.movimientos for update to authenticated using (public.es_miembro(familia_id)) with check (public.es_miembro(familia_id));
create policy mov_borrar on public.movimientos for delete to authenticated using (public.es_miembro(familia_id));

create function public.crear_familia(p_nombre text default 'Mi familia', p_ajustes jsonb default '{}'::jsonb)
returns public.familias language plpgsql security definer set search_path = public as $$
declare f familias; c text;
begin
  if auth.uid() is null then raise exception 'no autenticado'; end if;
  loop
    c := upper(substr(md5(gen_random_uuid()::text || clock_timestamp()::text), 1, 6));
    exit when not exists (select 1 from familias where codigo = c);
  end loop;
  insert into familias(nombre, codigo, ajustes, creado_por)
    values (left(coalesce(nullif(trim(p_nombre),''),'Mi familia'),40), c, coalesce(p_ajustes,'{}'::jsonb), auth.uid()) returning * into f;
  insert into familia_usuarios(familia_id, user_id) values (f.id, auth.uid());
  return f;
end $$;

create function public.unirse_familia(p_codigo text)
returns public.familias language plpgsql security definer set search_path = public as $$
declare f familias;
begin
  if auth.uid() is null then raise exception 'no autenticado'; end if;
  select * into f from familias where codigo = upper(trim(p_codigo));
  if f.id is null then raise exception 'codigo_invalido'; end if;
  insert into familia_usuarios(familia_id, user_id) values (f.id, auth.uid()) on conflict do nothing;
  return f;
end $$;

revoke all on function public.crear_familia(text, jsonb) from public, anon;
revoke all on function public.unirse_familia(text) from public, anon;
revoke all on function public.es_miembro(uuid) from public, anon;
grant execute on function public.crear_familia(text, jsonb) to authenticated;
grant execute on function public.unirse_familia(text) to authenticated;
grant execute on function public.es_miembro(uuid) to authenticated;

alter publication supabase_realtime add table public.movimientos;
alter publication supabase_realtime add table public.familias;
