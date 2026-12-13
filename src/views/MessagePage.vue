<script setup lang="ts">
defineProps<{ title: string; message: string }>()
</script>
<template><section><h1>{{ title }}</h1><p>{{ message }}</p><RouterLink v-if="$route.path !== '/ingreso'" to="/ingreso">Volver al acceso</RouterLink></section></template>
