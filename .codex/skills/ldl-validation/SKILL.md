# LDL Validation

## Propósito

Ejecutar las validaciones técnicas de una Historia de Usuario
antes de considerarla terminada.

## Entrada

- Código implementado.
- Pruebas.
- OpenSpec.
- Migraciones.
- Seeds.
- Configuración del proyecto.

## Validaciones obligatorias

Ejecutar las validaciones aplicables al proyecto:

### Tests

- Unit tests.
- Integration tests.
- E2E tests cuando corresponda.

### Código

- Lint.
- Type checking.
- Build.

### OpenSpec

- Validar la especificación.
- Confirmar consistencia entre implementación y especificación.

### Base de Datos

Cuando aplique:

- Validar schema.
- Validar migraciones.
- Ejecutar migraciones.
- Validar seeds.
- Verificar generación del cliente ORM.

### Seguridad

Cuando aplique:

- Revisar secretos.
- Revisar exposición de credenciales.
- Revisar información sensible.
- Revisar vulnerabilidades evidentes.

## Reglas

- Ejecutar los comandos reales del proyecto.
- No asumir resultados.
- No declarar PASS sin evidencia.
- No ocultar errores.
- No ignorar errores sin documentar la razón.

## Resultado por validación

Cada validación debe registrar:

- Nombre.
- Comando ejecutado.
- Resultado.
- Estado.

Ejemplo:

Tests
Comando: npm test
Resultado: 12 passed
Estado: PASS

## Quality Gate

La validación general será:

VALIDATION: PASS

únicamente cuando todas las validaciones obligatorias hayan pasado.

Si existe una excepción documentada:

VALIDATION: PASS WITH DOCUMENTED EXCEPTION

Si existe una validación fallida:

VALIDATION: FAIL

## Resultado

Generar un resumen técnico con:

- Validaciones ejecutadas.
- Validaciones aprobadas.
- Validaciones fallidas.
- Excepciones.
- Riesgos pendientes.