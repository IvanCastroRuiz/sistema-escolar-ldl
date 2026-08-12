# LDL TDD

## Propósito

Aplicar Test Driven Development durante la implementación de una
Historia de Usuario cuando la naturaleza del cambio lo permita.

## Objetivo

Garantizar que el comportamiento esperado sea definido mediante pruebas
antes de considerar completa la implementación.

## Ciclo obligatorio

RED
↓
GREEN
↓
REFACTOR

## RED

Definir o escribir una prueba que represente el comportamiento esperado.

La prueba debe fallar inicialmente por una razón válida.

Registrar:

- Qué comportamiento se está probando.
- Qué prueba fue creada.
- Por qué la prueba falla.

Resultado esperado:

RED: PASS

cuando la prueba falla por la ausencia de la implementación esperada.

## GREEN

Implementar la mínima cantidad de código necesaria para que la prueba
pase.

No introducir funcionalidades fuera del alcance de la prueba o de la
Historia de Usuario.

Resultado esperado:

GREEN: PASS

## REFACTOR

Mejorar la implementación sin modificar el comportamiento validado.

Revisar:

- Duplicación.
- Legibilidad.
- Responsabilidades.
- Complejidad.
- Convenciones del proyecto.

Resultado esperado:

REFACTOR: PASS

## Excepciones

El ciclo completo puede no ser aplicable a determinados cambios, por ejemplo:

- Migraciones de base de datos.
- Configuración inicial.
- Seeds.
- Cambios puramente estructurales.
- Configuraciones de infraestructura.

En estos casos:

1. Identificar la limitación.
2. Explicar por qué TDD no puede aplicarse completamente.
3. Aplicar las pruebas que sí sean técnicamente posibles.
4. Documentar la excepción en el LDL Iteration Report.

## Reglas

- No declarar TDD aplicado sin evidencia.
- No crear pruebas artificiales únicamente para cumplir el proceso.
- No eliminar pruebas existentes para hacer pasar la implementación.
- No modificar el comportamiento esperado para evitar una prueba fallida.

## Evidencia requerida

Registrar:

- Prueba RED.
- Implementación GREEN.
- Refactorización realizada.
- Resultado final de las pruebas.

## Resultado

El estado debe ser uno de:

TDD: PASS

TDD: PASS WITH DOCUMENTED EXCEPTION

TDD: NOT APPLICABLE

TDD: FAIL