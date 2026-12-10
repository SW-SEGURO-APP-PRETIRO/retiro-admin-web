# retiro-admin-web

Cliente web administrativo del sistema Retiro Escolar Seguro. Este repositorio contiene únicamente la SPA; las reglas de negocio, APIs, autenticación y datos pertenecen a [`retiro-backend-api`](https://github.com/SW-SEGURO-APP-PRETIRO/retiro-backend-api).

## Alcance

- Usuarios: `ADMIN_SISTEMA` y `ADMIN_ESCOLAR`, con navegación y permisos según el contrato de backend.
- Interfaz prevista: Vue 3, Vite, Pinia y Vue Router.
- Flujos administrativos y de consulta definidos por los endpoints publicados; no implementar lógica de negocio que corresponda al backend.

## Estado

Al revisar la rama `main` el 9 de diciembre de 2026, este repositorio solo contenía este README: la SPA todavía no estaba creada. El issue de implementación es [#1](https://github.com/SW-SEGURO-APP-PRETIRO/retiro-admin-web/issues/1). Los pasos de desarrollo y despliegue de abajo describen el trabajo previsto, no comandos ya disponibles en este repositorio.

## Integración con backend

```text
Navegador ── HTTPS/WSS ──> Caddy / API Gateway
                               └──> APIs publicadas por retiro-backend-api
```

- Configurar la URL base del Gateway por ambiente (por ejemplo, `VITE_API_BASE_URL` en el scaffolding Vite). Todo valor `VITE_*` queda expuesto al navegador: nunca guardar secretos ahí.
- Consumir solo endpoints y esquemas OpenAPI publicados por backend. No inventar rutas, payloads, roles ni respuestas; usar mocks únicamente mientras se publica el contrato y marcarlos como tales.
- El monolito backend existente usa sesiones Django; el JWT RS256 corresponde a la arquitectura de microservicios. Integrar el flujo que esté realmente disponible y seguir el contrato [`JWT`](https://github.com/SW-SEGURO-APP-PRETIRO/retiro-backend-api/blob/main/contracts/jwt.md) cuando `ms-auth` esté implementado.
- Enviar access tokens según el contrato de autenticación; no ponerlos en URLs ni registros. Para WSS, conectar solo a rutas y eventos publicados por el servicio propietario.
- En local, apuntar al Gateway local del backend. En producción, usar exclusivamente HTTPS/WSS del ambiente desplegado; no conectar el navegador a bases de datos, Redis, RabbitMQ ni direcciones internas de microservicios.

## Flujo de trabajo

1. Revisar el issue y confirmar las APIs/roles necesarios con el responsable de backend.
2. Crear una rama corta, por ejemplo `feat/1-admin-dashboard`.
3. Implementar navegación por rol, accesibilidad, estados de carga/vacío/error y manejo de expiración de sesión/token.
4. Añadir pruebas de componentes y de integración de contrato; no considerar un mock como integración real.
5. Abrir PR hacia `main`, enlazar el issue, resumir pruebas y solicitar revisión. Los cambios de contrato requieren coordinación con backend y, si afecta flujos compartidos, con móvil.

## Desarrollo y CI previstos

Una vez creado el proyecto Vite, documentar aquí los comandos reales de instalación, desarrollo, pruebas y build. El workflow de CI pendiente debe validar instalación reproducible, lint, pruebas y build de producción; no publicar despliegues desde ramas sin revisión.

## Repositorios relacionados

- [Backend API y contratos compartidos](https://github.com/SW-SEGURO-APP-PRETIRO/retiro-backend-api)
- [Aplicación móvil](https://github.com/SW-SEGURO-APP-PRETIRO/retiro-mobile-app)
- [Arquitectura e integración de los tres repositorios](https://github.com/SW-SEGURO-APP-PRETIRO/retiro-backend-api/blob/main/docs/microservices-architecture.md#7-plan-de-trabajo-en-github-e-integraci%C3%B3n-de-los-tres-repositorios)

No almacenar credenciales, llaves privadas, tokens reales ni datos personales de estudiantes en el repositorio, archivos `.env` versionados, builds ni issues.