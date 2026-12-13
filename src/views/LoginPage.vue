<script setup lang="ts">
import { computed } from 'vue'
import { gatewayBase } from '../gateway'

// El monolito aloja el formulario y gestiona su propia cookie de sesión.
const loginUrl = computed(() => {
  const configured = import.meta.env.VITE_DJANGO_PORTAL_URL
  if (!configured && !import.meta.env.DEV) return null
  try {
    const gateway = configured ? new URL(configured)
      : import.meta.env.VITE_API_BASE_URL && import.meta.env.VITE_API_BASE_URL !== '/'
        ? gatewayBase() : new URL('https://localhost:8443')
    if (gateway.protocol !== 'https:' || gateway.username || gateway.password) return null
    return new URL('/autenticacion/ingresar/', gateway).href
  } catch {
    return null
  }
})
</script>

<template>
  <section>
    <h1>Acceso administrativo</h1>
    <template v-if="loginUrl">
      <p>Usa tu cuenta del sistema para acceder al portal administrativo.</p>
      <a class="login-action" :href="loginUrl">Iniciar sesión</a>
    </template>
    <p v-else role="status">El portal de acceso no está configurado. Contacta al administrador.</p>
  </section>
</template>

<style scoped>
.login-action { display: inline-block; padding: .65rem 1.25rem; border-radius: .4rem;
  color: white; background: #124838; font-weight: 600; text-decoration: none; }
.login-action:hover { background: #0b3428; }
</style>
