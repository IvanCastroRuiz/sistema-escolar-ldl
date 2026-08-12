# LIDR Development Lifecycle

## Metodología

Este proyecto utiliza LIDR Development Lifecycle (LDL).

LDL es una metodología de desarrollo de software asistido por
Inteligencia Artificial basada en:

- Historias de Usuario
- OpenSpec
- Spec-Driven Development
- TDD
- Quality Gates
- Pull Requests
- LDL Iteration Reports
- Knowledge Base

## Flujo obligatorio

Historia de Usuario
↓
Análisis
↓
OpenSpec
↓
Validación OpenSpec
↓
Diseño Técnico
↓
TDD
↓
Implementación
↓
Validaciones
↓
Pull Request
↓
Merge
↓
Archive
↓
LDL Iteration Report
↓
Knowledge Base

## Regla principal

No se debe implementar código antes de completar y validar
la especificación OpenSpec correspondiente.

## Regla de alcance

Cada Historia de Usuario representa un cambio funcional independiente.

No se deben implementar funcionalidades que no pertenezcan
al alcance de la Historia de Usuario actual.

## Quality Gates

Una Historia de Usuario debe superar:

1. OpenSpec
2. TDD
3. Implementación
4. Validaciones
5. Entrega

## Evidencia

Toda afirmación sobre el estado del software debe estar respaldada
por evidencia verificable.

PASS únicamente puede utilizarse cuando la validación correspondiente
haya sido ejecutada y haya resultado satisfactoria.