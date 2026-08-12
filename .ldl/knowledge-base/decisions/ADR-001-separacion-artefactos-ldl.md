# ADR-001: Separar artefactos operativos LDL y documentacion compartida

Fecha: 2026-08-11

Estado: Aceptada.

## Contexto

HU-001 requiere lugares para contexto operativo, reportes, decisiones y conocimiento, ademas de una estructura de documentacion general.

## Decision

Usar `.ldl/` para los artefactos que gobiernan y evidencian el ciclo LDL. Usar `docs/` para documentacion preparada para consumo general del equipo y del producto.

Los indices de `docs/` enlazan conceptualmente con las fuentes operativas, sin duplicar el contenido de cada iteracion.

## Alternativas

- Guardar todo bajo `docs/`: mezcla reglas para asistentes con documentacion general.
- Guardar todo bajo `.ldl/`: reduce la visibilidad de documentacion destinada al equipo completo.

## Consecuencias

- Las Skills y asistentes tienen ubicaciones estables bajo `.ldl/`.
- El equipo dispone de una superficie documental convencional bajo `docs/`.
- Las futuras iteraciones deben evitar duplicar una misma fuente de verdad en ambos arboles.
