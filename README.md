# Show Dance Hub

Cartelera de clases y matrícula en línea para la academia Show Dance. Este es el **MVP del día 1**:

- **Horarios**: cartelera pública, mobile-first, con filtros por día, sede, franja horaria, estilo y profesor. Los filtros quedan en la URL para compartir por WhatsApp.
- **Matrícula**: formulario (plan, datos, sede, autorización de datos) que guarda la matrícula como `pendiente` y muestra las instrucciones de pago configurables. La academia confirma el pago a mano mientras se integra Wompi.
- **Administración**: por ahora la academia edita clases, planes y revisa matrículas desde el *Table Editor* de Supabase.

Stack: Next.js 15 (App Router) + TypeScript + Tailwind CSS 4 + Supabase.

## Correr en local

```bash
npm install
cp .env.example .env.local   # opcional: sin variables corre en modo demo
npm run dev
```

Abre http://localhost:3000. Sin Supabase configurado se usan los datos de ejemplo de `src/data/seed.ts`.

## Conectar la base de datos (Supabase)

1. Crea un proyecto gratis en https://supabase.com (región São Paulo, la más cercana a Colombia).
2. En **SQL Editor**, ejecuta `supabase/schema.sql` y luego `supabase/seed.sql`.
3. En **Project Settings → API**, copia `Project URL` y la llave `anon public` a `NEXT_PUBLIC_SUPABASE_URL` y `NEXT_PUBLIC_SUPABASE_ANON_KEY`.

Seguridad: con RLS el público solo puede leer clases, sedes y planes activos y **crear** matrículas; no puede leerlas ni modificarlas. La llave `anon` es pública por diseño; nunca pongas la `service_role` en el frontend.

## Desplegar (Vercel)

1. Importa el repositorio en https://vercel.com/new.
2. Agrega las variables de `.env.example` en *Settings → Environment Variables*.
3. Deploy. Cada push a `main` despliega solo.

## Qué sigue

Ver el plan de trabajo: login y "Mi matrícula", panel de administración propio, y pagos con Wompi + webhook cuando la academia defina su cuenta.
