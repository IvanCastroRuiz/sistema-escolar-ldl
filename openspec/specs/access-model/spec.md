# access-model Specification

## Purpose
TBD - created by archiving change hu-002-modelo-acceso-sistema. Update Purpose after archive.
## Requirements
### Requirement: Usuario persistente

El sistema SHALL definir un modelo `User` con identificador, email obligatorio y unico, `passwordHash` obligatorio y estado `UserStatus` obligatorio.

#### Scenario: Persistencia de un usuario valido

- **GIVEN** un email no registrado, un password hash y un estado permitido
- **WHEN** se persiste un usuario
- **THEN** el usuario queda almacenado con esos valores

#### Scenario: Email duplicado

- **GIVEN** un usuario existente con un email
- **WHEN** se intenta persistir otro usuario con el mismo email
- **THEN** la base de datos rechaza el duplicado

### Requirement: Estados de usuario

El enum `UserStatus` SHALL permitir exactamente `ACTIVE`, `INACTIVE` y `BLOCKED`.

#### Scenario: Estados generados

- **GIVEN** el cliente Prisma generado
- **WHEN** se inspeccionan los valores de `UserStatus`
- **THEN** contiene `ACTIVE`, `INACTIVE` y `BLOCKED`

### Requirement: Roles base

El enum `RoleCode` SHALL permitir exactamente `ADMIN`, `TEACHER`, `STUDENT` y `GUARDIAN`, y `Role.code` SHALL ser unico.

#### Scenario: Codigos de rol generados

- **GIVEN** el cliente Prisma generado
- **WHEN** se inspeccionan los valores de `RoleCode`
- **THEN** contiene `ADMIN`, `TEACHER`, `STUDENT` y `GUARDIAN`

### Requirement: Asignacion usuario/rol

El modelo `UserRole` SHALL relacionar usuarios y roles como una relacion muchos-a-muchos explicita e impedir que la misma pareja usuario/rol sea persistida mas de una vez.

#### Scenario: Usuario con multiples roles

- **GIVEN** un usuario y dos roles distintos
- **WHEN** se crean dos asignaciones `UserRole`
- **THEN** ambas asignaciones quedan asociadas al mismo usuario

#### Scenario: Asignacion duplicada

- **GIVEN** una asignacion existente entre un usuario y un rol
- **WHEN** se intenta crear la misma asignacion nuevamente
- **THEN** la base de datos rechaza el duplicado

### Requirement: Perfiles escolares

El sistema SHALL definir `TeacherProfile`, `StudentProfile` y `GuardianProfile`, cada uno relacionado de forma uno-a-uno con `User` por tipo de perfil.

#### Scenario: Creacion de perfiles

- **GIVEN** tres usuarios persistidos
- **WHEN** se crea un tipo de perfil distinto para cada usuario
- **THEN** los tres perfiles quedan relacionados con sus usuarios correspondientes

#### Scenario: Segundo perfil del mismo tipo

- **GIVEN** un usuario con un perfil de un tipo determinado
- **WHEN** se intenta crear otro perfil del mismo tipo para ese usuario
- **THEN** la base de datos rechaza el duplicado

### Requirement: Migracion reproducible

El proyecto SHALL incluir una migracion Prisma capaz de crear enums, tablas, claves, restricciones e indices del modelo de acceso sobre una base PostgreSQL vacia.

#### Scenario: Aplicacion desde cero

- **GIVEN** una base PostgreSQL vacia
- **WHEN** se ejecuta `prisma migrate deploy`
- **THEN** la migracion finaliza sin errores y el modelo queda disponible

### Requirement: Seed idempotente de roles

El seed SHALL persistir exactamente los roles `ADMIN`, `TEACHER`, `STUDENT` y `GUARDIAN` sin duplicarlos al repetirse.

#### Scenario: Ejecucion repetida del seed

- **GIVEN** una base migrada
- **WHEN** se ejecuta el seed dos veces
- **THEN** existen exactamente cuatro roles base con codigos unicos

### Requirement: Calidad verificable

El modelo SHALL superar formato y validacion Prisma, generacion del cliente, pruebas, lint, type checking, build y aplicacion real de migracion y seed.

#### Scenario: Quality Gates

- **GIVEN** la implementacion completa de HU-002
- **WHEN** se ejecutan los comandos documentados del backend y OpenSpec
- **THEN** todas las validaciones aplicables terminan correctamente

