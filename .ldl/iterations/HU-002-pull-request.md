# Pull Request: HU-002 Modelo de acceso al sistema

## Titulo

`feat(access): add Prisma access data model`

## Resumen

- Agrega los modelos Prisma `User`, `Role`, `UserRole`, `TeacherProfile`, `StudentProfile` y `GuardianProfile`.
- Agrega enums de estado y rol, restricciones, relaciones e indices PostgreSQL.
- Agrega una migracion reproducible y un seed idempotente de cuatro roles base.
- Agrega pruebas de integracion y Quality Gates del backend.

## Validacion

- OpenSpec: PASS.
- Prisma format, validate y generate: PASS.
- Migracion desde base vacia: PASS.
- Diff migracion/schema: sin diferencias.
- Seed ejecutado dos veces: cuatro roles, una fila por codigo.
- Tests: 4 pass, 0 fail.
- Lint: PASS.
- Type checking: PASS.
- Build: PASS.
- `npm audit --audit-level=high`: 0 vulnerabilidades.

## Fuera de alcance confirmado

No incluye login, JWT, Passport, NestJS, endpoints, guards, middleware ni pantalla de login.

## Revision sugerida

- Confirmar nombres y restricciones del schema Prisma.
- Revisar SQL de la migracion y cascadas.
- Revisar que el seed conserve idempotencia.
- Confirmar que los perfiles deliberadamente no contienen atributos academicos adicionales.
