# Sistema Escolar LDL

Sistema de gestion escolar desarrollado con LIDR Development Lifecycle (LDL), una metodologia asistida por Inteligencia Artificial basada en especificaciones, validacion y conocimiento reutilizable.

## Objetivo

Construir progresivamente una plataforma modular para gestionar usuarios, instituciones, docentes, estudiantes, acudientes, matriculas, pagos, asistencia, calificaciones, boletines y reportes academicos.

El estado actual incluye la estructura metodologica de HU-001 y el modelo persistente de acceso de HU-002. Autenticacion, APIs e interfaces siguen fuera del alcance implementado.

## Flujo LDL

Cada funcionalidad sigue este flujo:

```text
Historia de Usuario
  -> Analisis
  -> OpenSpec
  -> Diseno tecnico
  -> TDD o excepcion documentada
  -> Implementacion
  -> Validacion
  -> Entrega
  -> LDL Iteration Report
  -> Knowledge Base
```

La especificacion es la fuente de verdad. No se implementa una Historia de Usuario antes de completar y validar sus artefactos OpenSpec.

## Inicio de una iteracion

1. Leer [`LDL.md`](LDL.md) y [`.ldl/context/`](.ldl/context/).
2. Crear o seleccionar una Historia de Usuario en [`.ldl/user-stories/`](.ldl/user-stories/).
3. Ejecutar la Skill [`.codex/skills/apply-ldl/`](.codex/skills/apply-ldl/).
4. Crear y validar el cambio correspondiente en [`openspec/changes/`](openspec/changes/).
5. Implementar solo el alcance especificado.
6. Ejecutar los Quality Gates y conservar evidencia.
7. Generar el reporte en [`.ldl/reports/`](.ldl/reports/) y actualizar la Knowledge Base.

## Estructura

```text
project-root/
|-- .codex/
|   `-- skills/                 # Skills que ejecutan las fases LDL
|-- .ldl/
|   |-- context/                # Contexto, arquitectura, stack y convenciones
|   |-- iterations/             # Evidencia de trabajo por iteracion
|   |-- knowledge-base/         # Decisiones y conocimiento reutilizable
|   |-- reports/                # LDL Iteration Reports
|   |-- user-stories/           # Historias de Usuario
|   `-- LDL.md                  # Reglas operativas de LDL
|-- openspec/
|   |-- changes/                # Cambios propuestos y trazables
|   |-- specs/                  # Especificaciones vigentes
|   `-- config.yaml             # Configuracion OpenSpec del proyecto
|-- backend/                    # Prisma y futura aplicacion NestJS
|-- frontend/                   # Futura aplicacion Next.js
|-- docs/
|   |-- iterations/             # Documentacion compartida de iteraciones
|   |-- decisions/              # Decisiones tecnicas publicables
|   `-- knowledge-base/         # Conocimiento compartido del producto
|-- LDL.md                      # Metodologia completa
`-- README.md
```

## Skills LDL

| Skill | Responsabilidad |
| --- | --- |
| `apply-ldl` | Orquestar el ciclo completo |
| `ldl-openspec` | Generar y validar especificaciones |
| `ldl-tdd` | Aplicar RED, GREEN y REFACTOR cuando corresponda |
| `ldl-implementation` | Implementar el cambio especificado |
| `ldl-validation` | Ejecutar Quality Gates y reunir evidencia |
| `ldl-iteration-report` | Cerrar la iteracion y conservar conocimiento |

## Stack objetivo

- Frontend: Next.js, React, TypeScript y Tailwind CSS.
- Backend: Node.js 24, NestJS y TypeScript.
- Datos: PostgreSQL y Prisma ORM.
- Especificaciones: OpenSpec.
- Control de versiones: Git y GitHub con Git Flow.

Prisma esta inicializado para el modelo de acceso. NestJS y Next.js se inicializaran en Historias de Usuario posteriores cuando una especificacion lo requiera.
