-- Datos de EJEMPLO. Cámbialos por los reales (o edítalos luego en Table Editor).
insert into sedes (id, nombre, direccion, mapa_url) values
  ('sede-1', 'Sede 1', 'Dirección por confirmar', null),
  ('sede-2', 'Sede 2', 'Dirección por confirmar', null)
on conflict (id) do nothing;

insert into planes (id, nombre, descripcion, precio_cop) values
  ('plan-2', 'Mensual · 2 clases por semana', '8 clases al mes en cualquier sede', 120000),
  ('plan-3', 'Mensual · 3 clases por semana', '12 clases al mes en cualquier sede', 160000),
  ('plan-libre', 'Mensual · ilimitado', 'Todas las clases del mes', 220000)
on conflict (id) do nothing;

insert into clases (estilo, nivel, profesor, sede_id, dia, hora_inicio, duracion_min) values
  ('Salsa', 'Principiante', 'Laura Gómez', 'sede-1', 1, '18:00', 60),
  ('Urbano', 'Intermedio', 'Andrés Ríos', 'sede-1', 1, '19:30', 90),
  ('Ballet', 'Principiante', 'Camila Restrepo', 'sede-2', 1, '17:00', 60),
  ('Bachata', 'Todos', 'Juan Pérez', 'sede-2', 1, '19:00', 60),
  ('Contemporáneo', 'Intermedio', 'Camila Restrepo', 'sede-1', 2, '18:00', 90),
  ('Salsa', 'Intermedio', 'Laura Gómez', 'sede-2', 2, '19:30', 60),
  ('Reguetón', 'Todos', 'Andrés Ríos', 'sede-2', 2, '20:30', 60),
  ('Ballet', 'Intermedio', 'Camila Restrepo', 'sede-1', 3, '07:00', 60),
  ('Urbano', 'Principiante', 'Andrés Ríos', 'sede-2', 3, '18:00', 60),
  ('Bachata', 'Intermedio', 'Juan Pérez', 'sede-1', 3, '19:30', 60),
  ('Salsa', 'Avanzado', 'Laura Gómez', 'sede-1', 4, '19:00', 90),
  ('Contemporáneo', 'Principiante', 'Camila Restrepo', 'sede-2', 4, '18:00', 60),
  ('Reguetón', 'Todos', 'Andrés Ríos', 'sede-1', 4, '20:30', 60),
  ('Urbano', 'Avanzado', 'Andrés Ríos', 'sede-1', 5, '18:30', 90),
  ('Salsa', 'Principiante', 'Juan Pérez', 'sede-2', 5, '19:00', 60),
  ('Ballet', 'Todos', 'Camila Restrepo', 'sede-1', 6, '09:00', 90),
  ('Salsa', 'Todos', 'Laura Gómez', 'sede-2', 6, '10:00', 60),
  ('Urbano', 'Principiante', 'Andrés Ríos', 'sede-2', 6, '14:00', 60),
  ('Bachata', 'Principiante', 'Juan Pérez', 'sede-1', 6, '15:30', 60),
  ('Contemporáneo', 'Avanzado', 'Camila Restrepo', 'sede-2', 7, '10:00', 90);
