# LDL OpenSpec

## Propósito

Transformar una Historia de Usuario en una especificación técnica
estructurada utilizando OpenSpec.

## Entrada

- Historia de Usuario.
- Criterios de aceptación.
- Contexto del proyecto.
- Estado actual del repositorio.
- Arquitectura existente.

## Objetivo

Crear una especificación suficientemente precisa para que la implementación
pueda realizarse sin inventar requisitos ni ampliar el alcance de la Historia
de Usuario.

## Artefactos obligatorios

La especificación debe contener:

- proposal.md
- design.md
- spec.md
- tasks.md

## Proposal

Debe describir:

- Problema.
- Objetivo.
- Motivación.
- Alcance.
- Fuera de alcance.
- Impacto esperado.

## Design

Debe describir:

- Arquitectura afectada.
- Componentes involucrados.
- Flujo técnico.
- Modelo de datos cuando aplique.
- APIs cuando aplique.
- Decisiones técnicas.
- Riesgos técnicos.
- Alternativas consideradas cuando sea relevante.

## Spec

Debe definir requisitos verificables.

Los requisitos deben:

- Ser claros.
- Ser específicos.
- Ser verificables.
- Estar relacionados con criterios de aceptación.

Cuando corresponda, utilizar escenarios:

- Given
- When
- Then

## Tasks

Las tareas deben dividir la implementación en pasos ejecutables.

Cada tarea debe:

- Tener un objetivo claro.
- Ser verificable.
- Mantenerse dentro del alcance de la Historia de Usuario.
- Indicar dependencias cuando aplique.

## Reglas

- No generar código de aplicación durante esta fase.
- No inventar reglas de negocio.
- No asumir comportamientos no definidos.
- No ampliar la Historia de Usuario.
- Respetar la arquitectura existente.

## Validación

Antes de avanzar a la implementación:

- Verificar que todos los artefactos estén completos.
- Verificar consistencia entre Proposal, Design, Spec y Tasks.
- Ejecutar la validación OpenSpec disponible en el proyecto.

## Resultado

La fase debe terminar con:

OPEN SPEC: PASS

o:

OPEN SPEC: BLOCKED

Si la especificación no es consistente, no se debe iniciar la implementación.