<script setup lang="ts">
defineProps<{ id?: string }>()
</script>

<template>
  <h3 :id="id" class="group scroll-mt-6 mt-8 mb-3 text-title-large font-medium text-on-surface">
    <a v-if="id" :href="`#${id}`" class="inline-flex items-center gap-2">
      <slot />
      <MIcon name="link" :size="18" class="text-on-surface-variant opacity-0 transition-opacity group-hover:opacity-100" />
    </a>
    <slot v-else />
  </h3>
</template>
