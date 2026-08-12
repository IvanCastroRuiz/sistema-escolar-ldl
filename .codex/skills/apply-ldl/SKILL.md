# Apply LDL

## Propósito

Ejecutar el ciclo de desarrollo definido por la metodología
LIDR Development Lifecycle (LDL) para una Historia de Usuario.

Esta skill actúa como orquestador del proceso completo.

## Entrada

La ejecución requiere:

- Una Historia de Usuario.
- El contexto del proyecto.
- El estado actual del repositorio.
- Las reglas definidas por el proyecto.

La Historia de Usuario debe estar disponible dentro de:

.ldl/user-stories/

## Flujo obligatorio

La ejecución debe seguir este orden:

1. Identificar la Historia de Usuario.
2. Leer el contexto del proyecto.
3. Leer las reglas operativas de LDL.
4. Verificar el estado actual del repositorio.
5. Verificar dependencias de la Historia de Usuario.
6. Ejecutar el análisis funcional.
7. Generar los artefactos OpenSpec.
8. Validar OpenSpec.
9. Aplicar TDD cuando corresponda.
10. Implementar la funcionalidad.
11. Ejecutar las validaciones técnicas.
12. Ejecutar los Quality Gates.
13. Preparar la evidencia técnica.
14. Generar el LDL Iteration Report.
15. Actualizar la Knowledge Base.
16. Informar el estado final de la iteración.

## Reglas obligatorias

- No implementar antes de completar OpenSpec.
- No avanzar si una validación obligatoria falla.
- No ampliar el alcance de la Historia de Usuario.
- No inventar requisitos.
- No ocultar errores.
- No marcar una validación como PASS si no fue ejecutada.
- No declarar una Historia de Usuario como terminada si no cumple la Definition of Done.
- Toda excepción debe quedar documentada.

## Orden de ejecución de las skills

### OpenSpec

Utilizar:

ldl-openspec

### TDD

Utilizar:

ldl-tdd

cuando la naturaleza del cambio permita aplicar TDD.

### Implementación

Utilizar:

ldl-implementation

### Validación

Utilizar:

ldl-validation

### Cierre y conocimiento

Utilizar:

ldl-iteration-report

## Comportamiento ante errores

Si una fase falla:

1. Detener el avance de la siguiente fase.
2. Identificar la causa.
3. Informar el error.
4. Corregir únicamente dentro del alcance de la Historia de Usuario.
5. Repetir la validación correspondiente.

No continuar silenciosamente después de una validación fallida.

## Resultado esperado

La ejecución debe producir:

- Implementación funcional.
- Pruebas.
- Validaciones ejecutadas.
- Evidencia técnica.
- LDL Iteration Report.
- Actualización de la Knowledge Base cuando corresponda.

## Estado final

El estado de la Historia de Usuario debe ser uno de:

- PASS
- PASS WITH DOCUMENTED EXCEPTION
- BLOCKED
- FAIL

Nunca utilizar PASS si existen validaciones obligatorias fallidas.