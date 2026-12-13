<script setup lang="ts">
import { ref, useId } from 'vue'
const props = defineProps<{ title: string; action: string }>()
const emit = defineEmits<{ confirm: [] }>()
const dialog = ref<HTMLDialogElement>()
const titleId = useId()
function open() { dialog.value?.showModal() }
function confirm() { dialog.value?.close(); emit('confirm') }
defineExpose({ open })
</script>
<template>
  <dialog ref="dialog" :aria-labelledby="titleId"><h2 :id="titleId">{{ props.title }}</h2><slot />
    <button autofocus @click="dialog?.close()">Cancelar</button><button @click="confirm">{{ action }}</button>
  </dialog>
</template>
