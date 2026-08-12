# NestJS Conventions

## Flujo

Controller

↓

Service

↓

Repository

↓

Database

## Controllers

Solo:

- validar
- recibir request
- responder

Nunca lógica de negocio.

## Services

Toda la lógica del negocio vive aquí.

## DTO

Todos los endpoints utilizan DTOs.

Utilizar class-validator.

## Dependency Injection

Siempre utilizar el sistema DI de NestJS.