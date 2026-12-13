<script setup lang="ts">
import { useId } from 'vue'
defineProps<{ label: string; error?: string }>()
const id = useId()
</script>
<template><div><label :for="id">{{ label }}</label>
  <slot :id="id" :aria-invalid="Boolean(error)" :aria-describedby="error ? id + '-error' : undefined" />
  <p v-if="error" :id="id + '-error'" role="alert">{{ error }}</p>
</div></template>
