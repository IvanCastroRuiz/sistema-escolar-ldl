# Design: Inicializacion del Proyecto LDL

## Arquitectura afectada

El cambio afecta solamente la organizacion del repositorio y sus artefactos metodologicos. No agrega codigo ejecutable ni modifica contratos de negocio.

## Componentes involucrados

- `backend/`: limite para la futura aplicacion NestJS.
- `frontend/`: limite para la futura aplicacion Next.js.
- `openspec/`: especificaciones vigentes y cambios trazables.
- `.ldl/`: metodologia, contexto, Historias de Usuario, iteraciones, reportes y conocimiento.
- `.codex/skills/`: instrucciones reutilizables de las fases LDL.
- `docs/`: documentacion de iteraciones, decisiones y Knowledge Base visible para el equipo.
- `README.md`: punto de entrada para personas y asistentes.

Los directorios sin contenido funcional se conservaran mediante archivos `.gitkeep` para que Git pueda versionarlos.

## Flujo tecnico

1. Una Historia de Usuario se almacena en `.ldl/user-stories/`.
2. Su cambio se especifica en `openspec/changes/`.
3. La implementacion se realiza en los limites definidos por la arquitectura.
4. La evidencia se registra en `.ldl/iterations/` y `.ldl/reports/`.
5. Las decisiones y aprendizajes reutilizables se conservan en `.ldl/knowledge-base/` y `docs/`.

## Modelo de datos

No aplica. La Historia de Usuario excluye el modelado de entidades de negocio.

## APIs

No aplica. La Historia de Usuario excluye APIs de negocio.

## Decisiones tecnicas

- Mantener separadas la documentacion operativa de LDL (`.ldl/`) y la documentacion compartida del producto (`docs/`).
- Usar la estructura estandar de OpenSpec con cambios y especificaciones por capacidad.
- No inicializar Next.js, NestJS, Prisma ni PostgreSQL porque la Historia de Usuario pide estructura metodologica, no codigo funcional.
- Agregar `.gitkeep` unicamente donde un directorio vacio deba quedar versionado.

## Riesgos tecnicos

- OpenSpec CLI puede no estar instalado globalmente; la validacion debe usar una ejecucion disponible o documentar el bloqueo real.
- Los directorios base no garantizan por si solos que futuras iteraciones respeten LDL; las Skills y el README deben hacer explicito el flujo.

## Alternativas consideradas

- Inicializar ahora todos los frameworks. Se descarta porque agrega dependencias y decisiones fuera del alcance.
- Guardar todo bajo `docs/`. Se descarta porque mezcla artefactos operativos de agentes con documentacion de producto.
