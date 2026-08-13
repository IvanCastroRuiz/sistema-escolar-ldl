# ADR-002: Modelo explicito de acceso en Prisma

Fecha: 2026-08-11

Estado: Aceptada.

## Contexto

HU-002 exige usuarios, roles, una entidad `UserRole` y tres perfiles escolares, sin definir aun autenticacion o atributos academicos.

## Decision

- Representar usuario/rol con el modelo explicito `UserRole` y clave primaria compuesta.
- Representar cada perfil como relacion uno-a-uno por tipo mediante `user_id` unico.
- Usar enums PostgreSQL para `UserStatus` y `RoleCode`.
- Usar UUID, nombres SQL `snake_case` y eliminacion en cascada para datos dependientes.
- Mantener los perfiles sin atributos adicionales hasta que una Historia de Usuario los defina.

## Consecuencias

- Las asignaciones duplicadas de rol se impiden en base de datos.
- Un usuario puede tener multiples roles y como maximo un perfil de cada tipo.
- `UserRole` puede recibir metadata futura sin migrar desde una relacion implicita.
- Las siguientes iteraciones deben definir politicas de email, alta de usuario y compatibilidad entre roles y perfiles.
