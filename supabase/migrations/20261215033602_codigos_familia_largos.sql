create or replace function public.nuevo_codigo() returns text language plpgsql volatile set search_path = public as $$
declare a text := 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'; b bytea; c text; i int;
begin
  loop
    b := extensions.gen_random_bytes(10); c := '';
    for i in 0..9 loop c := c || substr(a, (get_byte(b, i) % 31) + 1, 1); end loop;
    exit when not exists (select 1 from familias where codigo = c);
  end loop;
  return c;
end $$;
revoke all on function public.nuevo_codigo() from public, anon, authenticated;

create or replace function public.crear_familia(p_nombre text default 'Mi familia', p_ajustes jsonb default '{}'::jsonb)
returns public.familias language plpgsql security definer set search_path = public as $$
declare f familias;
begin
  if auth.uid() is null then raise exception 'no autenticado'; end if;
  insert into familias(nombre, codigo, ajustes, creado_por)
    values (left(coalesce(nullif(trim(p_nombre),''),'Mi familia'),40), nuevo_codigo(), coalesce(p_ajustes,'{}'::jsonb), auth.uid()) returning * into f;
  insert into familia_usuarios(familia_id, user_id) values (f.id, auth.uid());
  return f;
end $$;

create or replace function public.unirse_familia(p_codigo text)
returns public.familias language plpgsql security definer set search_path = public as $$
declare f familias;
begin
  if auth.uid() is null then raise exception 'no autenticado'; end if;
  select * into f from familias where codigo = upper(regexp_replace(coalesce(p_codigo,''), '[^A-Za-z0-9]', '', 'g'));
  if f.id is null then raise exception 'codigo_invalido'; end if;
  insert into familia_usuarios(familia_id, user_id) values (f.id, auth.uid()) on conflict do nothing;
  return f;
end $$;

update familias set codigo = nuevo_codigo() where length(codigo) < 10;
