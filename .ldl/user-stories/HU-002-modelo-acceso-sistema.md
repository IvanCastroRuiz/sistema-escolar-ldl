# HU-002 — Modelo de acceso al sistema

## Historia de Usuario

Como sistema escolar,
quiero contar con un modelo de datos para usuarios, roles y perfiles,
para soportar futuras funcionalidades de autenticación y control de acceso.

## Objetivo

Crear la estructura persistente necesaria para representar usuarios,
roles y perfiles escolares sin implementar todavía autenticación.

## Alcance

- User
- Role
- UserRole
- TeacherProfile
- StudentProfile
- GuardianProfile
- UserStatus
- RoleCode
- Migración Prisma
- Seed de roles base
- Pruebas aplicables al modelo

## Fuera de Alcance

- Login
- JWT
- Passport
- AuthModule
- AuthService
- AuthController
- Guards
- Middleware de autenticación
- Pantalla de login

## Criterios de Aceptación

### CA-001 — Usuario
Debe existir un modelo User con email único, passwordHash y estado.

### CA-002 — Estados
Deben existir ACTIVE, INACTIVE y BLOCKED.

### CA-003 — Roles
Deben existir ADMIN, TEACHER, STUDENT y GUARDIAN.

### CA-004 — Relación usuario/rol
Debe existir una relación que permita asociar usuarios con roles.

### CA-005 — Perfiles
Deben existir TeacherProfile, StudentProfile y GuardianProfile.

### CA-006 — Persistencia
Debe existir una migración reproducible.

### CA-007 — Datos iniciales
Debe existir un seed idempotente para los roles base.

### CA-008 — Calidad
El modelo debe superar las validaciones técnicas definidas por LDL.

## Definition of Done

- [x] OpenSpec creado.
- [x] OpenSpec validado.
- [x] Estrategia TDD definida.
- [x] Modelo Prisma implementado.
- [x] Migración creada y validada.
- [x] Seed creado y ejecutado.
- [x] Tests aplicables ejecutados.
- [x] Lint aprobado.
- [x] Build aprobado.
- [x] Validaciones Prisma aprobadas.
- [x] Pull Request preparado.
- [x] LDL Iteration Report generado.
- [x] Knowledge Base actualizada cuando corresponda.
