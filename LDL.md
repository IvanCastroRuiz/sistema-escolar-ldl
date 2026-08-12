# LIDR Development Lifecycle (LDL)

## Propósito

LIDR Development Lifecycle (LDL) es una metodología de desarrollo de software asistido por Inteligencia Artificial.

LDL combina:

- Spec-Driven Development
- OpenSpec
- Test Driven Development
- Arquitectura limpia y modular
- Control de versiones
- Quality Gates
- Gestión del conocimiento
- Inteligencia Artificial como colaborador técnico

---

## Principio fundamental

La especificación es la fuente de verdad del desarrollo.

La IA puede generar código, pero el código debe derivarse de una especificación verificable.

---

## Ciclo de vida LDL

Cada Historia de Usuario debe seguir el siguiente flujo:

Historia de Usuario
        ↓
Análisis
        ↓
OpenSpec
        ↓
Diseño Técnico
        ↓
TDD
        ↓
Implementación
        ↓
Validación
        ↓
Pull Request
        ↓
Merge
        ↓
Archive OpenSpec
        ↓
LDL Iteration Report
        ↓
Knowledge Base

---

## Artefactos OpenSpec

Cada cambio debe contener:

- proposal.md
- design.md
- specs/
- tasks.md

---

## Principios de TDD

El ciclo esperado es:

RED
↓
GREEN
↓
REFACTOR

Cuando el ciclo completo no sea técnicamente aplicable, la excepción debe quedar documentada.

---

## Orden de implementación

Cuando aplique:

1. Base de datos
2. Backend
3. Frontend

No debe implementarse una capa dependiente antes de que su contrato esté definido.

---

## Quality Gates

### Gate 1: OpenSpec

Debe existir:

- Proposal
- Design
- Spec
- Tasks

Y la validación OpenSpec debe aprobar.

### Gate 2: TDD

Debe existir evidencia de:

- RED
- GREEN
- REFACTOR

O una justificación documentada de la excepción.

### Gate 3: Implementación

La funcionalidad debe estar implementada según la especificación.

### Gate 4: Validación

Deben ejecutarse las validaciones relevantes:

- Tests
- Lint
- Build
- Validación de base de datos
- Migraciones
- Seeds
- OpenSpec Validate

### Gate 5: Entrega

Debe prepararse:

- Pull Request
- Revisión técnica
- Merge
- Archive del cambio OpenSpec

---

## LDL Iteration Report

Toda Historia de Usuario completada debe generar un LDL Iteration Report.

El reporte debe documentar:

- Qué se implementó.
- Qué se validó.
- Qué pruebas se ejecutaron.
- Qué decisiones técnicas se tomaron.
- Qué problemas fueron encontrados.
- Qué riesgos permanecen.
- Qué aprendizajes deben reutilizarse.

---

## Reglas para la Inteligencia Artificial

La IA debe:

1. Leer primero el contexto del proyecto.
2. Leer la metodología LDL.
3. Inspeccionar el estado real del repositorio.
4. No asumir que una tarea está implementada.
5. No sobrescribir trabajo existente sin analizarlo.
6. Mantener el alcance de la Historia de Usuario.
7. No implementar funcionalidades fuera del alcance.
8. Ejecutar validaciones reales.
9. Reportar resultados reales.
10. No afirmar PASS si una validación no fue ejecutada.

---

## Regla de trazabilidad

Toda implementación debe poder responder:

- ¿Qué requisito la originó?
- ¿Dónde fue especificada?
- ¿Qué código la implementa?
- ¿Qué pruebas la validan?
- ¿Qué evidencia demuestra su funcionamiento?