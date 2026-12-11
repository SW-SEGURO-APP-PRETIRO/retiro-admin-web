# Plan de épicas e issues — Web administrativa

## Alcance

Este plan contiene solo entregables de la SPA del repositorio `retiro-admin-web`. Las reglas de negocio, permisos efectivos, datos y APIs siguen siendo responsabilidad de backend. El código de planificación `WEB-*` identifica issues propuestos, no números de GitHub.

El issue padre existente [#1 SPA administrativa Vue 3](https://github.com/SW-SEGURO-APP-PRETIRO/retiro-admin-web/issues/1) se conserva como épica general. Las subtareas enumeradas todavía no están creadas. **Responsable/assignee sugerido para estos issues:** Christian Puchaicela (`@ChristianPuchaicela`), según la matriz de arquitectura.

La coordinación común de GitHub Projects, contratos entre repositorios, dependencias y release está en el [plan compartido](https://github.com/SW-SEGURO-APP-PRETIRO/retiro-backend-api/blob/main/docs/project-coordination.md). No crear una organización GitHub nueva: el Project propuesto pertenece a `SW-SEGURO-APP-PRETIRO`.

## Etiquetas propuestas para este repositorio

| Etiqueta | Uso |
|---|---|
| `type:epic` | Issue padre/épica |
| `type:feature` | Función o pantalla |
| `type:integration` | Integración con API/WSS/FCM |
| `type:test` | Pruebas |
| `type:infra` | CI, build y despliegue |
| `area:web` | SPA administrativa |
| `security` | Control o requisito de seguridad |

Se pueden añadir las etiquetas genéricas existentes `enhancement` y `documentation`. No etiquetar entregables exclusivos de la SPA como `area:backend`.

## Épica WEB-1 — Base de SPA, acceso y sesión

**Issue padre:** #1. **Responsable sugerido:** `@ChristianPuchaicela`. **Etiquetas:** `type:epic`, `area:web`.

- **WEB-1.1 — Crear shell SPA y navegación por rol.** Etiquetas: `type:feature`, `area:web`. Criterios: Vue 3/Vite/Pinia/Router, layout adaptable, guards de rutas y navegación separada para Administrador del Sistema y Administrador Escolar.
- **WEB-1.2 — Implementar inicio de sesión y 2FA.** Etiquetas: `type:feature`, `area:web`, `security`. Pantallas: credenciales; código TOTP; error genérico/bloqueo sin enumerar cuentas. Criterios: usar contrato real y no persistir credenciales.
- **WEB-1.3 — Implementar recuperación y cambio de contraseña.** Etiquetas: `type:feature`, `area:web`, `security`. Pantallas: solicitar recuperación; introducir/validar token de un solo uso; establecer contraseña; cambio obligatorio de contraseña temporal.
- **WEB-1.4 — Implementar sesión, cierre y acceso denegado.** Etiquetas: `type:feature`, `area:web`, `security`. Pantallas: perfil/sesión, sesión expirada, cierre y acceso denegado. Criterios: limpiar estado local al salir y respetar roles/claims del contrato.
- **WEB-1.5 — Crear componentes comunes y estados accesibles.** Etiquetas: `type:feature`, `area:web`. Criterios: formularios, tablas, confirmaciones, paginación, carga/vacío/error, mensajes accesibles y controles de teclado.

## Épica WEB-2 — Portal del Administrador del Sistema

**Issue padre:** #1. **Responsable sugerido:** `@ChristianPuchaicela`. **Etiquetas:** `type:epic`, `area:web`.

- **WEB-2.1 — Dashboard global de plataforma.** Etiquetas: `type:feature`, `area:web`. Pantalla: instituciones por estado, cuentas por rol/bloqueo, alertas recientes, eventos técnicos y salud de los nueve servicios. Mostrar solo datos agregados/globales autorizados.
- **WEB-2.2 — Bandeja y detalle de postulaciones.** Etiquetas: `type:feature`, `area:web`. Pantallas: lista filtrable de pendientes; detalle de institución y Administrador Escolar; aprobación; rechazo con motivo y confirmación.
- **WEB-2.3 — Directorio y detalle de instituciones.** Etiquetas: `type:feature`, `area:web`. Pantallas: listado por estado; detalle; acciones suspender/reactivar con confirmación; historial de actor/estado. No exponer datos operativos de estudiantes.
- **WEB-2.4 — Supervisión de cuentas y administradores escolares.** Etiquetas: `type:feature`, `area:web`, `security`. Pantallas: búsqueda/filtros por rol, institución y estado; detalle de cuenta; bloquear/desbloquear; sustituir administrador; estado de cambio de clave temporal.
- **WEB-2.5 — Alertas y bitácora técnica global.** Etiquetas: `type:feature`, `area:web`, `security`. Pantallas: alertas de seguridad; lista/detalle de eventos técnicos; estado de integridad hash-chain. Solo lectura y datos sanitizados; no acceso a operación diaria escolar.
- **WEB-2.6 — Mantenimiento global parametrizado (etapa posterior).** Etiquetas: `type:feature`, `area:web`, `security`. Pantalla opcional/posterior: políticas globales con permisos, confirmación y auditoría; fuera del MVP hasta aprobar el alcance.

## Épica WEB-3 — Portal del Administrador Escolar

**Issue padre:** #1. **Responsable sugerido:** `@ChristianPuchaicela`. **Etiquetas:** `type:epic`, `area:web`.

- **WEB-3.1 — Registro/postulación de institución.** Etiquetas: `type:feature`, `area:web`, `security`. Pantallas públicas: formulario de institución y credenciales del Administrador Escolar; confirmación de estado pendiente/rechazado. No habilitar el panel antes de aprobación.
- **WEB-3.2 — Dashboard escolar.** Etiquetas: `type:feature`, `area:web`. Pantalla: resumen institucional, solicitudes pendientes, alertas/novedades y estudiantes sin representante; siempre limitado al `institucion_id`.
- **WEB-3.3 — Estudiantes: listado, alta, detalle y edición.** Etiquetas: `type:feature`, `area:web`, `security`. Pantallas: tabla con búsqueda/filtros; alta; edición; detalle; confirmación de activar/desactivar; foto y horario especial. Mostrar fotos solo en contexto autorizado.
- **WEB-3.4 — Padres/representantes y asignaciones legales.** Etiquetas: `type:feature`, `area:web`, `security`. Pantallas: listado/detalle de representantes y cuentas; crear/actualizar según API; asignar estudiante; revisar/revocar relación con confirmación y auditoría.
- **WEB-3.5 — Guardias y asignación a puertas.** Etiquetas: `type:feature`, `area:web`, `security`. Pantallas: listado, alta/edición, activar/desactivar y asignación de puerta; validar que puerta y membresía pertenezcan a la institución.
- **WEB-3.6 — Cursos, horarios y puertas.** Etiquetas: `type:feature`, `area:web`. Pantallas: listado/alta/edición/activación de cursos; hora normal de salida; listado/alta/edición/activación de puertas y relación con guardias; mostrar zona horaria institucional.
- **WEB-3.7 — Solicitudes de autorización de cuidadores.** Etiquetas: `type:feature`, `area:web`, `security`. Pantallas: bandeja de solicitudes; detalle de cuidador, estudiante y solicitante; aprobar/rechazar; revocar autorización aprobada con reautenticación y confirmación. Diferenciar fijo/temporal y mostrar solo datos permitidos.
- **WEB-3.8 — Mi institución y perfil.** Etiquetas: `type:feature`, `area:web`. Pantallas: consultar/editar nombre, RUC, dirección, teléfono y responsable de la institución; perfil del Administrador Escolar, según permisos backend.
- **WEB-3.9 — Notificaciones y chat institucional.** Etiquetas: `type:feature`, `area:web`, `security`. Pantallas: bandeja/detalle de alertas y marcar leída; lista/sala de chat con participantes autorizados. No mezclar mensajes con notificaciones ni mostrar información de otros tenants.
- **WEB-3.10 — Bitácora operativa escolar.** Etiquetas: `type:feature`, `area:web`, `security`. Pantallas: lista filtrable y detalle de eventos operativos institucionales; solo lectura, incluyendo retiros, aprobaciones y asignaciones autorizadas.

## Épica WEB-4 — Integración, calidad y entrega web

**Issue padre:** #1. **Responsable sugerido:** `@ChristianPuchaicela`. **Etiquetas:** `type:epic`, `area:web`.

- **WEB-4.1 — Integrar API usando OpenAPI publicado.** Etiquetas: `type:integration`, `area:web`. Criterios: URL por entorno; DTOs/errores compatibles con contratos reales; no inventar endpoints.
- **WEB-4.2 — Probar rutas, roles y aislamiento institucional.** Etiquetas: `type:test`, `area:web`, `security`. Criterios: pruebas de pantallas críticas de ambos administradores, acceso denegado y ausencia de fuga de tenant.
- **WEB-4.3 — Configurar lint, pruebas, build y despliegue.** Etiquetas: `type:infra`, `type:test`, `area:web`. Criterios: instalación reproducible, lint/test/build; secretos solo en ambientes protegidos, nunca en el bundle.
- **WEB-4.4 — Verificar accesibilidad y diseño adaptable.** Etiquetas: `type:test`, `area:web`. Criterios: navegación con teclado, etiquetas y errores accesibles, contraste y layouts de escritorio/tablet.

## Definición de terminado web

- Implementar exclusivamente presentación y consumo de APIs; backend autoriza cada operación, aunque la UI oculte acciones.
- Las pantallas manejan carga, vacío, error, sesión expirada y acceso denegado sin dar operaciones fallidas por exitosas.
- Los datos y funciones quedan limitados al rol; el Administrador del Sistema no obtiene pantallas operativas de estudiantes/retiros.
- Las rutas y payloads provienen de OpenAPI publicado. Mocks de desarrollo se identifican y no cuentan como integración.
- Los issues web se enlazan con dependencias backend y con el [plan compartido de Projects e integración](https://github.com/SW-SEGURO-APP-PRETIRO/retiro-backend-api/blob/main/docs/project-coordination.md).
