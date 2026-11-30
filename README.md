# Show Dance Hub

App de la academia Show Dance para **consultar horarios** y **registrar la matrícula** desde el celular. Corre en tu computador y se abre en el celular por la misma red Wi-Fi; se puede instalar en la pantalla de inicio como una app.

- **Horarios**: filtros por día (abre en "Hoy"), sede, franja horaria, estilo y profesor.
- **Matrícula**: plan, datos, sede y autorización de datos (Ley 1581). Se guarda como `pendiente` y muestra cómo pagar (enlace, Nequi o transferencia y WhatsApp), configurable en `.env.local`.
- **Administración**: por ahora desde Supabase Studio (http://localhost:54323): editar clases, planes y ver matrículas.

Stack: Next.js 15 + TypeScript + Tailwind CSS 4 + Supabase (local, con Docker).

---

## Montarlo en el Mac (una sola vez)

1. **Instala las herramientas**
   - Node.js 20 o superior: https://nodejs.org (versión LTS).
   - Docker Desktop: https://www.docker.com/products/docker-desktop. Ábrelo y espera a que diga *running*.
2. **Descarga el proyecto**
   ```bash
   git clone https://github.com/jero020/show-dance-hub.git
   cd show-dance-hub
   npm install
   ```
3. **Levanta la base de datos local**
   ```bash
   npm run db:start
   ```
   La primera vez descarga las imágenes de Supabase (unos minutos). Crea las tablas y carga los datos de ejemplo automáticamente (`supabase/migrations` y `supabase/seed.sql`).
4. **Conecta la app a la base de datos**
   ```bash
   cp .env.example .env.local
   npm run db:status
   ```
   Copia en `.env.local` el valor de **anon key** (o *Publishable key*) en `NEXT_PUBLIC_SUPABASE_ANON_KEY`. La URL ya viene puesta. Si quieres, agrega las instrucciones de pago y el WhatsApp.

> Sin Docker o sin `.env.local` la app igual funciona en **modo demo** con clases de ejemplo (las matrículas no se guardan).

## Mostrarlo en el celular

```bash
npm run movil
```

1. El celular y el Mac deben estar en la **misma red Wi-Fi**.
2. Escanea el código QR que aparece en la terminal (o abre la dirección `http://192.168.x.x:3000` que imprime).
3. Instálala como app:
   - **iPhone (Safari)**: botón Compartir → *Agregar a inicio*.
   - **Android (Chrome)**: menú ⋮ → *Agregar a la pantalla principal*.

Se abre a pantalla completa con su ícono. Si macOS pregunta si permites conexiones entrantes para `node`, elige **Permitir**.

Para desarrollar con recarga automática: `npm run movil -- dev`.

## Comandos

| Comando | Qué hace |
| --- | --- |
| `npm run movil` | Compila y sirve la app para el celular (muestra QR) |
| `npm run dev` | Modo desarrollo solo en este computador |
| `npm run db:start` / `db:stop` | Enciende / apaga la base de datos local |
| `npm run db:reset` | Borra la base local y la recrea con los datos de ejemplo |
| `npm run db:status` | Muestra URLs y llaves de la base local |

## Cambiar los datos

- Abre **Supabase Studio** en http://localhost:54323 → *Table Editor* para editar `clases`, `sedes`, `planes` y ver `matriculas`.
- Para que los cambios sobrevivan a un `db:reset`, ponlos también en `supabase/seed.sql`.

## Seguridad

Con RLS el público solo puede leer clases, sedes y planes activos y **crear** matrículas; no puede leerlas ni modificarlas. Nunca pongas la llave `service_role` en `.env.local` de la app.

## Qué sigue

Ver el plan de trabajo: login y "Mi matrícula", panel de administración propio, y pagos con Wompi + webhook cuando la academia defina su cuenta.
