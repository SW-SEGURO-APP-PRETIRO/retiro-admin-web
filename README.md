# Retiro Escolar Seguro · Administración web

SPA en Vue 3 para los portales escolar y de sistema. Requiere Node 22.13+ y npm.

## Desarrollo

Instala dependencias con `npm install`, copia `.env.example` a `.env.local` y configura `VITE_API_BASE_URL` con la URL pública del Gateway. Inicia con `npm run dev`. Ejecuta `npm test` y `npm run build` para verificar el cliente. En despliegue, configura el servidor para servir index.html en rutas de la SPA.

## Alcance actual

La base incluye rutas protegidas por rol, página 403 y layouts independientes. Mientras se integra la autenticación, una visita sin sesión vuelve a /ingreso. Las comprobaciones de autorización también corresponden a los servicios del backend.

[Plan de trabajo](https://github.com/SW-SEGURO-APP-PRETIRO/retiro-backend-api/blob/main/docs/PLAN_ISSUES.md) · [Contrato de sesión](https://github.com/SW-SEGURO-APP-PRETIRO/retiro-backend-api/blob/main/contracts/jwt.md)
