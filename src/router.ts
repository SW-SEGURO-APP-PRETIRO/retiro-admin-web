import { createRouter, createWebHistory } from 'vue-router'
import { portalAccess, type AdminRole } from './access'
import { useSession } from './session'
import MessagePage from './views/MessagePage.vue'
import SchoolLayout from './layouts/SchoolLayout.vue'
import SystemLayout from './layouts/SystemLayout.vue'

function requireRole(required: AdminRole) {
  return () => portalAccess(useSession().role, required)
}

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', redirect: '/ingreso' },
    { path: '/ingreso', component: MessagePage, props: { title: 'Acceso administrativo', message: 'El inicio de sesión estará disponible cuando se conecte el servicio de autenticación.' } },
    { path: '/sistema', component: SystemLayout, beforeEnter: requireRole('ADMIN_SISTEMA') },
    { path: '/escolar', component: SchoolLayout, beforeEnter: requireRole('ADMIN_ESCOLAR') },
    { path: '/403', component: MessagePage, props: { title: 'Acceso denegado', message: 'Tu cuenta no tiene permiso para acceder a este portal.' } },
    { path: '/:pathMatch(.*)*', component: MessagePage, props: { title: 'Página no encontrada', message: 'Comprueba la dirección ingresada.' } },
  ],
})
