# Backend

Infraestructura de datos del Sistema Escolar. HU-002 incorpora Prisma ORM y PostgreSQL para usuarios, roles y perfiles escolares. Todavia no existen API, NestJS ni autenticacion.

## Requisitos

- Node.js 24 o superior.
- PostgreSQL 16 o compatible.

## Configuracion

Usar `.env.example` como referencia y definir:

- `DATABASE_URL`: base de desarrollo o validacion.
- `SHADOW_DATABASE_URL`: base aislada usada por `prisma migrate dev` y comparaciones de migraciones.
- `TEST_DATABASE_URL`: base aislada requerida por las pruebas de integracion.

No usar la misma base para `DATABASE_URL` y `SHADOW_DATABASE_URL`.

## Comandos

```powershell
npm install
npm run prisma:validate
npm run prisma:generate
npm run db:migrate:deploy
npm run db:seed
npm test
npm run lint
npm run typecheck
npm run build
```

El seed puede ejecutarse varias veces. Conserva exactamente los roles `ADMIN`, `TEACHER`, `STUDENT` y `GUARDIAN`.
