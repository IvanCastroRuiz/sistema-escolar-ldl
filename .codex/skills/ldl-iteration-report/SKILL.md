# LDL Iteration Report

## Propósito

Generar el reporte final de una Historia de Usuario después de completar
la implementación y las validaciones.

El LDL Iteration Report documenta lo que realmente fue construido,
validado y entregado.

## Cuándo ejecutarse

Esta skill debe ejecutarse cuando:

- La implementación haya finalizado.
- Las validaciones hayan sido ejecutadas.
- Los Quality Gates hayan sido revisados.
- Existan evidencias suficientes de la iteración.

## Regla principal

El reporte debe describir el estado real del proyecto.

No debe describir únicamente lo que estaba planeado.

## Contenido mínimo

El reporte debe incluir:

# LDL Iteration Report

## 1. Información general

- ID de la Historia de Usuario.
- Nombre.
- Fecha.
- Rama.
- Estado final.

## 2. Objetivo

Describir el objetivo de la Historia de Usuario.

## 3. Alcance implementado

Describir lo que fue construido.

## 4. Criterios de aceptación

Para cada criterio:

- Criterio.
- Estado.
- Evidencia.

## 5. OpenSpec

Registrar:

- Proposal.
- Design.
- Spec.
- Tasks.
- Resultado de validación.

## 6. Implementación

### Base de Datos

Registrar:

- Modelos.
- Migraciones.
- Seeds.
- Cambios relevantes.

### Backend

Registrar:

- Módulos.
- Servicios.
- Controladores.
- Endpoints.

### Frontend

Registrar:

- Componentes.
- Páginas.
- Integraciones.

## 7. TDD

Registrar:

- RED.
- GREEN.
- REFACTOR.

Si no fue posible aplicar el ciclo completo, documentar la razón.

## 8. Validaciones

Registrar:

- Tests.
- Lint.
- Build.
- Type checking.
- OpenSpec Validate.
- Validaciones de base de datos.
- Validaciones de seguridad cuando aplique.

## 9. Decisiones técnicas

Documentar decisiones relevantes tomadas durante la implementación.

## 10. Problemas encontrados

Registrar:

- Problema.
- Causa.
- Solución.
- Estado.

## 11. Riesgos

Registrar riesgos técnicos o funcionales pendientes.

## 12. Lecciones aprendidas

Documentar aprendizajes reutilizables.

## 13. Knowledge Base

Identificar qué conocimiento debe conservarse para futuras iteraciones.

Puede incluir:

- Decisiones.
- Patrones.
- Soluciones.
- Problemas frecuentes.
- Mejoras de prompts.

## 14. Estado final

El estado debe ser uno de:

- PASS
- PASS WITH DOCUMENTED EXCEPTION
- BLOCKED
- FAIL

## Reglas

- No inventar resultados.
- No marcar una prueba como PASS si no fue ejecutada.
- No omitir problemas relevantes.
- No ocultar excepciones.
- Diferenciar claramente entre implementado y no implementado.

## Resultado

Generar el reporte en el directorio definido por el proyecto:

.ldl/reports/

El reporte debe ser suficientemente completo para que otro desarrollador
pueda comprender qué ocurrió durante la iteración sin depender de la
memoria del desarrollador original.