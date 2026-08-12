# Architecture Conventions

## Arquitectura

El proyecto sigue una arquitectura por capas.

```
Presentation
↓

Application
↓

Domain
↓

Infrastructure
```

## Reglas

- Nunca saltar capas.
- La UI no conoce la base de datos.
- El dominio no conoce React.
- El dominio no conoce Prisma.
- Infrastructure implementa Domain.

## Dependencias

Las dependencias siempre apuntan hacia el dominio.