# Architecture

## Estilo arquitectónico

El sistema utiliza una arquitectura modular separada por responsabilidades.

La solución está compuesta por:

- Frontend.
- Backend.
- Base de datos.

## Estructura general

```text
┌─────────────────────┐
│      Frontend       │
│      Next.js         │
└──────────┬──────────┘
           │
           │ HTTP / REST API
           ▼
┌─────────────────────┐
│       Backend       │
│       NestJS        │
└──────────┬──────────┘
           │
           │ Prisma ORM
           ▼
┌─────────────────────┐
│     PostgreSQL      │
└─────────────────────┘