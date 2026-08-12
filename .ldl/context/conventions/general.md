# General Conventions

## Objetivos

Todo el código debe ser:

- Claro
- Legible
- Modular
- Reutilizable
- Testeable
- Tipado
- Mantenible

---

## Principios

Aplicar siempre:

- SOLID
- DRY
- KISS
- YAGNI
- Separation of Concerns
- Clean Code

---

## Funciones

- Una única responsabilidad.
- Máximo un nivel razonable de abstracción.
- Evitar anidamientos profundos.

---

## Variables

Siempre utilizar nombres descriptivos.

Incorrecto

```ts
const x
const data
const obj
```

Correcto

```ts
const customer
const invoice
const totalAmount
```

---

## Comentarios

Explicar el por qué.

Nunca explicar el qué.

---

## Archivos

Una responsabilidad por archivo.

Evitar archivos excesivamente grandes.

Cuando un archivo supera aproximadamente 300 líneas evaluar dividirlo.