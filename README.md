# Retiro Escolar Seguro · Administración web

SPA en Vue 3 para los portales escolar y de sistema. Requiere Node 22.13+ y npm.

## Desarrollo

Instala dependencias con `npm install`, copia `.env.example` a `.env.local` y configura `VITE_API_BASE_URL` con la URL pública del Gateway. Inicia con `npm run dev`. Ejecuta `npm test` y `npm run build` para verificar el cliente. En despliegue, configura el servidor para servir index.html en rutas de la SPA.

## Revisión automática (CI)

`.github/workflows/ci.yml` corre en cada PR y en cada fusión en `main`.

| Job | Para qué sirve | Qué ejecuta |
|---|---|---|
| `pruebas` | Que las reglas de la web, como quién entra a cada portal, sigan funcionando | `npm ci`, `npm test` y `npm audit` como aviso |
| `build` | Que la web compile y que lo publicado no lleve claves | `npm run build` y `gitleaks` sobre `dist/` |
| `secretos` | Que nadie suba claves al repositorio | `gitleaks` sobre los commits nuevos y rechazo de `.env` y llaves |
| `dependencias` | Que una PR no agregue librerías con fallos graves | `dependency-review`, solo en PR |
| `resultado` | Un solo ✅ o ❌ | Falla si otro job falló, se canceló o se saltó sin motivo |

Si `secretos` encuentra una clave real, cámbiala primero: borrarla en otro commit no la quita del historial. Las variables `VITE_*` quedan a la vista en el navegador, así que nunca llevan secretos.

Falta el lint y el despliegue con cabeceras CSP ([#23](https://github.com/SW-SEGURO-APP-PRETIRO/retiro-admin-web/issues/23)).

## Alcance actual

La base incluye rutas protegidas por rol, página 403 y layouts independientes. Mientras se integra la autenticación, una visita sin sesión vuelve a /ingreso. Las comprobaciones de autorización también corresponden a los servicios del backend.

[Plan de trabajo](https://github.com/SW-SEGURO-APP-PRETIRO/retiro-backend-api/blob/main/docs/PLAN_ISSUES.md) · [Contrato de sesión](https://github.com/SW-SEGURO-APP-PRETIRO/retiro-backend-api/blob/main/contracts/jwt.md)

### Acceso con el backend Django actual

Durante el desarrollo, /ingreso abre el formulario de Django en https://localhost:8443/autenticacion/ingresar/. Levanta primero el Compose del backend y acepta el certificado local de Caddy si tu equipo aún no confía en él. Si el portal está en otro origen HTTPS, configura VITE_DJANGO_PORTAL_URL antes de iniciar Vite o generar el build. En producción este enlace solo se habilita al configurar esa variable explícitamente. El usuario continúa en el panel servido por Django. La sesión JWT/TOTP de la SPA corresponde a la integración pendiente de ms-auth.
