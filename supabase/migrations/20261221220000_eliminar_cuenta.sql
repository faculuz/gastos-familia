-- Borra la cuenta de quien la llama. Si era la única persona de una familia, se borra también
-- esa familia con todos sus movimientos (ON DELETE CASCADE). Si queda alguien más, los datos
-- de la familia siguen y solo se corta el vínculo con esta persona (autor y creado_por en NULL).
create or replace function public.eliminar_cuenta()
returns void
language plpgsql
security definer
set search_path to 'public'
as $$
declare yo uuid := auth.uid();
begin
  if yo is null then raise exception 'no autenticado'; end if;
  -- Bloquear las familias evita que dos personas se borren (o alguien se una) al mismo tiempo.
  perform 1 from familias
    where id in (select familia_id from familia_usuarios where user_id = yo)
    order by id for update;
  delete from familias f
    where exists (select 1 from familia_usuarios u where u.familia_id = f.id and u.user_id = yo)
      and not exists (select 1 from familia_usuarios u where u.familia_id = f.id and u.user_id <> yo);
  delete from auth.users where id = yo;
end $$;

revoke all on function public.eliminar_cuenta() from public, anon;
grant execute on function public.eliminar_cuenta() to authenticated;
