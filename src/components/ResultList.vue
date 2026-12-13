<script setup lang="ts">
defineProps<{
  title: string; state: 'loading' | 'error' | 'ready'; total: number; page: number; pageSize: number
}>()
const emit = defineEmits<{ change: [page: number]; retry: [] }>()
</script>
<template>
  <section :aria-label="title">
    <h2>{{ title }}</h2>
    <p v-if="state === 'loading'" role="status">Cargando…</p>
    <div v-else-if="state === 'error'" role="alert">Error al cargar los datos. <button @click="emit('retry')">Reintentar</button></div>
    <p v-else-if="!total" role="status">No hay registros.</p>
    <template v-else>
      <table><caption>{{ title }}</caption><thead><tr><slot name="headers" /></tr></thead><tbody><slot /></tbody></table>
      <nav aria-label="Paginación"><button :disabled="page <= 1" @click="emit('change', page - 1)">Anterior</button>
        <span aria-live="polite">Página {{ page }} de {{ Math.ceil(total / pageSize) }}</span>
        <button :disabled="page * pageSize >= total" @click="emit('change', page + 1)">Siguiente</button>
      </nav>
    </template>
  </section>
</template>
