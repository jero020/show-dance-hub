-- Show Dance Hub · esquema del MVP
-- Se aplica solo con `npm run db:start` / `npm run db:reset` (Supabase CLI).

create table if not exists sedes (
  id text primary key,
  nombre text not null,
  direccion text not null default '',
  mapa_url text
);

create table if not exists clases (
  id uuid primary key default gen_random_uuid(),
  estilo text not null,
  nivel text not null check (nivel in ('Principiante', 'Intermedio', 'Avanzado', 'Todos')),
  profesor text not null,
  sede_id text not null references sedes (id),
  dia smallint not null check (dia between 1 and 7), -- 1 = lunes ... 7 = domingo
  hora_inicio time not null,
  duracion_min smallint not null default 60 check (duracion_min between 15 and 240),
  activa boolean not null default true,
  creada_en timestamptz not null default now()
);
create index if not exists clases_dia_hora on clases (dia, hora_inicio);

create table if not exists planes (
  id text primary key,
  nombre text not null,
  descripcion text not null default '',
  precio_cop integer not null check (precio_cop > 0),
  activo boolean not null default true
);

create table if not exists matriculas (
  id uuid primary key default gen_random_uuid(),
  referencia text not null unique,
  nombre text not null check (char_length(nombre) between 3 and 120),
  documento text not null check (char_length(documento) between 5 and 15),
  telefono text not null check (char_length(telefono) between 7 and 16),
  correo text not null check (char_length(correo) <= 160),
  sede_id text not null references sedes (id),
  plan_id text not null references planes (id),
  valor_cop integer not null,
  acepta_datos boolean not null check (acepta_datos),
  estado text not null default 'pendiente' check (estado in ('pendiente', 'pagada', 'cancelada')),
  creada_en timestamptz not null default now()
);

-- Seguridad por fila: el público solo puede LEER la cartelera y los planes,
-- y solo puede CREAR matrículas (nunca leerlas ni modificarlas).
-- La academia gestiona todo desde el panel de Supabase (Table Editor).
alter table sedes enable row level security;
alter table clases enable row level security;
alter table planes enable row level security;
alter table matriculas enable row level security;

drop policy if exists "lectura publica sedes" on sedes;
create policy "lectura publica sedes" on sedes for select to anon, authenticated using (true);

drop policy if exists "lectura publica clases" on clases;
create policy "lectura publica clases" on clases for select to anon, authenticated using (activa);

drop policy if exists "lectura publica planes" on planes;
create policy "lectura publica planes" on planes for select to anon, authenticated using (activo);

drop policy if exists "crear matricula" on matriculas;
create policy "crear matricula" on matriculas for insert to anon, authenticated
  with check (estado = 'pendiente');
