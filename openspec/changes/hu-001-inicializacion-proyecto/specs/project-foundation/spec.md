# Delta for Project Foundation

## ADDED Requirements

### Requirement: Estructura base del proyecto

El repositorio SHALL contener limites versionables para frontend, backend, OpenSpec, metodologia LDL y documentacion del proyecto.

#### Scenario: Inspeccion de la estructura inicial

- **GIVEN** el proyecto se encuentra en su etapa inicial
- **WHEN** una persona o asistente inspecciona el repositorio
- **THEN** encuentra directorios dedicados para codigo, especificaciones, contexto y documentacion

### Requirement: Skills de LDL

El repositorio SHALL contener Skills para orquestacion, OpenSpec, TDD, implementacion, validacion y reporte de iteracion.

#### Scenario: Inicio de una fase LDL

- **GIVEN** una Historia de Usuario lista para procesar
- **WHEN** un asistente inicia el flujo LDL
- **THEN** puede consultar una Skill local para cada fase principal del ciclo

### Requirement: Contexto centralizado

El repositorio SHALL mantener el contexto, la arquitectura, el stack tecnologico y las convenciones en `.ldl/context/`.

#### Scenario: Inicio de una iteracion

- **GIVEN** una nueva iteracion LDL
- **WHEN** el equipo necesita conocer las reglas del proyecto
- **THEN** encuentra el contexto centralizado bajo `.ldl/context/`

### Requirement: Trazabilidad de Historias de Usuario

El repositorio SHALL proporcionar `.ldl/user-stories/` como ubicacion versionable para las Historias de Usuario.

#### Scenario: Registro de una Historia de Usuario

- **GIVEN** una funcionalidad definida por el equipo
- **WHEN** se crea su Historia de Usuario
- **THEN** puede almacenarse en `.ldl/user-stories/` y relacionarse con un cambio OpenSpec

### Requirement: Gestion del conocimiento

El repositorio SHALL proporcionar ubicaciones versionables para reportes, decisiones, lecciones aprendidas, patrones y soluciones.

#### Scenario: Cierre de una Historia de Usuario

- **GIVEN** una iteracion completada
- **WHEN** el equipo registra sus resultados
- **THEN** puede conservar evidencia y conocimiento reutilizable dentro del repositorio

### Requirement: Documentacion consultable de LDL

El repositorio SHALL exponer desde su README la ubicacion de la metodologia, el contexto, las Skills, las Historias de Usuario, OpenSpec y los reportes.

#### Scenario: Incorporacion de una persona o asistente

- **GIVEN** acceso al repositorio
- **WHEN** consulta el README principal
- **THEN** puede identificar como iniciar y seguir una iteracion LDL
