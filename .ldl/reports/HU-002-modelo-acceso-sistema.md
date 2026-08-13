# LDL Iteration Report

## 1. Informacion general

- Historia de Usuario: HU-002.
- Nombre: Modelo de acceso al sistema.
- Fecha: 2026-08-11.
- Rama: `feature/HU-002-modelo-acceso-sistema`.
- Estado final: PASS WITH DOCUMENTED EXCEPTION.

## 2. Objetivo

Crear la estructura persistente de usuarios, roles y perfiles escolares que soportara futuras funcionalidades de autenticacion y control de acceso, sin implementar autenticacion.

## 3. Alcance implementado

- Proyecto backend minimo con Prisma ORM 7, PostgreSQL, TypeScript estricto y ESLint.
- Modelos `User`, `Role`, `UserRole`, `TeacherProfile`, `StudentProfile` y `GuardianProfile`.
- Enums `UserStatus` y `RoleCode`.
- Restricciones unicas para email, codigo de rol, asignacion usuario/rol y perfil/usuario por tipo.
- Migracion PostgreSQL reproducible.
- Seed idempotente de cuatro roles base.
- Cuatro pruebas de integracion.

No se implementaron autenticacion, JWT, Passport, NestJS, APIs, guards, middleware ni frontend.

## 4. Criterios de aceptacion

| Criterio | Estado | Evidencia |
| --- | --- | --- |
| CA-001 Usuario | PASS | `User` contiene email unico, `passwordHash` y estado obligatorio; prueba de email duplicado aprobada. |
| CA-002 Estados | PASS | Cliente generado expone exactamente `ACTIVE`, `INACTIVE` y `BLOCKED`. |
| CA-003 Roles | PASS | Cliente y seed contienen exactamente `ADMIN`, `TEACHER`, `STUDENT` y `GUARDIAN`. |
| CA-004 Usuario/rol | PASS | `UserRole` explicito permite multiples roles e impide parejas duplicadas. |
| CA-005 Perfiles | PASS | Los tres modelos existen y cada tipo impide un segundo perfil para el mismo usuario. |
| CA-006 Persistencia | PASS | Migracion aplicada desde cero y sin diferencias frente al schema. |
| CA-007 Datos iniciales | PASS | Seed ejecutado dos veces; quedaron cuatro roles, una fila por codigo. |
| CA-008 Calidad | PASS | Prisma, tests, lint, typecheck, build, audit y seguridad aprobados. |

## 5. OpenSpec

- Proposal: `openspec/changes/hu-002-modelo-acceso-sistema/proposal.md`.
- Design: `openspec/changes/hu-002-modelo-acceso-sistema/design.md`.
- Spec: `openspec/changes/hu-002-modelo-acceso-sistema/specs/access-model/spec.md`.
- Tasks: `openspec/changes/hu-002-modelo-acceso-sistema/tasks.md`.
- Resultado: PASS, cuatro de cuatro artefactos completos.

## 6. Implementacion

### Base de datos

La migracion crea dos enums, seis tablas, claves primarias, claves foraneas con cascada, restricciones unicas e indice inverso de rol en `user_roles`. Los nombres SQL usan `snake_case`.

### Backend

Se agregaron configuracion Prisma, cliente PostgreSQL, seed, scripts npm, TypeScript estricto, ESLint y pruebas. No se inicializo NestJS porque HU-002 no define casos de uso ni endpoints.

### Frontend

No aplica.

## 7. TDD

- RED: PASS. La prueba inicial fallo por ausencia del seed.
- GREEN: PASS. Cuatro pruebas aprobadas tras implementar el modelo.
- REFACTOR: PASS. Se centralizaron roles y construccion del cliente; pruebas siguieron aprobadas.

Detalle: `.ldl/iterations/HU-002-tdd.md`.

## 8. Validaciones

| Validacion | Resultado | Estado |
| --- | --- | --- |
| Node.js | 24.13.1 | PASS |
| Prisma format | Schema formateado | PASS |
| Prisma validate | Schema valido | PASS |
| Prisma generate | Client 7.9.1 generado | PASS |
| Migracion desde cero | Una migracion aplicada | PASS |
| Migracion/schema diff | Sin diferencias | PASS |
| Seed repetido | Cuatro roles unicos | PASS |
| Tests | 4 pass, 0 fail | PASS |
| Lint | Sin errores | PASS |
| Type checking | Sin errores | PASS |
| Build | Sin errores | PASS |
| Dependency audit | 0 vulnerabilidades | PASS |
| Seguridad | Sin secretos ni `.env` | PASS |
| OpenSpec | Cambio valido | PASS |

Evidencia completa: `.ldl/iterations/HU-002-validation.md`.

## 9. Decisiones tecnicas

- `UserRole` explicito con clave compuesta para trazabilidad y metadata futura.
- Perfiles uno-a-uno por tipo, sin atributos no definidos.
- UUID y mapeo SQL `snake_case`.
- Prisma ORM 7 con adaptador PostgreSQL obligatorio.
- Estado de usuario sin default porque HU-002 no define politica de alta.

Decision conservada en `.ldl/knowledge-base/decisions/ADR-002-modelo-acceso-prisma.md`.

## 10. Problemas encontrados

### Credenciales de PostgreSQL local no disponibles

- Causa: la instancia local exige password no proporcionado.
- Solucion: cluster PostgreSQL 16 temporal, aislado y local-only en puerto 55432.
- Estado: resuelto. Cluster detenido y datos temporales eliminados.

### Test asumio orden alfabetico de enum

- Causa: PostgreSQL ordena enums por declaracion.
- Solucion: comparar el conjunto ordenado en JavaScript.
- Estado: resuelto.

### Opcion de shadow database cambio en Prisma 7

- Causa: `migrate diff` ya no acepta `--shadow-database-url`.
- Solucion: configurar opcionalmente `SHADOW_DATABASE_URL` en `prisma.config.ts`.
- Estado: resuelto.

### PowerShell bloqueo `npm.ps1`

- Causa: politica local de ejecucion de scripts.
- Solucion: ejecutar `npm.cmd` explicitamente.
- Estado: resuelto.

## 11. Riesgos

- La politica para normalizar emails no esta definida; la unicidad actual opera sobre el valor persistido.
- No hay regla que obligue compatibilidad entre rol y tipo de perfil; debe definirse en una futura Historia de Usuario.
- El Pull Request real, revision, merge y archivo OpenSpec requieren entrega remota y aceptacion humana.

## 12. Lecciones aprendidas

La validacion completa de Prisma requiere schema, cliente, migracion real, diff, restricciones y seed sobre PostgreSQL. Los tests no deben asumir orden alfabetico de enums persistidos.

## 13. Knowledge Base

- ADR-002 documenta el modelo explicito de acceso.
- La leccion HU-002 documenta pruebas con PostgreSQL aislado y enums.

## 14. Estado final

PASS WITH DOCUMENTED EXCEPTION.

Todos los criterios de aceptacion y la Definition of Done local fueron verificados. Se preparo el borrador de Pull Request. La excepcion corresponde a abrir/revisar/mezclar el PR y archivar OpenSpec, acciones de entrega remota que no deben fingirse dentro de esta ejecucion local.
