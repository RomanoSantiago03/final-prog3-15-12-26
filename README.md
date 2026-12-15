# Final Programación III - Santiago Romano

Fecha: 15/12/2026 · Prof. Pietrobon Cristian · IES 9-023

## Estructura
- logica/ → Enunciado 1: pulsaciones en teclado telefónico (Node.js)
- backend/ → Enunciado 2: API NestJS + GraphQL (módulo products)
- frontend/ → Enunciado 3: React + Vite + Apollo Client

## Cómo ejecutar
- Lógica: `node logica/pulsaciones.js perro`
- Backend: `cd backend && npm install && npm run start:dev` → http://localhost:3000/graphql
- Frontend: `cd frontend && npm install && npm run dev` → http://localhost:5173

## Backend: operaciones GraphQL
- Query `products` / `product(id)`
- Mutation `createProduct(input)` / `updateStock(id, stock)`
- Validaciones: precio y stock no negativos (class-validator + ValidationPipe) y nombre duplicado rechazado (ConflictException).

## Patrones de diseño
**Repository:** `IProductsRepository` define el contrato de acceso a datos. `InMemoryProductsRepository` lo implementa y se inyecta con el token `PRODUCTS_REPOSITORY`. El Service solo conoce la interfaz, así que para pasar a MongoDB alcanza con crear `MongoProductsRepository` y cambiar el `useClass` en el módulo, sin tocar la lógica de negocio.

**Strategy (descuentos):** interfaz `DiscountStrategy { apply(price) }` con `NoDiscount` (precio igual), `TenPercentDiscount` (price * 0.9) y `TwentyPercentDiscount` (price * 0.8). El Service recibe la estrategia y llama a `strategy.apply(price)` sin saber cuál es. Para agregar una política nueva se crea otra clase sin modificar el Service (principio Abierto/Cerrado).

## Frontend
- Componentes funcionales con useState y useEffect.
- La lógica de datos está separada en src/graphql/ y src/hooks/useProducts.js; src/components/ solo tiene la vista.
- Listado con estado Disponible/Agotado, buscador, alta de producto, carga de stock, aviso de producto duplicado, validación numérica y estados de carga y error.

## Git Flow
Ramas main, develop, feature/logica, feature/backend y feature/frontend, integradas con merge --no-ff.

## Uso de Inteligencia Artificial
Herramienta: Claude (Anthropic). La usé para proponer la estructura y los comandos, generar el código base del backend y del frontend, resolver errores de dependencias (@apollo/server v5) y de TypeScript (import type) y explicar los patrones Repository y Strategy. Revisé, ejecuté y probé todo el código entregado.
