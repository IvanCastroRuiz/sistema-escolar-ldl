# Proposal: Modelo de acceso al sistema

## Problema

El sistema escolar no tiene una estructura persistente para representar usuarios, sus estados, sus roles ni los perfiles escolares vinculados. Las futuras funcionalidades de autenticacion y autorizacion necesitan este contrato de datos antes de implementar login o control de acceso.

## Objetivo

Crear y validar un modelo Prisma para usuarios, roles, asignaciones usuario/rol y perfiles de docente, estudiante y acudiente, junto con una migracion PostgreSQL reproducible y un seed idempotente de roles base.

## Motivacion

Definir primero el modelo persistente reduce ambiguedad en las siguientes Historias de Usuario y permite verificar desde ahora las restricciones estructurales que soportaran autenticacion y autorizacion.

## Alcance

- Modelos `User`, `Role`, `UserRole`, `TeacherProfile`, `StudentProfile` y `GuardianProfile`.
- Enums `UserStatus` y `RoleCode`.
- Email unico, hash de password obligatorio y estado de usuario.
- Relacion muchos-a-muchos explicita entre usuarios y roles.
- Relacion uno-a-uno entre cada tipo de perfil y su usuario.
- Migracion Prisma para PostgreSQL.
- Seed idempotente para `ADMIN`, `TEACHER`, `STUDENT` y `GUARDIAN`.
- Pruebas aplicables al modelo y al seed.

## Fuera de alcance

- Login, JWT y Passport.
- Modulos, servicios, controladores, guards o middleware de autenticacion.
- Pantalla de login.
- Reglas de autorizacion o validacion de credenciales.
- Atributos academicos adicionales en los perfiles.

## Impacto esperado

El backend contara con una base Prisma compilable y verificable que las siguientes iteraciones podran consumir sin redefinir usuarios, roles o perfiles.
