# retiro-admin-web

Cliente web administrativo planeado para Retiro Escolar Seguro. Este repositorio está destinado únicamente a la SPA; las reglas de negocio, APIs, autenticación y datos pertenecen a [`retiro-backend-api`](https://github.com/SW-SEGURO-APP-PRETIRO/retiro-backend-api).

## Alcance

- Usuarios: `ADMIN_SISTEMA` y `ADMIN_ESCOLAR`, con navegación y permisos según el contrato de backend.
- Interfaz prevista: Vue 3, Vite, Pinia y Vue Router.
- Flujos administrativos y de consulta definidos por los endpoints publicados; no implementar lógica de negocio que corresponda al backend.

## Estado

La rama `main` contiene documentación de planificación, pero todavía no tiene código de la SPA. El issue de implementación es [#1](https://github.com/SW-SEGURO-APP-PRETIRO/retiro-admin-web/issues/1). Los pasos de desarrollo y despliegue de abajo describen el trabajo previsto, no comandos ya disponibles en este repositorio.

## Preparar el proyecto local

Requisitos: Git, Node.js LTS y npm. Desde la raíz clonada, crea una rama para el issue antes de generar archivos:

```powershell
git switch -c feat/1-admin-shell
npm create vite@latest . -- --template vue-ts
```

El directorio ya contiene README y `.git`. Si Vite pregunta cómo proceder con un directorio no vacío, elige **Ignore files and continue**; no elijas borrar los archivos existentes. Luego instala las dependencias y arranca el servidor:

```powershell
npm install
npm install pinia vue-router
npm run dev
```

Verifica el build base con `npm run build`. El scaffold inicial no necesariamente incluye scripts de lint o test: configúralos y documenta sus comandos cuando se seleccionen las herramientas.

## Estructura inicial sugerida

El repositorio todavía no define carpetas de aplicación. Para el issue #1, empieza con una estructura pequeña, consistente con Vue 3, Vite, Pinia y Vue Router:

```text
src/
  app/          # inicialización y configuración
  router/       # rutas y control de navegación
  layouts/      # estructura de pantallas administrativas
  features/     # funcionalidades organizadas por dominio
  components/   # componentes reutilizables
  services/     # cliente HTTP y adaptadores de API
  stores/       # stores de Pinia
  types/        # tipos compartidos o generados desde OpenAPI
  assets/
tests/
```

Esta estructura es una propuesta inicial, no código ya existente ni una arquitectura rígida. No agregar un generador OpenAPI o librería HTTP sin acordarlo y documentarlo en el issue/PR.

## Documentación de producto

- [Requisitos funcionales y de seguridad](https://github.com/SW-SEGURO-APP-PRETIRO/retiro-backend-api/blob/main/docs/system-requirements.md): alcance y reglas que las pantallas deben respetar.
- [Arquitectura e integración](https://github.com/SW-SEGURO-APP-PRETIRO/retiro-backend-api/blob/main/docs/microservices-architecture.md): stack y responsabilidades del cliente web (secciones 2 y 6), y forma de integración (sección 4.1).
- [Contrato JWT](https://github.com/SW-SEGURO-APP-PRETIRO/retiro-backend-api/blob/main/contracts/jwt.md): contrato objetivo de autenticación de microservicios; no asumir que ya reemplaza las sesiones del monolito.
- [Plan de épicas e issues web](docs/epics-and-issues-roadmap.md): pantallas, entregables, responsable y etiquetas propuestos para este repositorio.
- [Coordinación común de Projects e integración](https://github.com/SW-SEGURO-APP-PRETIRO/retiro-backend-api/blob/main/docs/project-coordination.md): tablero y dependencias compartidos por backend, web y móvil.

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
- El WSS transitorio de `ms-notificaciones` envía el access token en el primer mensaje JSON (`{"evento":"auth","access_token":"..."}`), nunca en la URL. El servicio responde `auth.ok` tras validarlo; cierra con `4001` si falla o vence el plazo de 5 segundos. Consultar el [contrato JWT](https://github.com/SW-SEGURO-APP-PRETIRO/retiro-backend-api/blob/main/contracts/jwt.md) y consumir únicamente rutas publicadas.

## Flujo de trabajo

1. Tomar como alcance el [issue #1](https://github.com/SW-SEGURO-APP-PRETIRO/retiro-admin-web/issues/1): SPA para `ADMIN_SISTEMA` y `ADMIN_ESCOLAR`.
2. Crear una rama corta desde `main`, por ejemplo `feat/1-admin-dashboard`.
3. Implementar navegación y pantallas administrativas, accesibilidad y estados de carga/vacío/error. La autorización se comprueba en backend; ocultar una opción en UI no es control de acceso.
4. Añadir pruebas de componentes y validar llamadas frente a contratos publicados. Los mocks ayudan a desarrollar UI, pero no equivalen a integración.
5. Abrir PR a `main`, enlazar el issue, reportar pruebas y solicitar revisión. Coordinar con backend los cambios de contrato y con móvil cualquier cambio compartido.

## Validación antes del PR

Ejecuta `npm run build` y los scripts de lint/test una vez configurados. Antes de conectar una pantalla, confirma que backend publicó el endpoint OpenAPI y el comportamiento de autenticación aplicable. El workflow de CI sigue pendiente; no asumir que GitHub Actions ya ejecuta estas verificaciones.

## Repositorios relacionados

- [Backend API y contratos compartidos](https://github.com/SW-SEGURO-APP-PRETIRO/retiro-backend-api)
- [Aplicación móvil](https://github.com/SW-SEGURO-APP-PRETIRO/retiro-mobile-app)
- [Arquitectura e integración de los tres repositorios](https://github.com/SW-SEGURO-APP-PRETIRO/retiro-backend-api/blob/main/docs/microservices-architecture.md#7-plan-de-trabajo-en-github-e-integraci%C3%B3n-de-los-tres-repositorios)

No almacenar credenciales, llaves privadas, tokens reales ni datos personales de estudiantes en el repositorio, archivos `.env` versionados, builds ni issues.