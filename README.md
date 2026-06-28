# Ops Contract Core

Memoria operacional multi-contrato para el ecosistema OpsAhead.

## Stack

- Next.js App Router
- React + TypeScript
- PostgreSQL administrado por Railway
- Prisma ORM
- Tailwind CSS
- shadcn/ui
- Railway-first

## Variables De Entorno

La app usa una sola variable principal de base de datos:

```bash
DATABASE_URL="postgresql://USER:PASSWORD@HOST:PORT/DATABASE?schema=public"
```

En Railway, usa el `DATABASE_URL` entregado por el servicio PostgreSQL administrado por Railway. En local, copia ese mismo valor a `.env`.

## Desarrollo Local Con Railway PostgreSQL

```bash
cp .env.example .env
```

Luego reemplaza `DATABASE_URL` en `.env` con el valor real de Railway PostgreSQL.

```bash
npm install
npm run db:deploy
npm run dev
```

La app queda disponible en `http://localhost:3000`.

## Deploy En Railway Desde GitHub

1. Crea un repositorio en GitHub y sube este proyecto.
2. En Railway, crea un nuevo proyecto desde el repositorio de GitHub.
3. Agrega un servicio PostgreSQL administrado por Railway.
4. Expón el `DATABASE_URL` del PostgreSQL al servicio web.
5. Railway detectará el proyecto Node/Next.js con Nixpacks.
6. El start command ejecuta migraciones y luego inicia Next.js:

```bash
npm run db:deploy && npm run start
```

## Scripts

```bash
npm run dev
npm run build
npm run start
npm run lint
npm run db:validate
npm run db:deploy
npm run db:studio
```

No se utilizan servicios exclusivos de otro proveedor y no se requieren contenedores para desarrollo ni despliegue.
