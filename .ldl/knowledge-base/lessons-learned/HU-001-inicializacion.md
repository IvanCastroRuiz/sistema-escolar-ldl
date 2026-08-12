# Leccion aprendida: inicializar solo lo especificado

Historia de Usuario: HU-001

Fecha: 2026-08-11

## Aprendizaje

Una inicializacion metodologica no requiere instalar los frameworks objetivo. Crear Next.js, NestJS, Prisma o una base de datos durante HU-001 agregaria dependencias y decisiones no respaldadas por criterios de aceptacion.

## Aplicacion futura

Antes de inicializar una tecnologia, exigir una Historia de Usuario y un cambio OpenSpec que definan su configuracion, limites y validaciones.

Para cambios puramente estructurales, documentar TDD como no aplicable y usar comprobaciones deterministas de rutas y contenido. No crear pruebas artificiales para simular el ciclo RED, GREEN y REFACTOR.
