<script setup lang="ts">
defineProps<{ type?: 'info' | 'success' | 'warning' | 'error'; title?: string }>()
</script>

<template>
  <MAlert :type="type ?? 'info'" :title="title" class="my-6">
    <slot mdc-unwrap="p" />
  </MAlert>
</template>
