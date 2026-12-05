-- Habilita el cambio de logo desde el panel de administrador.
-- Ejecutar una sola vez en Supabase → SQL Editor.

-- 1) Columna donde se guarda la URL del logo (NULL = usar /logo.jpg)
alter table public.config add column if not exists logo_url text;

-- 2) Bucket público para las imágenes del logo
insert into storage.buckets (id, name, public)
values ('branding', 'branding', true)
on conflict (id) do update set public = true;

-- 3) Cualquiera puede ver el logo; solo los admins pueden subir/cambiar/borrar
drop policy if exists "branding lectura publica" on storage.objects;
create policy "branding lectura publica"
  on storage.objects for select
  using (bucket_id = 'branding');

drop policy if exists "branding admin insert" on storage.objects;
create policy "branding admin insert"
  on storage.objects for insert to authenticated
  with check (
    bucket_id = 'branding'
    and exists (select 1 from public.admins a where a.id = auth.uid())
  );

drop policy if exists "branding admin update" on storage.objects;
create policy "branding admin update"
  on storage.objects for update to authenticated
  using (
    bucket_id = 'branding'
    and exists (select 1 from public.admins a where a.id = auth.uid())
  );

drop policy if exists "branding admin delete" on storage.objects;
create policy "branding admin delete"
  on storage.objects for delete to authenticated
  using (
    bucket_id = 'branding'
    and exists (select 1 from public.admins a where a.id = auth.uid())
  );

-- 4) Nombre y subtítulo de la feria editables (NULL = valores por defecto)
alter table public.config add column if not exists nombre_feria text;
alter table public.config add column if not exists subtitulo_feria text;
