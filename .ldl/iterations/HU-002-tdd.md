# Evidencia TDD HU-002

Fecha: 2026-08-11

## RED

Se creo `backend/test/access-model.integration.test.ts` antes del schema, cliente y seed.

Comando:

```powershell
$env:TEST_DATABASE_URL='<isolated-test-database-url>'
npm test
```

Resultado: fallo con `ERR_MODULE_NOT_FOUND` para `backend/prisma/seed.ts`.

Estado: PASS. La prueba fallo por ausencia real de la implementacion esperada.

## GREEN

Se implementaron schema Prisma, migracion, cliente y seed. La primera ejecucion obtuvo tres pruebas aprobadas y una fallida.

El fallo restante no era de producto: la prueba asumio orden alfabetico al usar `orderBy` sobre un enum PostgreSQL. PostgreSQL ordena enums por su declaracion. Se corrigio la prueba para comparar el conjunto ordenado en JavaScript.

Resultado final: cuatro pruebas aprobadas y cero fallidas.

Estado: PASS.

## REFACTOR

- Se centralizaron roles base en `BASE_ROLE_CODES`.
- Se centralizo la construccion de Prisma Client en `createPrismaClient`.
- Se hizo portable la deteccion de ejecucion directa del seed para rutas Windows y POSIX.
- Se reemplazaron non-null assertions de pruebas por aserciones verificables.

Tests despues del refactor: cuatro aprobados y cero fallidos.

Estado: PASS.
