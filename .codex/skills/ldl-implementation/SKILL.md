# LDL Implementation

## Propósito

Implementar una Historia de Usuario conforme a la especificación OpenSpec
validada y a la estrategia definida durante TDD.

## Entrada

- Historia de Usuario.
- OpenSpec validado.
- Tasks.
- Arquitectura existente.
- Resultado de TDD.

## Regla principal

La implementación debe realizar únicamente lo definido en:

- Historia de Usuario.
- Proposal.
- Design.
- Spec.
- Tasks.

No implementar funcionalidades adicionales.

## Orden recomendado

Cuando la Historia de Usuario lo requiera:

Base de Datos
↓
Backend
↓
Frontend

Este orden puede modificarse cuando la arquitectura o la naturaleza
del cambio lo justifique.

## Base de Datos

Cuando aplique:

- Actualizar el modelo de datos.
- Crear migraciones.
- Revisar relaciones.
- Revisar restricciones.
- Revisar índices.
- Ejecutar validaciones del ORM.
- Crear seeds cuando sean necesarios.

## Backend

Cuando aplique:

- Implementar módulos.
- Implementar servicios.
- Implementar controladores.
- Implementar DTOs.
- Aplicar validaciones.
- Respetar la arquitectura del proyecto.
- Mantener separación de responsabilidades.

## Frontend

Cuando aplique:

- Implementar componentes.
- Implementar páginas.
- Implementar formularios.
- Integrar APIs.
- Aplicar validaciones.
- Respetar las convenciones existentes.

## Reglas

- No modificar código no relacionado con la Historia de Usuario.
- No introducir dependencias innecesarias.
- No duplicar lógica existente cuando pueda reutilizarse.
- No ignorar errores de compilación.
- No ocultar errores mediante configuraciones inseguras.
- Mantener compatibilidad con la arquitectura actual.

## Durante la implementación

Después de cada bloque importante:

1. Revisar el código.
2. Ejecutar validaciones relevantes.
3. Confirmar que el cambio sigue dentro del alcance.
4. Continuar con la siguiente tarea.

## Resultado

La implementación debe cumplir:

- Tasks completadas.
- Criterios de aceptación implementados.
- Arquitectura respetada.
- Código compilable.
- Pruebas ejecutables.