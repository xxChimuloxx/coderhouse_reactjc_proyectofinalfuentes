# ProyectoFinal+Fuentes – E-commerce React + Firebase (v2)
## Instalación
```bash
npm i
cp .env.local.example .env.local
# completar credenciales Firebase
npm run dev
```

## Seed
```bash
node --env-file=.env.local scripts/seed.mjs
```

## Rutas
- `/` – catálogo
- `/category/:categoryId` – filtrado
- `/item/:itemId` – detalle
- `/cart` – carrito
- `/checkout` – compra
