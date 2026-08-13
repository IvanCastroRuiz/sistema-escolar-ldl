# Evidencia de validacion HU-002

Fecha: 2026-08-11

## Entorno

- Node.js: 24.13.1.
- npm: 11.8.0.
- Prisma ORM y Client: 7.9.1.
- PostgreSQL: 16, cluster temporal aislado en puerto local 55432.

El cluster temporal se detuvo y sus datos se eliminaron despues de reunir la evidencia. La instancia PostgreSQL normal del equipo no fue modificada.

## OpenSpec

Comandos:

```powershell
openspec validate hu-002-modelo-acceso-sistema
openspec status --change hu-002-modelo-acceso-sistema
```

Resultado: cambio valido y cuatro de cuatro artefactos completos.

Estado: PASS.

## TDD

Evidencia detallada: `.ldl/iterations/HU-002-tdd.md`.

- RED: fallo esperado por ausencia de `prisma/seed.ts`.
- GREEN: cuatro pruebas aprobadas.
- REFACTOR: cuatro pruebas aprobadas despues de centralizar roles y cliente.

Estado: PASS.

## Prisma

| Validacion | Resultado | Estado |
| --- | --- | --- |
| `npm run prisma:format` | Schema formateado | PASS |
| `npm run prisma:validate` | Schema valido | PASS |
| `npm run prisma:generate` | Cliente 7.9.1 generado | PASS |
| `prisma migrate deploy` | Migracion aplicada sobre base vacia | PASS |
| `prisma migrate diff` | `No difference detected` entre migraciones y schema | PASS |

La consulta de `_prisma_migrations` confirmo `20260811120000_create_access_model` aplicada y terminada.

## Seed

Se ejecuto `prisma db seed` dos veces sobre la base migrada.

Consulta final:

```text
ADMIN    1
GUARDIAN 1
STUDENT  1
TEACHER  1
```

Resultado: cuatro roles y una fila por codigo.

Estado: PASS.

## Pruebas

Comando: `npm test`.

Resultado: 4 pass, 0 fail.

Cobertura de comportamiento:

- Valores exactos de `UserStatus` y `RoleCode`.
- Unicidad de email.
- Multiples roles por usuario y rechazo de asignacion duplicada.
- Tres perfiles y unicidad uno-a-uno por tipo.
- Idempotencia del seed.

Estado: PASS.

## Codigo

| Validacion | Comando | Estado |
| --- | --- | --- |
| Lint | `npm run lint` | PASS |
| Type checking | `npm run typecheck` | PASS |
| Build | `npm run build` | PASS |

## Seguridad

- `npm audit --audit-level=high`: 0 vulnerabilidades.
- Busqueda de llaves privadas, access keys, URLs con credenciales y archivos `.env`: sin hallazgos.
- `.env.example` contiene solo marcadores de posicion.

Estado: PASS.

## Alcance

No se encontraron login, JWT, Passport, modulos NestJS, endpoints, guards, middleware ni interfaz de login.

Estado: PASS.
