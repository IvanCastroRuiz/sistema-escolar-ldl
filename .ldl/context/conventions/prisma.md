# Prisma Conventions

## Consultas

Preferir:

select

sobre

include

cuando sea posible.

## Relaciones

Definir relaciones explícitas.

## Transacciones

Utilizar $transaction cuando existan múltiples escrituras.

## Migraciones

Nunca modificar migraciones ya aplicadas.

Crear una nueva migración.