# Design: Modelo de acceso al sistema

## Arquitectura afectada

El cambio se limita a la capa de infraestructura de datos del backend. No crea capas de presentacion, aplicacion o dominio, porque HU-002 no define casos de uso ni endpoints.

## Componentes involucrados

- `backend/prisma/schema.prisma`: contrato del modelo persistente.
- `backend/prisma/migrations/`: migracion SQL reproducible.
- `backend/prisma/seed.ts`: carga idempotente de roles base.
- `backend/prisma.config.ts`: rutas de schema, migraciones, seed y conexion.
- `backend/test/`: pruebas de integracion del modelo y seed.
- `backend/package.json` y configuracion TypeScript/ESLint: comandos de calidad reproducibles.

## Modelo de datos

### User

- Identificador UUID.
- `email` obligatorio y unico.
- `passwordHash` obligatorio.
- `status` obligatorio con enum `UserStatus`.
- Timestamps de creacion y actualizacion.
- Relaciones con roles y los tres perfiles.

### Role

- Identificador UUID.
- `code` obligatorio y unico con enum `RoleCode`.
- Timestamp de creacion.
- Relacion con asignaciones de usuarios.

### UserRole

- Claves foraneas a `User` y `Role`.
- Clave primaria compuesta por usuario y rol para impedir asignaciones duplicadas.
- Timestamp de asignacion.
- Eliminacion en cascada cuando desaparece el usuario o rol relacionado.

### Perfiles

`TeacherProfile`, `StudentProfile` y `GuardianProfile` tendran identificador UUID, una clave foranea unica a `User` y timestamps. La unicidad implementa una relacion uno-a-uno por tipo de perfil. No se agregan atributos academicos porque no estan definidos por HU-002.

### Enums

- `UserStatus`: `ACTIVE`, `INACTIVE`, `BLOCKED`.
- `RoleCode`: `ADMIN`, `TEACHER`, `STUDENT`, `GUARDIAN`.

## Convenciones de persistencia

- Modelos Prisma en PascalCase y campos TypeScript en camelCase.
- Tablas, columnas, claves e indices PostgreSQL mapeados a `snake_case`.
- UUID nativo de PostgreSQL para identificadores.
- Indices en las claves foraneas de `UserRole` usadas para recorrer relaciones.

## Flujo tecnico

1. Prisma Migrate aplica la migracion en una base vacia.
2. Prisma Client accede al esquema mediante el adaptador PostgreSQL.
3. `prisma db seed` ejecuta el seed configurado.
4. El seed hace `upsert` usando `Role.code` y puede ejecutarse varias veces sin duplicar filas.
5. Las pruebas consultan una base aislada, verifican enums, restricciones, relaciones, perfiles e idempotencia.

## APIs

No aplica. HU-002 excluye endpoints y autenticacion.

## Estrategia TDD

- RED: crear pruebas de integracion que importen el cliente y seed aun inexistentes; deben fallar por ausencia de implementacion.
- GREEN: implementar schema, migracion, cliente y seed hasta que las pruebas pasen.
- REFACTOR: centralizar la lista inmutable de roles base y separar la construccion del cliente para evitar duplicacion.

Las migraciones son artefactos declarativos; su SQL se valida adicionalmente aplicandolo desde cero en PostgreSQL.

## Decisiones tecnicas

- Usar relacion muchos-a-muchos explicita porque `UserRole` forma parte del alcance nominal y debe ser visible en Prisma y SQL.
- Usar clave primaria compuesta en `UserRole`; no se necesita un identificador artificial.
- Usar Prisma ORM 7 con `prisma.config.ts` y adaptador `@prisma/adapter-pg`.
- No establecer un estado por defecto. El creador de un usuario debera elegir uno de los estados permitidos; HU-002 no define una politica de alta.
- No normalizar ni alterar emails. La restriccion unica opera sobre el valor persistido; reglas de canonicalizacion pertenecen a una Historia de Usuario posterior.

## Riesgos tecnicos

- Las pruebas de migracion y seed requieren una instancia PostgreSQL aislada y credenciales disponibles.
- El entorno local usa Node.js 22 aunque el contexto objetivo declara Node.js 24. Prisma soporta ambas ramas; esta diferencia debe registrarse en la evidencia.
- Los perfiles solo expresan identidad y relacion. Sus atributos academicos quedan para cambios posteriores.

## Alternativas consideradas

- Relacion muchos-a-muchos implicita: descartada porque ocultaria el modelo `UserRole` pedido explicitamente.
- Un unico modelo polimorfico de perfil: descartado porque HU-002 exige tres modelos nominales.
- Inicializar NestJS completo: descartado porque no existen casos de uso ni APIs en alcance.
