# Leccion aprendida: validar Prisma contra PostgreSQL real

Historia de Usuario: HU-002

Fecha: 2026-08-11

## Aprendizaje

`prisma validate` confirma el schema, pero no sustituye aplicar la migracion ni ejecutar restricciones y seeds contra PostgreSQL. Una base aislada permite validar el ciclo completo sin tocar datos de desarrollo.

Los enums PostgreSQL conservan el orden de declaracion. Las pruebas que solo necesitan verificar membresia deben comparar conjuntos y no asumir orden alfabetico de base de datos.

## Aplicacion futura

- Aplicar migraciones desde cero en una base temporal.
- Comparar el historial de migraciones con el schema mediante `prisma migrate diff`.
- Ejecutar seeds al menos dos veces cuando prometan idempotencia.
- Reservar `SHADOW_DATABASE_URL` para una base distinta de `DATABASE_URL`.
